/** One stable object name for this mailbox across every caller/isolate/region.
 * Do not version or derive it from form data: that would create fresh budgets.
 */
export const RECIPIENT_BUDGET_NAME = "contact:recipient";
export const RECIPIENT_LIMIT = 20;
export const RECIPIENT_WINDOW_MS = 60_000;
export const CHALLENGE_CLAIM_TTL_MS = 5 * 60_000;
export const MAX_ACTIVE_CHALLENGE_CLAIMS = 500;
const STORAGE_KEY = "attempts";
const CHALLENGE_CLAIMS_KEY = "challenge-claims";
const TOKEN_HASH_PATTERN = /^[a-f0-9]{64}$/;

interface ChallengeClaims {
  observedAt: number;
  claims: { tokenHash: string; expiresAt: number }[];
}

interface BudgetTransaction {
  get<T>(key: string): Promise<T | undefined>;
  put<T>(key: string, value: T): Promise<void>;
  delete(key: string): Promise<boolean>;
  setAlarm(time: number): Promise<void>;
  deleteAlarm(): Promise<void>;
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

function readChallengeClaims(value: unknown): ChallengeClaims {
  if (value === undefined) return { observedAt: 0, claims: [] };
  if (typeof value !== "object" || value === null) throw new Error("Invalid challenge claim state");
  const state = value as { observedAt?: unknown; claims?: unknown };
  const invalidClaim = (claim: unknown): boolean => {
    if (typeof claim !== "object" || claim === null) return true;
    const entry = claim as { tokenHash?: unknown; expiresAt?: unknown };
    return typeof entry.tokenHash !== "string" || !TOKEN_HASH_PATTERN.test(entry.tokenHash) ||
      typeof entry.expiresAt !== "number" || !Number.isSafeInteger(entry.expiresAt) || entry.expiresAt < 0;
  };
  if (
    !Number.isSafeInteger(state.observedAt) || typeof state.observedAt !== "number" || state.observedAt < 0 ||
    !Array.isArray(state.claims) || state.claims.length > MAX_ACTIVE_CHALLENGE_CLAIMS ||
    state.claims.some(invalidClaim)
  ) throw new Error("Invalid challenge claim state");
  return { observedAt: state.observedAt, claims: state.claims as ChallengeClaims["claims"] };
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
 * Mail reservations are pruned on access; challenge hashes expire via an alarm.
 */
export class RecipientBudget {
  private storage: BudgetStorage;

  constructor(state: { storage: BudgetStorage }) {
    this.storage = state.storage;
  }

  async fetch(request: Request): Promise<Response> {
    const path = new URL(request.url).pathname;
    const ready = request.method === "GET" && path === "/ready";
    const claimChallenge = request.method === "POST" && path === "/claim-challenge";
    if (claimChallenge) {
      let body: unknown;
      try {
        body = await request.json();
      } catch {
        return new Response(null, { status: 400 });
      }
      if (
        typeof body !== "object" || body === null || !("tokenHash" in body) ||
        typeof body.tokenHash !== "string" || !TOKEN_HASH_PATTERN.test(body.tokenHash)
      ) return new Response(null, { status: 400 });
      const claimed = await this.claimChallenge(body.tokenHash);
      return new Response(null, { status: claimed ? 204 : 409 });
    }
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

  private async claimChallenge(tokenHash: string): Promise<boolean> {
    return this.storage.transaction(async (txn) => {
      const stored = readChallengeClaims(await txn.get<unknown>(CHALLENGE_CLAIMS_KEY));
      // A backwards clock may extend retention, but must never expire a claim early.
      const now = Math.max(Date.now(), stored.observedAt);
      const active = stored.claims.filter((claim) => claim.expiresAt > now);
      if (active.some((claim) => claim.tokenHash === tokenHash)) {
        await this.saveClaims(txn, { observedAt: now, claims: active });
        return false;
      }
      if (active.length >= MAX_ACTIVE_CHALLENGE_CLAIMS) throw new Error("Challenge claim capacity reached");
      active.push({ tokenHash, expiresAt: now + CHALLENGE_CLAIM_TTL_MS });
      await this.saveClaims(txn, { observedAt: now, claims: active });
      return true;
    });
  }

  /** No email or budget mutation. A failed transaction throws for runtime retry. */
  async alarm(): Promise<void> {
    await this.storage.transaction(async (txn) => {
      const stored = readChallengeClaims(await txn.get<unknown>(CHALLENGE_CLAIMS_KEY));
      const now = Math.max(Date.now(), stored.observedAt);
      await this.saveClaims(txn, {
        observedAt: now,
        claims: stored.claims.filter((claim) => claim.expiresAt > now),
      });
    });
  }

  private async saveClaims(txn: BudgetTransaction, state: ChallengeClaims): Promise<void> {
    if (state.claims.length === 0) {
      await txn.delete(CHALLENGE_CLAIMS_KEY);
      await txn.deleteAlarm();
      return;
    }
    // Commit the hashes and their earliest cleanup time together. New claims
    // and duplicate requests must not postpone cleanup of older fingerprints.
    await txn.put(CHALLENGE_CLAIMS_KEY, state);
    await txn.setAlarm(Math.min(...state.claims.map((claim) => claim.expiresAt)));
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

/** Atomically claim one already-verified token fingerprint across all Pages callers. */
export async function claimVerifiedChallenge(
  namespace: RecipientBudgetNamespace,
  tokenHash: string,
): Promise<boolean> {
  if (!TOKEN_HASH_PATTERN.test(tokenHash)) throw new Error("Invalid challenge token hash");
  const stub = namespace.get(namespace.idFromName(RECIPIENT_BUDGET_NAME));
  const response = await stub.fetch(new Request("https://recipient-budget/claim-challenge", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ tokenHash }),
    signal: AbortSignal.timeout(5000),
  }));
  if (response.status === 204) return true;
  if (response.status === 409) return false;
  throw new Error("Challenge claim unavailable");
}
