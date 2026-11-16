/** One stable object name for this mailbox across every caller/isolate/region.
 * Do not version or derive it from form data: that would create fresh budgets.
 */
export const RECIPIENT_BUDGET_NAME = "contact:recipient";
export const RECIPIENT_LIMIT = 20;
export const RECIPIENT_WINDOW_MS = 60_000;
const STORAGE_KEY = "attempts";

interface BudgetTransaction {
  get<T>(key: string): Promise<T | undefined>;
  put<T>(key: string, value: T): Promise<void>;
}

/** Minimal runtime contracts also used by deterministic, no-email tests. */
export interface BudgetStorage {
  transaction<T>(closure: (txn: BudgetTransaction) => Promise<T>): Promise<T>;
}

export interface RecipientBudgetNamespace {
  idFromName(name: string): unknown;
  get(id: unknown): { fetch(request: Request): Promise<Response> };
}

export interface BudgetDecision {
  allowed: boolean;
  retryAfter: number;
}

function readAttempts(value: unknown): number[] {
  if (value === undefined) return [];
  if (
    !Array.isArray(value) || value.length > RECIPIENT_LIMIT ||
    value.some((time, i) =>
      !Number.isSafeInteger(time) || time < 0 || (i > 0 && time < value[i - 1]))
  ) throw new Error("Invalid budget state");
  return value;
}

/** SQLite-backed Durable Object. No PII, email bodies, or client keys are stored.
 * Transactions reserve before delivery, and output gates confirm durable writes.
 * An expired rolling window is pruned on access; no cleanup alarm is needed.
 */
export class RecipientBudget {
  private storage: BudgetStorage;

  constructor(state: { storage: BudgetStorage }) {
    this.storage = state.storage;
  }

  async fetch(request: Request): Promise<Response> {
    const path = new URL(request.url).pathname;
    const ready = request.method === "GET" && path === "/ready";
    if (!ready && !(request.method === "POST" && path === "/reserve")) {
      return new Response(null, { status: 404 });
    }
    // No external I/O or email in this retriable transaction.
    const decision = await this.storage.transaction(async (txn) => {
      const stored = readAttempts(await txn.get<unknown>(STORAGE_KEY));
      // A backwards clock must not erase reservations.
      const now = Math.max(Date.now(), stored.at(-1) ?? 0);
      const attempts = stored.filter((time) => time > now - RECIPIENT_WINDOW_MS);
      if (ready) {
        // Verify read AND durable write without consuming/resetting allowance.
        await txn.put(STORAGE_KEY, attempts);
        return { allowed: true, retryAfter: 0 };
      }
      if (attempts.length >= RECIPIENT_LIMIT) {
        return {
          allowed: false,
          retryAfter: Math.max(1, Math.ceil((attempts[0] + RECIPIENT_WINDOW_MS - now) / 1000)),
        };
      }
      attempts.push(now);
      await txn.put(STORAGE_KEY, attempts);
      return { allowed: true, retryAfter: 0 };
    });
    return ready
      ? new Response(null, { status: 204 })
      : Response.json(decision, { headers: { "cache-control": "no-store" } });
  }
}

export async function checkRecipientBudget(
  namespace: RecipientBudgetNamespace,
  ready = false,
): Promise<BudgetDecision> {
  const stub = namespace.get(namespace.idFromName(RECIPIENT_BUDGET_NAME));
  const response = await stub.fetch(new Request(`https://recipient-budget/${ready ? "ready" : "reserve"}`, {
    method: ready ? "GET" : "POST",
    signal: AbortSignal.timeout(5000),
  }));
  if (ready && response.status === 204) return { allowed: true, retryAfter: 0 };
  if (!ready && response.status === 200) {
    const decision = await response.json() as Partial<BudgetDecision> | null;
    if (decision?.allowed === true && decision.retryAfter === 0) return { allowed: true, retryAfter: 0 };
    if (decision?.allowed === false && Number.isInteger(decision.retryAfter) &&
      decision.retryAfter! >= 1 && decision.retryAfter! <= 60) {
      return { allowed: false, retryAfter: decision.retryAfter! };
    }
  }
  throw new Error("Recipient budget unavailable");
}
