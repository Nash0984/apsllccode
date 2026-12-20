import {
  checkRecipientBudget,
  claimVerifiedChallenge,
  type RecipientBudgetNamespace,
} from "./recipientBudget.ts";
export { RecipientBudget } from "./recipientBudget.ts";

/** The subset of the Cloudflare send_email binding this Worker uses. */
export interface SendEmailBinding {
  send(message: {
    from: { email: string; name?: string };
    to: string;
    subject: string;
    html?: string;
    text?: string;
    replyTo?: string;
  }): Promise<unknown>;
}

export interface Env {
  EMAIL: SendEmailBinding;
  RECIPIENT_BUDGET: RecipientBudgetNamespace;
  /** Explicit, temporary provision-only opt-out. Unknown/missing modes fail closed. */
  RECIPIENT_BUDGET_MODE: "prepare" | "enforce";
  /**
   * The owner's inbox, set as a Worker secret (`wrangler secret put CONTACT_RECIPIENT`)
   * so no personal address is kept in code. It must be a verified destination address
   * in Cloudflare Email Routing. Missing or malformed values fail closed.
   */
  CONTACT_RECIPIENT: string;
  CONTACT_SEND_LIMITER: {
    limit(options: { key: string }): Promise<{ success: boolean }>;
  };
}

/** Request body the LLC site sends through the service binding. */
export interface MailRequest {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export const SENDER = { email: "contact@appliedpolicysystems.com", name: "Applied Policy Systems" };

/** A single plain address: one @, a dot in the domain, and no spaces, commas or angle brackets. */
function isMailAddress(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 320 || /[\s,<>]/.test(value)) return false;
  const at = value.indexOf("@");
  if (at < 1 || at !== value.lastIndexOf("@")) return false;
  const domain = value.slice(at + 1);
  return domain.includes(".") && !domain.startsWith(".") && !domain.endsWith(".");
}

const LIMITS = { subject: 200, html: 50_000, text: 20_000, replyTo: 320 };
const MAX_BODY_BYTES = 512 * 1024;

function respond(status: number, body: Record<string, unknown>, requestId: string, retryAfter = 60): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
      "x-request-id": requestId,
      "cache-control": "no-store",
      ...((status === 429 || status === 503) ? { "Retry-After": String(retryAfter) } : {}),
    },
  });
}

async function readJsonBody(
  request: Request,
): Promise<{ ok: true; body: unknown } | { ok: false; tooLarge: boolean }> {
  const contentLength = request.headers.get("content-length");
  if (contentLength !== null) {
    if (!/^\d+$/.test(contentLength)) return { ok: false, tooLarge: false };
    if (Number(contentLength) > MAX_BODY_BYTES) return { ok: false, tooLarge: true };
  }

  const reader = request.body?.getReader();
  if (!reader) return { ok: false, tooLarge: false };
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        return { ok: false, tooLarge: true };
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return { ok: true, body: JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)) };
  } catch {
    return { ok: false, tooLarge: false };
  }
}

/** Returns the parsed request, or an error message when a field is missing, the wrong type or too long. */
export function parseMailRequest(raw: unknown): MailRequest | string {
  if (typeof raw !== "object" || raw === null) return "Body must be a JSON object";
  const r = raw as Record<string, unknown>;
  for (const key of ["subject", "html", "text"] as const) {
    if (typeof r[key] !== "string" || r[key] === "") return `${key} is required`;
    if ((r[key] as string).length > LIMITS[key]) return `${key} is too long`;
  }
  if (
    r.replyTo !== undefined &&
    (typeof r.replyTo !== "string" ||
      r.replyTo.length > LIMITS.replyTo ||
      /[\r\n]/.test(r.replyTo) ||
      !/^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/.test(r.replyTo))
  ) {
    return "replyTo is invalid";
  }
  if (/[\r\n]/.test(r.subject as string)) return "subject is invalid";
  return {
    subject: r.subject as string,
    html: r.html as string,
    text: r.text as string,
    replyTo: r.replyTo as string | undefined,
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const requestId = crypto.randomUUID();
    // Private Pages preflight: atomically claim only a one-way challenge hash.
    if (request.method === "POST" && new URL(request.url).pathname === "/_contact/challenge/claim") {
      const parsed = await readJsonBody(request);
      if (
        !parsed.ok || typeof parsed.body !== "object" || parsed.body === null ||
        !("tokenHash" in parsed.body) || typeof parsed.body.tokenHash !== "string" ||
        !/^[a-f0-9]{64}$/.test(parsed.body.tokenHash)
      ) return respond(400, { ok: false, error: "Invalid challenge claim" }, requestId);
      try {
        const claimed = await claimVerifiedChallenge(env.RECIPIENT_BUDGET, parsed.body.tokenHash);
        return new Response(null, {
          status: claimed ? 204 : 409,
          headers: { "cache-control": "no-store" },
        });
      } catch {
        console.error(JSON.stringify({ event: "mailer.challenge_claim_unavailable", requestId }));
        return respond(503, { ok: false, error: "Email service temporarily unavailable" }, requestId);
      }
    }
    // Private service-binding probe: validates durable storage without EMAIL.send.
    if (request.method === "GET" && new URL(request.url).pathname === "/_budget/ready") {
      try {
        await checkRecipientBudget(env.RECIPIENT_BUDGET, true);
        return respond(200, { ok: true, mode: env.RECIPIENT_BUDGET_MODE }, requestId);
      } catch {
        console.error(JSON.stringify({ event: "mailer.budget_unavailable", requestId }));
        return respond(503, { ok: false, error: "Email service temporarily unavailable" }, requestId);
      }
    }
    if (request.method !== "POST") return respond(405, { ok: false, error: "Use POST" }, requestId);

    const parsedBody = await readJsonBody(request);
    if (!parsedBody.ok) {
      return respond(
        parsedBody.tooLarge ? 413 : 400,
        { ok: false, error: parsedBody.tooLarge ? "Request body is too large" : "Body must be valid JSON" },
        requestId,
      );
    }
    const parsed = parseMailRequest(parsedBody.body);
    if (typeof parsed === "string") return respond(400, { ok: false, error: parsed }, requestId);

    if (!isMailAddress(env.CONTACT_RECIPIENT)) {
      console.error(JSON.stringify({ event: "mailer.recipient_misconfigured", requestId }));
      return respond(503, { ok: false, error: "Email service temporarily unavailable" }, requestId);
    }

    if (env.RECIPIENT_BUDGET_MODE !== "prepare" && env.RECIPIENT_BUDGET_MODE !== "enforce") {
      console.error(JSON.stringify({ event: "mailer.budget_misconfigured", requestId }));
      return respond(503, { ok: false, error: "Email service temporarily unavailable" }, requestId);
    }

    try {
      // One fixed recipient budget. Rotating client IPs, reply-to addresses or
      // submission content cannot obtain a fresh allowance.
      const decision = await env.CONTACT_SEND_LIMITER.limit({ key: "contact:recipient" });
      if (decision.success !== true) {
        console.warn(JSON.stringify({ event: "mailer.rate_limited", requestId }));
        return respond(429, { ok: false, error: "Too many messages. Please try again later." }, requestId);
      }
    } catch {
      // No send when the limiter fails; never log provider errors or form data.
      console.error(JSON.stringify({ event: "mailer.limit_unavailable", requestId }));
      return respond(503, { ok: false, error: "Email service temporarily unavailable" }, requestId);
    }

    if (env.RECIPIENT_BUDGET_MODE === "enforce") {
      try {
        const decision = await checkRecipientBudget(env.RECIPIENT_BUDGET);
        if (!decision.allowed) {
          console.warn(JSON.stringify({ event: "mailer.rate_limited", requestId }));
          return respond(429, { ok: false, error: "Too many messages. Please try again later." },
            requestId, decision.retryAfter);
        }
      } catch {
        // Fail closed, including timeouts and ambiguous reservation responses.
        // Never retry/refund: a reservation or email might already have succeeded.
        console.error(JSON.stringify({ event: "mailer.budget_unavailable", requestId }));
        return respond(503, { ok: false, error: "Email service temporarily unavailable" }, requestId);
      }
    }

    try {
      await env.EMAIL.send({ from: SENDER, to: env.CONTACT_RECIPIENT, ...parsed });
      console.info(JSON.stringify({ event: "mailer.sent", requestId }));
      return respond(200, { ok: true }, requestId);
    } catch {
      console.error(JSON.stringify({ event: "mailer.send_failed", requestId }));
      return respond(502, { ok: false, error: "Email delivery failed" }, requestId);
    }
  },
};
