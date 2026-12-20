import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { Miniflare, Log, LogLevel, convertV4MiniflareOptions } from "miniflare";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { mailRequest } from "./budgetHelpers.ts";
import { CHALLENGE_CLAIM_TTL_MS, RECIPIENT_BUDGET_NAME } from "../src/recipientBudget.ts";
import { setTimeout as delay } from "node:timers/promises";

async function getWorkerFetcher(runtime: Miniflare, name: string) {
  // Miniflare 5's ReplaceWorkersTypes currently maps Fetcher to Request.
  // Keep the workaround local and verify the actual service-binding contract.
  const worker: unknown = await runtime.getWorker(name);
  assert.ok(
    worker !== null && typeof worker === "object" &&
    "fetch" in worker && typeof worker.fetch === "function",
    `Worker ${name} must expose fetch`,
  );
  return worker as { fetch: typeof import("miniflare").fetch };
}

test("workerd SQLite: two mailer instances and MAILER callers share allowance across runtime restart", { timeout: 45_000 }, async () => {
  const root = fileURLToPath(new URL("../../../generated-artifacts/", import.meta.url));
  await mkdir(root, { recursive: true });
  const persist = await mkdtemp(`${root}contact-budget-`);
  // Test-only wrapper: there is NO send_email binding, credentials, Gmail, or
  // outbound provider request anywhere in this runtime. Local fake sink only.
  const bundle = await build({
    stdin: {
      contents: `
        import mailer from "./src/index.ts";
        export { RecipientBudget } from "./src/index.ts";
        export default {
          fetch(request, env) {
            return mailer.fetch(request, {
              ...env,
              CONTACT_SEND_LIMITER: { limit: async () => ({ success: true }) },
              EMAIL: { send: async () => {
                await env.FAKE_EMAIL.fetch("https://fake-email/sink", { method: "POST" });
              } },
            });
          }
        };`,
      resolveDir: fileURLToPath(new URL("../", import.meta.url)),
    },
    bundle: true, write: false, format: "esm", platform: "browser", target: "es2022",
  });
  const script = bundle.outputFiles[0].text;
  let sends = 0;
  // Miniflare 5 uses a new config shape; its official adapter accepts the
  // familiar binding-based test configuration.
  const createRuntime = () => new Miniflare({
    ...convertV4MiniflareOptions({
    log: new Log(LogLevel.NONE),
    workers: [
      ...["region-a", "region-b"].map((name) => ({
        name, modules: true, script, compatibilityDate: "2026-04-09",
        outboundService: async () => { throw new Error("No external network allowed in fake-email tests"); },
        bindings: { RECIPIENT_BUDGET_MODE: "enforce", CONTACT_RECIPIENT: "inbox@example.org" },
        durableObjects: {
          RECIPIENT_BUDGET: { className: "RecipientBudget", scriptName: "region-a", useSQLite: true },
        },
        serviceBindings: {
          FAKE_EMAIL: async () => { sends++; return new Response(null, { status: 204 }); },
        },
      })),
      // Exercise the unchanged Pages MAILER service-binding contract too.
      {
        name: "pages-a", modules: true, compatibilityDate: "2026-04-09",
        script: "export default { fetch(request, env) { return env.MAILER.fetch(request); } };",
        serviceBindings: { MAILER: "region-a" },
      },
      {
        name: "pages-b", modules: true, compatibilityDate: "2026-04-09",
        script: "export default { fetch(request, env) { return env.MAILER.fetch(request); } };",
        serviceBindings: { MAILER: "region-b" },
      },
    ],
    }),
    // The v5 adapter does NOT preserve v4's durableObjectsPersist option.
    resourcePersistencePath: persist,
  });
  let mf: Miniflare | undefined;
  try {
    mf = createRuntime();
    const first = await getWorkerFetcher(mf, "pages-a");
    // Readiness verifies provisioning but does not spend the budget.
    assert.equal((await first.fetch("https://pages/_budget/ready")).status, 200);
    const persistedHash = "a".repeat(64);
    const claimInit = (tokenHash: string) => ({
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ tokenHash }),
    });
    assert.equal((await first.fetch(
      "https://pages/_contact/challenge/claim", claimInit(persistedHash),
    )).status, 204);
    for (let i = 0; i < 7; i++) {
      const request = mailRequest(i);
      assert.equal((await first.fetch(request.url, { method: "POST", body: await request.text() })).status, 200);
    }
    await mf.dispose();
    mf = createRuntime();
    const callers = await Promise.all([getWorkerFetcher(mf, "pages-a"), getWorkerFetcher(mf, "pages-b")]);
    const persistedClaims = await Promise.all(callers.map((caller) =>
      caller.fetch("https://pages/_contact/challenge/claim", claimInit(persistedHash))));
    assert.ok(persistedClaims.every((response) => response.status === 409), "replay state survives runtime restart");
    const concurrentHash = "b".repeat(64);
    const concurrentClaims = await Promise.all(callers.map((caller) =>
      caller.fetch("https://pages/_contact/challenge/claim", claimInit(concurrentHash))));
    assert.deepEqual(concurrentClaims.map((response) => response.status).sort(), [204, 409]);
    assert.equal(sends, 7, "challenge claims never dispatch email");
    const responses = await Promise.all(Array.from({ length: 80 }, async (_, i) => {
      const request = mailRequest(i + 7);
      const headers: Record<string, string> = {};
      request.headers.forEach((value, key) => { headers[key] = value; });
      return callers[i % 2].fetch(request.url, {
        method: "POST", headers, body: await request.text(),
      });
    }));
    assert.equal(responses.filter((r) => r.status === 200).length, 13);
    assert.equal(responses.filter((r) => r.status === 429).length, 67);
    assert.equal(sends, 20);
    for (const response of responses.filter((r) => r.status === 429)) {
      const retryAfter = Number(response.headers.get("retry-after"));
      assert.ok(retryAfter > 0 && retryAfter <= 60);
    }
    assert.equal((await callers[1].fetch("https://pages/_budget/ready")).status, 200);
    const blocked = mailRequest();
    assert.equal((await callers[0].fetch(blocked.url, { method: "POST", body: await blocked.text() })).status, 429);
    assert.equal(sends, 20);
  } finally {
    await mf?.dispose();
    await rm(persist, { recursive: true, force: true });
  }
});

test("workerd SQLite: scheduled alarms clean idle hashes after restart without resetting mail allowance", { timeout: 30_000 }, async () => {
  const root = fileURLToPath(new URL("../../../generated-artifacts/", import.meta.url));
  await mkdir(root, { recursive: true });
  const persist = await mkdtemp(`${root}contact-cleanup-`);
  const bundle = await build({
    stdin: {
      // Test-only storage inspection and shortened deadlines avoid waiting five
      // minutes. The production claim logic and automatic alarm handler run
      // unchanged. No mailer, email binding, credentials or network access.
      contents: `
        import { RecipientBudget as Budget } from "./src/recipientBudget.ts";
        export class RecipientBudget extends Budget {
          constructor(ctx) { super(ctx); this.testStorage = ctx.storage; }
          async fetch(request) {
            const path = new URL(request.url).pathname;
            if (path === "/test/state") {
              return Response.json(await this.testStorage.transaction(async (txn) => ({
                claims: await txn.get("challenge-claims") ?? null,
                attempts: await txn.get("attempts"),
                alarmAt: await txn.getAlarm(),
              })));
            }
            if (path === "/test/shorten") {
              await this.testStorage.transaction(async (txn) => {
                const state = await txn.get("challenge-claims");
                const now = Date.now();
                state.claims[0].expiresAt = now + 1500;
                state.claims[1].expiresAt = now + 6000;
                await txn.put("challenge-claims", state);
                await txn.setAlarm(state.claims[0].expiresAt);
              });
              return new Response(null, { status: 204 });
            }
            return super.fetch(request);
          }
        }
        export default {
          fetch(request, env) {
            return env.BUDGET.get(env.BUDGET.idFromName("${RECIPIENT_BUDGET_NAME}")).fetch(request);
          }
        };`,
      resolveDir: fileURLToPath(new URL("../", import.meta.url)),
    },
    bundle: true, write: false, format: "esm", platform: "browser", target: "es2022",
  });
  const createRuntime = () => new Miniflare({
    ...convertV4MiniflareOptions({
      log: new Log(LogLevel.NONE),
      workers: [{
        name: "cleanup", modules: true, script: bundle.outputFiles[0].text,
        compatibilityDate: "2026-04-09",
        outboundService: async () => { throw new Error("External network forbidden"); },
        durableObjects: { BUDGET: { className: "RecipientBudget", useSQLite: true } },
      }],
    }),
    resourcePersistencePath: persist,
  });
  type Snapshot = {
    claims: { observedAt: number; claims: { tokenHash: string; expiresAt: number }[] } | null;
    attempts: number[];
    alarmAt: number | null;
  };
  let mf: Miniflare | undefined;
  try {
    mf = createRuntime();
    let caller = await getWorkerFetcher(mf, "cleanup");
    const snapshot = async () =>
      await (await caller.fetch("https://budget/test/state")).json() as Snapshot;
    const beforeClaims = Date.now();
    for (const tokenHash of ["a".repeat(64), "b".repeat(64)]) {
      assert.equal((await caller.fetch("https://budget/claim-challenge", {
        method: "POST", body: JSON.stringify({ tokenHash }),
      })).status, 204);
    }
    const scheduled = await snapshot();
    assert.equal(scheduled.claims?.claims.length, 2);
    assert.equal(scheduled.alarmAt, scheduled.claims!.claims[0].expiresAt);
    assert.ok(scheduled.alarmAt! >= beforeClaims + CHALLENGE_CLAIM_TTL_MS);
    assert.ok(scheduled.alarmAt! <= Date.now() + CHALLENGE_CLAIM_TTL_MS);
    for (let i = 0; i < 20; i++) {
      const response = await caller.fetch("https://budget/reserve", { method: "POST" });
      assert.deepEqual(await response.json(), { allowed: true, retryAfter: 0 });
    }
    const attempts = (await snapshot()).attempts;
    assert.equal((await caller.fetch("https://budget/test/shorten", { method: "POST" })).status, 204);
    await mf.dispose();
    mf = createRuntime();
    caller = await getWorkerFetcher(mf, "cleanup");
    // Only inspect storage while waiting: never invoke alarm() or submit a
    // contact/challenge request to trigger cleanup.
    const waitForCount = async (count: number) => {
      const deadline = Date.now() + 10_000;
      while (Date.now() < deadline) {
        const state = await snapshot();
        assert.deepEqual(state.attempts, attempts);
        if ((state.claims?.claims.length ?? 0) === count) return state;
        await delay(25);
      }
      assert.fail(`Idle alarm did not reduce claims to ${count}`);
    };
    const partial = await waitForCount(1);
    assert.equal(partial.claims!.claims[0].tokenHash, "b".repeat(64));
    assert.equal(partial.alarmAt, partial.claims!.claims[0].expiresAt);
    const blocked = await caller.fetch("https://budget/reserve", { method: "POST" });
    assert.equal((await blocked.json() as { allowed: boolean }).allowed, false);
    const empty = await waitForCount(0);
    assert.equal(empty.claims, null);
    assert.equal(empty.alarmAt, null);
  } finally {
    await mf?.dispose();
    await rm(persist, { recursive: true, force: true });
  }
});
