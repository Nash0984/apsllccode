import test from "node:test";
import assert from "node:assert/strict";
import monitor, { ContactAlerts } from "../src/monitor/index.ts";
import { COOLDOWN, MINUTE, OUTCOMES, emptyState, record, type MonitorState } from "../src/monitor/policy.ts";
import mailer, { type Env } from "../src/index.ts";
import { FakeStorage as FakeBudgetStorage, fakeEnv } from "./budgetHelpers.ts";

class FakeStorage {
  data = new Map<string, unknown>();
  alarmAt: number | null = null;
  private lock: Promise<unknown> = Promise.resolve();
  async get<T>(key: string): Promise<T | undefined> {
    return structuredClone(this.data.get(key)) as T | undefined;
  }
  async put<T>(key: string, value: T) { this.data.set(key, structuredClone(value)); }
  async getAlarm() { return this.alarmAt; }
  async setAlarm(time: number) { this.alarmAt = time; }
  async deleteAlarm() { this.alarmAt = null; }
  transaction<T>(callback: (storage: FakeStorage) => Promise<T>): Promise<T> {
    const next = this.lock.then(() => callback(this));
    this.lock = next.catch(() => {});
    return next;
  }
}

const request = (outcome: string) => new Request("https://monitor/outcome", {
  method: "POST", body: JSON.stringify({ outcome }),
});
function setup(webhook = "https://alerts.example.invalid/private-secret") {
  const storage = new FakeStorage();
  const env: ConstructorParameters<typeof ContactAlerts>[1] = {
    CONTACT_ALERT_WEBHOOK: webhook,
    CONTACT_ALERTS: { idFromName: () => "fixed-id", get: () => ({ fetch: (r: Request) => object.fetch(r) }) },
  };
  const object: ContactAlerts = new ContactAlerts({ storage }, env);
  return { storage, env, object };
}

test("threshold policy distinguishes abuse from faults and bounds storage", () => {
  const state = emptyState();
  for (let i = 0; i < 19; i++) record(state, "rate_limited", MINUTE);
  assert.equal(Object.keys(state.pending).length, 0);
  record(state, "rate_limited", MINUTE);
  assert.equal(state.pending.rate_limited?.count, 20);
  for (const outcome of OUTCOMES.filter((x) => x !== "sent" && x !== "rate_limited")) {
    record(state, outcome, MINUTE);
    assert.equal(state.pending[outcome]?.count, 1);
  }
  for (let i = 1; i <= 100; i++) record(state, "sent", MINUTE * i);
  assert.equal(state.buckets.length, 5);
  assert.equal(Object.keys(state.pending).length, 6);
});

test("window expiry, threshold boundary and cooldown do not fire early", () => {
  const state = emptyState();
  for (let i = 0; i < 19; i++) record(state, "rate_limited", 0);
  record(state, "rate_limited", 5 * MINUTE);
  assert.equal(Object.keys(state.pending).length, 0, "expired counts must not trigger");
  record(state, "delivery_failed", 0);
  delete state.pending.delivery_failed; // Simulated successful notification.
  record(state, "delivery_failed", COOLDOWN - 1);
  assert.equal(Object.keys(state.pending).length, 0);
  record(state, "delivery_failed", COOLDOWN);
  assert.equal(Object.values(state.pending).find((notice) => notice.incident === "delivery_failed")?.count, 2);
});

test("ingress rejects raw logs, extra fields and oversized bodies; persists only counters", async () => {
  const { object, env, storage } = setup();
  for (const body of [
    "{bad", "null", "[]", '{"outcome":"unknown"}',
    '{"outcome":"sent","email":"private@example.invalid"}', "x".repeat(129),
  ]) {
    assert.equal((await object.fetch(new Request("https://monitor", { method: "POST", body }))).status, 400);
  }
  assert.equal((await object.fetch(new Request("https://monitor"))).status, 400);
  assert.equal(storage.data.size, 0);
  assert.equal((await monitor.fetch(request("sent"), env)).status, 204);
  const state = await storage.get<MonitorState>("state");
  assert.equal(state?.buckets[0].counts.sent, 1);
  assert.equal(storage.alarmAt, null, "success is not an incident");
});

test("concurrent outcomes produce one durable, owner-visible alert per category", async (t) => {
  const { object, storage } = setup();
  const payloads: string[] = [];
  const safeLogs: string[] = [];
  t.mock.method(console, "info", (value: string) => safeLogs.push(value));
  t.mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit) => {
    payloads.push(String(init.body));
    assert.equal(init.redirect, "error");
    return new Response(null, { status: 204 });
  });
  await Promise.all(Array.from({ length: 25 }, () => object.fetch(request("rate_limited"))));
  await object.fetch(request("limiter_unavailable"));
  await object.fetch(request("delivery_failed"));
  assert.notEqual(storage.alarmAt, null);
  storage.alarmAt = null; // Cloudflare clears an alarm before invoking its handler.
  await object.alarm();
  assert.equal(payloads.length, 3);
  assert.ok(payloads.some((text) => text.includes("rate_limited")));
  assert.ok(payloads.some((text) => text.includes("do not bypass the limiter")));
  assert.ok(payloads.some((text) => text.includes("Do not retry submitted mail")));
  assert.ok(payloads.every((text) => !text.includes("private-secret")));
  assert.equal(Object.keys((await storage.get<MonitorState>("state"))!.pending).length, 0);
  assert.equal(storage.alarmAt, null);
  await object.fetch(request("delivery_failed"));
  await object.alarm();
  assert.equal(payloads.length, 3, "cooldown suppresses duplicate notifications");
  assert.equal(safeLogs.length, 3);
});

test("failed webhook stays queued across restarts and retries without new contact traffic", async (t) => {
  let now = 100 * MINUTE;
  t.mock.method(Date, "now", () => now);
  const { object, storage, env } = setup();
  const logs: string[] = [];
  t.mock.method(console, "error", (value: string) => logs.push(value));
  t.mock.method(console, "info", () => {});
  let calls = 0;
  t.mock.method(globalThis, "fetch", async () => {
    calls++;
    if (calls === 1) throw new Error("provider body credential private-secret");
    return new Response("provider response must not be logged", { status: calls === 2 ? 429 : 200 });
  });
  await object.fetch(request("mailer_unreachable"));
  storage.alarmAt = null;
  await object.alarm();
  assert.equal(calls, 1);
  assert.equal(storage.alarmAt, now + 20_000);
  await object.fetch(request("sent"));
  assert.equal(storage.alarmAt, now + 20_000, "traffic must not postpone retry");
  const restarted = new ContactAlerts({ storage }, env);
  now += 20_000;
  storage.alarmAt = null;
  await restarted.alarm();
  assert.equal(storage.alarmAt, now + 40_000);
  now += 40_000;
  storage.alarmAt = null;
  await restarted.alarm();
  assert.equal(calls, 3);
  assert.equal(storage.alarmAt, null);
  assert.ok(logs.every((entry) => !/private-secret|credential|provider/.test(entry)));
  assert.equal(Object.keys((await storage.get<MonitorState>("state"))!.pending).length, 0);
});

test("missing or invalid webhook cannot leak secrets or make network calls", async (t) => {
  t.mock.method(console, "error", () => {});
  t.mock.method(globalThis, "fetch", async () => assert.fail("must not call a network"));
  for (const url of ["", "http://insecure.invalid", "https://user:password@example.invalid"]) {
    const { object, storage } = setup(url);
    await object.fetch(request("mailer_unconfigured"));
    storage.alarmAt = null;
    await object.alarm();
    assert.ok((await storage.get<MonitorState>("state"))?.pending.mailer_unconfigured);
    assert.notEqual(storage.alarmAt, null);
  }
});

test("fake mail outcomes reach alerts without names, addresses, text or provider errors", async (t) => {
  const logs: string[] = [];
  for (const level of ["info", "error", "warn"] as const) {
    t.mock.method(console, level, (entry: string) => logs.push(entry));
  }
  const { object, storage } = setup();
  const notifications: string[] = [];
  t.mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit) => {
    notifications.push(String(init.body));
    return new Response(null, { status: 204 });
  });
  const outcomes: string[] = [];
  const env: Env = {
    ...fakeEnv(new FakeBudgetStorage(), async () => { throw new Error("private provider response credential"); }),
    CONTACT_MONITOR: { fetch: async (_url, init) => {
      outcomes.push(String(init?.body));
      return object.fetch(new Request("https://monitor", init));
    } },
  };
  const tasks: Promise<unknown>[] = [];
  const response = await mailer.fetch(new Request("https://mailer", {
    method: "POST", body: JSON.stringify({
      subject: "Private Name", text: "sensitive message", html: "<p>sensitive message</p>", replyTo: "private@example.invalid",
    }),
  }), env, { waitUntil: (task) => tasks.push(task) });
  assert.equal(response.status, 502);
  await Promise.all(tasks);
  assert.deepEqual(outcomes, ['{"outcome":"delivery_failed"}']);
  storage.alarmAt = null;
  await object.alarm();
  assert.equal(notifications.length, 1);
  const all = JSON.stringify([logs, notifications, [...storage.data]]);
  for (const privateValue of ["Private Name", "sensitive message", "private@example.invalid", "private provider", "credential"]) {
    assert.ok(!all.includes(privateValue), `must not retain ${privateValue}`);
  }
});

test("monitor outages never change mail delivery or cause automatic resends", async (t) => {
  t.mock.method(console, "error", () => {});
  t.mock.method(console, "info", () => {});
  let sends = 0;
  const env: Env = {
    ...fakeEnv(new FakeBudgetStorage(), async () => { sends++; }),
    CONTACT_MONITOR: { fetch: async () => { throw new Error("private monitor error"); } },
  };
  const response = await mailer.fetch(new Request("https://mailer", {
    method: "POST", body: JSON.stringify({ subject: "Test", html: "test", text: "test" }),
  }), env);
  assert.equal(response.status, 200);
  assert.equal(sends, 1);
});

test("worldwide budget faults and rejections report once while private readiness probes stay silent", async (t) => {
  t.mock.method(console, "error", () => {});
  t.mock.method(console, "warn", () => {});
  const outcomes: unknown[] = [];
  const env = fakeEnv(new FakeBudgetStorage(), async () => assert.fail("must not send email"));
  env.CONTACT_MONITOR = { fetch: async (_url, init) => {
    outcomes.push(JSON.parse(String(init?.body)));
    return new Response(null, { status: 204 });
  } };
  const submit = () => mailer.fetch(new Request("https://mailer/send", {
    method: "POST", body: JSON.stringify({ subject: "Synthetic", html: "fake", text: "fake" }),
  }), env);
  env.RECIPIENT_BUDGET = {
    idFromName: (name) => name,
    get: () => ({ fetch: async () => Response.json({ allowed: false, retryAfter: 12 }) }),
  };
  const limited = await submit();
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get("retry-after"), "12");
  env.RECIPIENT_BUDGET.get = () => ({ fetch: async () => { throw new Error("private budget failure"); } });
  assert.equal((await submit()).status, 503);
  assert.equal((await mailer.fetch(new Request("https://mailer/_budget/ready"), env)).status, 503);
  Object.assign(env, { RECIPIENT_BUDGET_MODE: "invalid" });
  assert.equal((await submit()).status, 503);
  assert.deepEqual(outcomes, [
    { outcome: "rate_limited" }, { outcome: "limiter_unavailable" }, { outcome: "limiter_unavailable" },
  ]);
});
