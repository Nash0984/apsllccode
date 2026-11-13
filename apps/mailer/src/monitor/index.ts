import {
  emptyState, isOutcome, noticeText, record,
  type MonitorState, type Notice,
} from "./policy.ts";

interface Storage {
  get<T>(key: string): Promise<T | undefined>;
  put<T>(key: string, value: T): Promise<void>;
  getAlarm(): Promise<number | null>;
  setAlarm(time: number): Promise<void>;
  deleteAlarm(): Promise<void>;
  transaction<T>(callback: (storage: Storage) => Promise<T>): Promise<T>;
}
interface MonitorEnv {
  CONTACT_ALERTS: {
    idFromName(name: string): unknown;
    get(id: unknown): { fetch(request: Request): Promise<Response> };
  };
  /** Independent owner webhook; a secret, never a public variable or log field. */
  CONTACT_ALERT_WEBHOOK?: string;
}

/** Service-binding-only ingress. Never expose a public route to this Worker. */
export default {
  async fetch(request: Request, env: MonitorEnv): Promise<Response> {
    const id = env.CONTACT_ALERTS.idFromName("contact-mail");
    return env.CONTACT_ALERTS.get(id).fetch(request);
  },
};

async function readOutcome(request: Request) {
  if (request.method !== "POST") return undefined;
  // Reject overlarge or enriched payloads rather than retaining arbitrary logs.
  const reader = request.body?.getReader();
  if (!reader) return undefined;
  let body = "";
  let bytes = 0;
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 128) {
        await reader.cancel();
        return undefined;
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
    const data: unknown = JSON.parse(body);
    if (typeof data !== "object" || data === null || Array.isArray(data)) return undefined;
    const fields = data as Record<string, unknown>;
    if (Object.keys(fields).length !== 1 || !isOutcome(fields.outcome)) return undefined;
    return fields.outcome;
  } catch {
    return undefined;
  }
}

/** Durable, shared counters and a bounded outbox, not per-location memory. */
export class ContactAlerts {
  private storage: Storage;
  private env: MonitorEnv;

  constructor(ctx: { storage: Storage }, env: MonitorEnv) {
    this.storage = ctx.storage;
    this.env = env;
  }

  async fetch(request: Request): Promise<Response> {
    const outcome = await readOutcome(request);
    if (!outcome) return new Response(null, { status: 400 });
    await this.storage.transaction(async (storage) => {
      const state = await storage.get<MonitorState>("state") ?? emptyState();
      record(state, outcome, Date.now());
      await storage.put("state", state);
      await this.schedule(storage, state);
    });
    return new Response(null, { status: 204 });
  }

  private async schedule(storage: Storage, state: MonitorState): Promise<void> {
    const pending = Object.values(state.pending);
    if (!pending.length) {
      await storage.deleteAlarm();
      return;
    }
    const next = Math.min(...pending.map((notice) => notice.retryAt));
    const current = await storage.getAlarm();
    if (current === null || next < current) await storage.setAlarm(Math.max(Date.now() + 1000, next));
  }

  private async deliver(notice: Notice): Promise<boolean> {
    try {
      const url = new URL(this.env.CONTACT_ALERT_WEBHOOK ?? "");
      if (url.protocol !== "https:" || url.username || url.password) throw new Error("invalid configuration");
      const response = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: noticeText(notice) }),
        redirect: "error",
        signal: AbortSignal.timeout(5000),
      });
      // Do not read, log or persist webhook response bodies.
      await response.body?.cancel();
      if (!response.ok) throw new Error("notification rejected");
      return true;
    } catch {
      // No error object, URL, headers or response body may enter logs.
      console.error(JSON.stringify({ event: "contact_monitor.notification_failed", incident: notice.incident }));
      return false;
    }
  }

  async alarm(): Promise<void> {
    const state = await this.storage.get<MonitorState>("state") ?? emptyState();
    for (const notice of Object.values(state.pending)) {
      if (notice.retryAt > Date.now()) continue;
      const delivered = await this.deliver(notice);
      await this.storage.transaction(async (storage) => {
        const latest = await storage.get<MonitorState>("state") ?? emptyState();
        const pending = latest.pending[notice.incident];
        if (pending?.id !== notice.id) return;
        if (delivered) {
          delete latest.pending[notice.incident];
          console.info(JSON.stringify({ event: "contact_monitor.notified", incident: notice.incident }));
        } else {
          pending.attempts = Math.min(pending.attempts + 1, 10);
          pending.retryAt = Date.now() + Math.min(300_000, 10_000 * 2 ** pending.attempts);
        }
        await storage.put("state", latest);
      });
    }
    await this.storage.transaction(async (storage) => {
      await this.schedule(storage, await storage.get<MonitorState>("state") ?? emptyState());
    });
  }
}
