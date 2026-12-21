import test from "node:test";
import assert from "node:assert";
import { checkLimit, type Env } from "../src/limits.ts";

const binding = (success: boolean, seen: string[] = []) => ({
  limit: async ({ key }: { key: string }) => {
    seen.push(key);
    return { success };
  },
});

const env = (overrides: Partial<Env> = {}): Env => ({
  AI_RATE_LIMITER: binding(true),
  AI_LIGHTWEIGHT_RATE_LIMITER: binding(true),
  AI_EXPENSIVE_RATE_LIMITER: binding(true),
  ...overrides,
});

test("passes the visitor key to the named limit and returns its answer", async () => {
  const seen: string[] = [];
  const result = await checkLimit(env({ AI_EXPENSIVE_RATE_LIMITER: binding(false, seen) }), "AI_EXPENSIVE_RATE_LIMITER", { key: "203.0.113.9" });
  assert.deepStrictEqual(result, { success: false });
  assert.deepStrictEqual(seen, ["203.0.113.9"]);
});

test("returns only the success flag", async () => {
  const leaky = { limit: async () => ({ success: true, internal: "x" }) };
  const result = await checkLimit(env({ AI_RATE_LIMITER: leaky }), "AI_RATE_LIMITER", { key: "k" });
  assert.deepStrictEqual(result, { success: true });
});

test("rejects a missing, empty or oversized key so the site fails closed", async () => {
  for (const options of [undefined, null, {}, { key: "" }, { key: 7 }, { key: "x".repeat(65) }]) {
    await assert.rejects(checkLimit(env(), "AI_RATE_LIMITER", options), TypeError);
  }
});

test("throws when a limit binding is missing", async () => {
  const broken = { ...env(), AI_LIGHTWEIGHT_RATE_LIMITER: undefined } as unknown as Env;
  await assert.rejects(checkLimit(broken, "AI_LIGHTWEIGHT_RATE_LIMITER", { key: "k" }), /binding is missing/);
});
