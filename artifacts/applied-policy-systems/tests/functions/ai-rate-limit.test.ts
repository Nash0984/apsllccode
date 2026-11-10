import test from "node:test";
import assert from "node:assert";
import { onRequest } from "../../functions/api/ai/_middleware.ts";

const postRequest = (headers: Record<string, string> = {}) =>
  new Request("https://example.test/api/ai/route", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify({ userMessage: "private prompt text" }),
  });

test("AI rate-limit middleware", async (t) => {
  await t.test("allows a request within the edge limit", async () => {
    let receivedKey = "";
    let handlerCalled = false;
    const response = await onRequest({
      request: postRequest({ "CF-Connecting-IP": "203.0.113.24" }),
      env: {
        AI_RATE_LIMITER: {
          limit: async ({ key }) => {
            receivedKey = key;
            return { success: true };
          },
        },
      },
      next: async () => {
        handlerCalled = true;
        return new Response("allowed");
      },
    });

    assert.strictEqual(response.status, 200);
    assert.strictEqual(receivedKey, "203.0.113.24");
    assert.strictEqual(handlerCalled, true);
  });

  await t.test("returns a safe 429 and retry hint when throttled", async () => {
    let handlerCalled = false;
    const response = await onRequest({
      request: postRequest({ "CF-Connecting-IP": "203.0.113.25" }),
      env: { AI_RATE_LIMITER: { limit: async () => ({ success: false }) } },
      next: async () => {
        handlerCalled = true;
        return new Response("should not be reached");
      },
    });
    const body = await response.text();

    assert.strictEqual(response.status, 429);
    assert.strictEqual(response.headers.get("Retry-After"), "60");
    assert.strictEqual(response.headers.get("Cache-Control"), "no-store");
    assert.deepStrictEqual(JSON.parse(body), {
      error: "Too many requests. Please try again shortly.",
    });
    assert.ok(!body.includes("private prompt text"));
    assert.strictEqual(handlerCalled, false);
  });

  await t.test("uses Cloudflare's client address, not a forwarded client value", async () => {
    let receivedKey = "";
    await onRequest({
      request: postRequest({
        "CF-Connecting-IP": "203.0.113.26",
        "X-Forwarded-For": "198.51.100.99",
      }),
      env: {
        AI_RATE_LIMITER: {
          limit: async ({ key }) => {
            receivedKey = key;
            return { success: true };
          },
        },
      },
      next: async () => new Response("allowed"),
    });

    assert.strictEqual(receivedKey, "203.0.113.26");
  });

  await t.test("fails closed if the edge binding is unavailable", async () => {
    let handlerCalled = false;
    const response = await onRequest({
      request: postRequest(),
      env: {},
      next: async () => {
        handlerCalled = true;
        return new Response("should not be reached");
      },
    });

    assert.strictEqual(response.status, 503);
    assert.strictEqual(await response.text(), JSON.stringify({ error: "AI service temporarily unavailable" }));
    assert.strictEqual(handlerCalled, false);
  });

  await t.test("does not consume a limit for non-POST requests", async () => {
    let limiterCalled = false;
    const response = await onRequest({
      request: new Request("https://example.test/api/ai/route", { method: "OPTIONS" }),
      env: {
        AI_RATE_LIMITER: {
          limit: async () => {
            limiterCalled = true;
            return { success: true };
          },
        },
      },
      next: async () => new Response(null, { status: 204 }),
    });

    assert.strictEqual(response.status, 204);
    assert.strictEqual(limiterCalled, false);
  });
});
