import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.ts";
import {
  CHALLENGE_CLAIM_TTL_MS,
  MAX_ACTIVE_CHALLENGE_CLAIMS,
  RecipientBudget,
  checkRecipientBudget,
  claimVerifiedChallenge,
} from "../src/recipientBudget.ts";
import { FakeStorage, fakeEnv, mailRequest, namespace } from "./budgetHelpers.ts";

test("fresh mailer environments share exactly 20 reservations under concurrent distributed requests", async () => {
  const storage = new FakeStorage();
  const names: string[] = [];
  const sent: { to: string }[] = [];
  const responses = await Promise.all(Array.from({ length: 100 }, (_, i) =>
    worker.fetch(mailRequest(i), fakeEnv(storage, async (m) => { sent.push(m); }, names))));
  assert.equal(sent.length, 20);
  assert.equal(responses.filter((r) => r.status === 200).length, 20);
  assert.equal(responses.filter((r) => r.status === 429).length, 80);
  assert.deepEqual([...new Set(names)], ["contact:recipient"]);
  assert.deepEqual([...new Set(sent.map((m) => m.to))], ["contact@appliedpolicysystems.com"]);
  assert.equal(storage.data.size, 1);
  assert.equal((storage.data.get("attempts") as unknown[]).length, 20);
  assert.ok(responses.every((r) => r.headers.get("x-request-id")));
  assert.ok(responses.every((r) => r.headers.get("cache-control") === "no-store"));
});

test("rolling expiry survives object recreation, handles boundaries and backward clocks", async (t) => {
  let now = 100_000;
  t.mock.method(Date, "now", () => now);
  const storage = new FakeStorage();
  const reserve = () => checkRecipientBudget(namespace(storage));
  for (let i = 0; i < 10; i++) assert.equal((await reserve()).allowed, true);
  now += 30_000;
  for (let i = 0; i < 10; i++) assert.equal((await reserve()).allowed, true);
  assert.deepEqual(await reserve(), { allowed: false, retryAfter: 30 });
  now = 159_999;
  assert.deepEqual(await reserve(), { allowed: false, retryAfter: 1 });
  now = 160_000;
  for (let i = 0; i < 10; i++) assert.equal((await reserve()).allowed, true);
  assert.deepEqual(await reserve(), { allowed: false, retryAfter: 30 });
  now = 90_000; // No fresh allowance on clock rollback.
  assert.equal((await reserve()).allowed, false);
  now = 220_000;
  assert.equal((await reserve()).allowed, true);
  assert.deepEqual(storage.data.get("attempts"), [220_000]);
});

test("storage read, write and commit failures fail closed, then recover without resetting prior allowance", async (t) => {
  t.mock.method(console, "error", () => {});
  const storage = new FakeStorage();
  let sends = 0;
  const send = async () => { sends++; };
  for (let i = 0; i < 19; i++) await worker.fetch(mailRequest(i), fakeEnv(storage, send));
  for (const failure of ["failRead", "failWrite", "failCommit"] as const) {
    storage[failure] = true;
    const response = await worker.fetch(mailRequest(), fakeEnv(storage, send));
    assert.equal(response.status, 503);
    assert.equal(response.headers.get("retry-after"), "60");
    assert.equal(sends, 19);
    storage[failure] = false;
  }
  assert.equal((await worker.fetch(mailRequest(), fakeEnv(storage, send))).status, 200);
  assert.equal((await worker.fetch(mailRequest(), fakeEnv(storage, send))).status, 429);
  assert.equal(sends, 20);
});

test("email failure and lost reservation responses are not retried or refunded", async (t) => {
  t.mock.method(console, "error", () => {});
  const storage = new FakeStorage();
  let sends = 0;
  const env = fakeEnv(storage, async () => { sends++; throw new Error("private delivery error"); });
  assert.equal((await worker.fetch(mailRequest(), env)).status, 502);
  const actual = namespace(storage);
  env.RECIPIENT_BUDGET = {
    idFromName: actual.idFromName,
    get: (id) => ({ fetch: async (request) => {
      await actual.get(id).fetch(request); // Reservation committed, response lost.
      throw new Error("private network error");
    } }),
  };
  assert.equal((await worker.fetch(mailRequest(), env)).status, 503);
  assert.equal(sends, 1);
  env.RECIPIENT_BUDGET = actual;
  env.EMAIL.send = async () => { sends++; };
  for (let i = 0; i < 18; i++) assert.equal((await worker.fetch(mailRequest(i), env)).status, 200);
  assert.equal((await worker.fetch(mailRequest(), env)).status, 429);
  assert.equal(sends, 19);
});

test("missing binding, invalid mode, bad responses and corrupt state never allow email or expose data", async (t) => {
  const logs: string[] = [];
  t.mock.method(console, "error", (entry: unknown) => { logs.push(String(entry)); });
  const storage = new FakeStorage();
  const env = fakeEnv(storage, async () => assert.fail("must not send"));
  const original = env.RECIPIENT_BUDGET;
  Object.assign(env, { RECIPIENT_BUDGET: undefined });
  assert.equal((await worker.fetch(mailRequest(), env)).status, 503);
  env.RECIPIENT_BUDGET = original;
  for (const mode of [undefined, "", "typo"]) {
    Object.assign(env, { RECIPIENT_BUDGET_MODE: mode });
    assert.equal((await worker.fetch(mailRequest(), env)).status, 503);
  }
  env.RECIPIENT_BUDGET_MODE = "enforce";
  for (const value of [null, {}, { allowed: true }, { allowed: "true", retryAfter: 0 },
    { allowed: false, retryAfter: -1 }, { allowed: false, retryAfter: 61 }]) {
    env.RECIPIENT_BUDGET = {
      idFromName: (name) => name,
      get: () => ({ fetch: async () => Response.json(value) }),
    };
    assert.equal((await worker.fetch(mailRequest(), env)).status, 503);
  }
  for (const response of [() => new Response("private bad JSON"),
    () => Response.json({ allowed: true, retryAfter: 0 }, { status: 503 })]) {
    env.RECIPIENT_BUDGET = {
      idFromName: (name) => name, get: () => ({ fetch: async () => response() }),
    };
    assert.equal((await worker.fetch(mailRequest(), env)).status, 503);
  }
  env.RECIPIENT_BUDGET = original;
  storage.data.set("attempts", ["private corrupt value"]);
  assert.equal((await worker.fetch(mailRequest(), env)).status, 503);
  assert.ok(logs.every((entry) => !/private|sender|example.org/.test(entry)));
});

test("prepare mode retains native limiter; readiness verifies storage without email or budget consumption", async (t) => {
  t.mock.method(console, "error", () => {});
  const storage = new FakeStorage();
  let sends = 0;
  const env = fakeEnv(storage, async () => { sends++; });
  env.RECIPIENT_BUDGET_MODE = "prepare";
  const binding = env.RECIPIENT_BUDGET;
  Object.assign(env, { RECIPIENT_BUDGET: undefined }); // Not provisioned yet.
  assert.equal((await worker.fetch(mailRequest(), env)).status, 200);
  assert.equal((await worker.fetch(new Request("https://aps-mailer/_budget/ready"), env)).status, 503);
  env.CONTACT_SEND_LIMITER.limit = async () => ({ success: false });
  assert.equal((await worker.fetch(mailRequest(), env)).status, 429);
  assert.equal(sends, 1);
  env.RECIPIENT_BUDGET = binding;
  const ready = new Request("https://aps-mailer/_budget/ready");
  assert.equal((await worker.fetch(ready, env)).status, 200);
  assert.deepEqual(storage.data.get("attempts"), []);
  storage.failWrite = true;
  assert.equal((await worker.fetch(ready, env)).status, 503);
  storage.failWrite = false;
  env.RECIPIENT_BUDGET_MODE = "enforce";
  env.CONTACT_SEND_LIMITER.limit = async () => ({ success: true });
  for (let i = 0; i < 20; i++) assert.equal((await worker.fetch(mailRequest(i), env)).status, 200);
  assert.equal((await worker.fetch(ready, env)).status, 200);
  assert.equal((await worker.fetch(mailRequest(), env)).status, 429);
  assert.equal(sends, 21);
});

test("invalid mail never consumes persistent allowance, and object rejects unknown operations", async () => {
  const storage = new FakeStorage();
  const env = fakeEnv(storage, async () => assert.fail("must not send"));
  const invalid = new Request("https://aps-mailer/send", { method: "POST", body: "{}" });
  assert.equal((await worker.fetch(invalid, env)).status, 400);
  assert.equal(storage.data.size, 0);
  const object = new RecipientBudget({ storage });
  assert.equal((await object.fetch(new Request("https://budget/reserve"))).status, 404);
  assert.equal((await object.fetch(new Request("https://budget/reset", { method: "POST" }))).status, 404);
  assert.equal(storage.data.size, 0);
});

test("challenge fingerprints are atomic across fresh stubs, expire and fail closed", async (t) => {
  let now = 200_000;
  t.mock.method(Date, "now", () => now);
  t.mock.method(console, "error", () => {});
  const storage = new FakeStorage();
  let sends = 0;
  const env = fakeEnv(storage, async () => { sends++; });
  const hash = "f".repeat(64);
  const claimRequest = (tokenHash: string) => new Request("https://aps-mailer/_contact/challenge/claim", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ tokenHash }),
  });

  const claims = await Promise.all(Array.from({ length: 40 }, () =>
    worker.fetch(claimRequest(hash), env)));
  assert.equal(claims.filter((response) => response.status === 204).length, 1);
  assert.equal(claims.filter((response) => response.status === 409).length, 39);
  assert.equal(sends, 0, "claim requests never send mail");
  const saved = storage.data.get("challenge-claims") as { claims: { tokenHash: string }[] };
  assert.deepEqual(saved.claims.map((claim) => claim.tokenHash), [hash]);
  assert.ok(!JSON.stringify(saved).includes("raw-token"));

  now += CHALLENGE_CLAIM_TTL_MS;
  assert.equal((await worker.fetch(claimRequest(hash), env)).status, 204);
  const active = storage.data.get("challenge-claims") as { claims: unknown[] };
  assert.equal(active.claims.length, 1, "expired fingerprints are pruned when the next claim arrives");

  storage.failWrite = true;
  assert.equal((await worker.fetch(claimRequest("e".repeat(64)), env)).status, 503);
  assert.equal(sends, 0);
  storage.failWrite = false;

  now += CHALLENGE_CLAIM_TTL_MS;
  const namespace = env.RECIPIENT_BUDGET;
  for (let i = 0; i < MAX_ACTIVE_CHALLENGE_CLAIMS; i++) {
    await claimVerifiedChallenge(namespace, i.toString(16).padStart(64, "0"));
  }
  assert.equal((await worker.fetch(claimRequest("c".repeat(64)), env)).status, 503);
  assert.equal(sends, 0);
});

test("idle alarms remove only expired hashes, reschedule active claims and leave allowance untouched", async (t) => {
  let now = 100_000;
  t.mock.method(Date, "now", () => now);
  const storage = new FakeStorage();
  const budget = namespace(storage);
  const first = "a".repeat(64);
  const second = "b".repeat(64);
  await claimVerifiedChallenge(budget, first);
  const firstExpiry = now + CHALLENGE_CLAIM_TTL_MS;
  assert.equal(storage.alarmAt, firstExpiry);
  now += 30_000;
  await claimVerifiedChallenge(budget, second);
  assert.equal(await claimVerifiedChallenge(budget, first), false);
  assert.equal(storage.alarmAt, firstExpiry, "later or duplicate claims cannot postpone cleanup");
  for (let i = 0; i < 20; i++) await checkRecipientBudget(budget);
  const attempts = structuredClone(storage.data.get("attempts"));

  // An early alarm (including clock rollback) cannot erase active claims.
  now = 90_000;
  await new RecipientBudget({ storage }).alarm();
  assert.equal(storage.alarmAt, firstExpiry);
  now = firstExpiry - 1;
  await new RecipientBudget({ storage }).alarm();
  assert.equal((storage.data.get("challenge-claims") as { claims: unknown[] }).claims.length, 2);
  now = firstExpiry;
  await new RecipientBudget({ storage }).alarm();
  assert.deepEqual(storage.data.get("challenge-claims"), {
    observedAt: now, claims: [{ tokenHash: second, expiresAt: firstExpiry + 30_000 }],
  });
  assert.deepEqual(storage.data.get("attempts"), attempts);
  assert.equal(storage.alarmAt, firstExpiry + 30_000);
  now += 30_000;
  await new RecipientBudget({ storage }).alarm();
  assert.equal(storage.data.has("challenge-claims"), false, "delete the final hash and its metadata");
  assert.equal(storage.alarmAt, null);
  await new RecipientBudget({ storage }).alarm(); // Retried delivery is harmless.
  assert.deepEqual(storage.data.get("attempts"), attempts);
});

test("alarm scheduling and cleanup failures roll back claims without changing allowance", async (t) => {
  let now = 100_000;
  t.mock.method(Date, "now", () => now);
  const storage = new FakeStorage();
  const budget = namespace(storage);
  await checkRecipientBudget(budget);
  const attempts = structuredClone(storage.data.get("attempts"));
  storage.failAlarm = true;
  await assert.rejects(claimVerifiedChallenge(budget, "a".repeat(64)));
  assert.equal(storage.data.has("challenge-claims"), false);
  assert.equal(storage.alarmAt, null);
  storage.failAlarm = false;
  await claimVerifiedChallenge(budget, "a".repeat(64));
  const claims = structuredClone(storage.data.get("challenge-claims"));
  const alarmAt = storage.alarmAt;
  now += CHALLENGE_CLAIM_TTL_MS;
  for (const failure of ["failRead", "failWrite", "failCommit", "failAlarm"] as const) {
    storage[failure] = true;
    await assert.rejects(new RecipientBudget({ storage }).alarm());
    assert.deepEqual(storage.data.get("challenge-claims"), claims);
    assert.deepEqual(storage.data.get("attempts"), attempts);
    assert.equal(storage.alarmAt, alarmAt);
    storage[failure] = false;
  }
  await new RecipientBudget({ storage }).alarm();
  assert.equal(storage.data.has("challenge-claims"), false);
  assert.equal(storage.alarmAt, null);
  assert.deepEqual(storage.data.get("attempts"), attempts);
});
