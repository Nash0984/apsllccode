import test from "node:test";
import assert from "node:assert";
import { onRequest } from "../../functions/api/ai/_middleware.ts";

const postRequest = (headers: Record<string, string> = {}) =>
  new Request("https://example.test/api/ai/route", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify({ userMessage: "private prompt text" }),
  });

const rateLimitEnv = (overrides: Record<string, unknown> = {}) => ({
  AI_RATE_LIMITER: { limit: async () => ({ success: true }) },
  AI_LIGHTWEIGHT_RATE_LIMITER: { limit: async () => ({ success: true }) },
  AI_EXPENSIVE_RATE_LIMITER: { limit: async () => ({ success: true }) },
  ...overrides,
});

test("AI rate-limit middleware", async (t) => {
  await t.test("allows a request within the edge limit", async () => {
    let receivedKey = "";
    let handlerCalled = false;
    let lightweightCalled = false;
    const response = await onRequest({
      request: postRequest({ "CF-Connecting-IP": "203.0.113.24" }),
      env: rateLimitEnv({
        AI_RATE_LIMITER: {
          limit: async ({ key }: { key: string }) => {
            receivedKey = key;
            return { success: true };
          },
        },
        AI_LIGHTWEIGHT_RATE_LIMITER: {
          limit: async ({ key }: { key: string }) => {
            lightweightCalled = true;
            assert.strictEqual(key, "203.0.113.24");
            return { success: true };
          },
        },
      }),
      next: async () => {
        handlerCalled = true;
        return new Response("allowed");
      },
    });

    assert.strictEqual(response.status, 200);
    assert.strictEqual(receivedKey, "203.0.113.24");
    assert.strictEqual(lightweightCalled, true);
    assert.strictEqual(handlerCalled, true);
  });

  await t.test("returns a safe 429 and retry hint when throttled", async () => {
    let handlerCalled = false;
    const response = await onRequest({
      request: postRequest({ "CF-Connecting-IP": "203.0.113.25" }),
      env: rateLimitEnv({ AI_RATE_LIMITER: { limit: async () => ({ success: false }) } }),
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
      env: rateLimitEnv({
        AI_RATE_LIMITER: {
          limit: async ({ key }: { key: string }) => {
            receivedKey = key;
            return { success: true };
          },
        },
      }),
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
      env: rateLimitEnv({
        AI_RATE_LIMITER: {
          limit: async () => {
            limiterCalled = true;
            return { success: true };
          },
        },
      }),
      next: async () => new Response(null, { status: 204 }),
    });

    assert.strictEqual(response.status, 204);
    assert.strictEqual(limiterCalled, false);
  });

  await t.test("uses the expensive budget for document evaluation", async () => {
    let expensiveCalled = false;
    let lightweightCalled = false;
    const response = await onRequest({
      request: new Request("https://example.test/api/ai/evaluate", {
        method: "POST",
        headers: { "content-type": "application/json", "CF-Connecting-IP": "203.0.113.27" },
        body: JSON.stringify({ fileData: "private document content" }),
      }),
      env: rateLimitEnv({
        AI_LIGHTWEIGHT_RATE_LIMITER: {
          limit: async () => {
            lightweightCalled = true;
            return { success: true };
          },
        },
        AI_EXPENSIVE_RATE_LIMITER: {
          limit: async ({ key }: { key: string }) => {
            expensiveCalled = true;
            assert.strictEqual(key, "203.0.113.27");
            return { success: false };
          },
        },
      }),
      next: async () => new Response("should not be reached"),
    });
    const body = await response.text();

    assert.strictEqual(response.status, 429);
    assert.strictEqual(response.headers.get("Retry-After"), "60");
    assert.strictEqual(response.headers.get("Cache-Control"), "no-store");
    assert.deepStrictEqual(JSON.parse(body), {
      error: "Too many requests. Please try again shortly.",
    });
    assert.ok(!body.includes("private document content"));
    assert.strictEqual(expensiveCalled, true);
    assert.strictEqual(lightweightCalled, false);
  });

  await t.test("keeps the shared client budget across route switches", async () => {
    const requestsSeen = new Map<string, number>();
    let handlerCalls = 0;
    const sharedLimiter = {
      limit: async ({ key }: { key: string }) => {
        requestsSeen.set(key, (requestsSeen.get(key) ?? 0) + 1);
        return { success: requestsSeen.get(key)! <= 2 };
      },
    };
    const env = rateLimitEnv({ AI_RATE_LIMITER: sharedLimiter });
    const call = (path: string) =>
      onRequest({
        request: new Request(`https://example.test${path}`, {
          method: "POST",
          headers: { "CF-Connecting-IP": "203.0.113.28" },
          body: JSON.stringify({}),
        }),
        env,
        next: async () => {
          handlerCalls += 1;
          return new Response("allowed");
        },
      });

    assert.strictEqual((await call("/api/ai/route")).status, 200);
    assert.strictEqual((await call("/api/ai/evaluate")).status, 200);
    const blocked = await call("/api/ai/route");

    assert.strictEqual(blocked.status, 429);
    assert.strictEqual(handlerCalls, 2);
    assert.strictEqual(requestsSeen.get("203.0.113.28"), 3);
  });

  await t.test("fails closed when a route-specific budget is missing", async () => {
    let handlerCalled = false;
    const response = await onRequest({
      request: new Request("https://example.test/api/ai/evaluate", { method: "POST" }),
      env: { AI_RATE_LIMITER: { limit: async () => ({ success: true }) } },
      next: async () => {
        handlerCalled = true;
        return new Response("should not be reached");
      },
    });

    assert.strictEqual(response.status, 503);
    assert.strictEqual(await response.text(), JSON.stringify({ error: "AI service temporarily unavailable" }));
    assert.strictEqual(handlerCalled, false);
  });
});
