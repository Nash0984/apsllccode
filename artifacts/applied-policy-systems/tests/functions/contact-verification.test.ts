import test from "node:test";
import assert from "node:assert/strict";
import { createContactHandler, onRequestGet, onRequestPost } from "../../functions/api/contact.ts";
import { createContactVerifier } from "../../server/contactVerification.ts";
import { onRequest } from "../../functions/_middleware.ts";
import { post } from "../helpers.ts";

const configured = {
  TURNSTILE_SITE_KEY: "fake-site-key",
  TURNSTILE_SECRET_KEY: "fake-secret-only-for-offline-tests",
  TURNSTILE_HOSTNAMES: "example.com, www.example.com",
};
const valid = { name: "Synthetic", email: "test@example.org", organization: "Test", message: "Fake email only" };
const accepted = { success: true, hostname: "example.com", action: "contact" };
const fakeFetch = (response: () => Response | Promise<Response>) =>
  (async () => response()) as typeof fetch;

test("default production handlers fail closed without config and cannot be bypassed by client flags", async () => {
  let sends = 0;
  const env = { MAILER: { fetch: async () => { sends++; return Response.json({ ok: true }); } } };
  const req = post("/api/contact", { ...valid, mode: "development", skipVerification: true });
  req.headers.set("x-development", "true");
  const response = await onRequestPost({ request: req, env });
  assert.equal(response.status, 503);
  assert.equal((await response.json()).success, false);
  assert.equal(sends, 0);
});

test("public config exposes only the site key, never the secret; missing config is unavailable", async () => {
  const request = new Request("https://example.com/api/contact");
  const response = onRequestGet({ request, env: configured });
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), { mode: "turnstile", siteKey: configured.TURNSTILE_SITE_KEY });
  assert.equal(onRequestGet({ request, env: {} }).status, 503);
});

test("missing, blank, oversized or non-string tokens do not call the provider", async () => {
  let calls = 0;
  const verify = createContactVerifier(fakeFetch(() => { calls++; return Response.json(accepted); }));
  for (const token of [undefined, "", "  ", "x".repeat(2049), null, {}, 42]) {
    const result = await verify(configured, token);
    assert.equal(result.ok, false);
    if (result.ok === false) assert.equal(result.status, 400);
  }
  assert.equal(calls, 0);
});

test("verification uses a fixed endpoint, bounded timeout and no contact fields or client IP", async () => {
  const verify = createContactVerifier((async (url, init) => {
    assert.equal(url, "https://challenges.cloudflare.com/turnstile/v0/siteverify");
    assert.equal(init?.method, "POST");
    assert.ok(init?.signal);
    assert.deepEqual(JSON.parse(String(init?.body)), { secret: configured.TURNSTILE_SECRET_KEY, response: "fake-token" });
    return Response.json(accepted);
  }) as typeof fetch);
  assert.deepEqual(await verify(configured, "fake-token"), { ok: true });
});

test("invalid, expired, replayed and wrong-context tokens never reach MAILER", async () => {
  const cases = [
    { success: false, "error-codes": ["invalid-input-response"] },
    { success: false, "error-codes": ["timeout-or-duplicate"] },
    { ...accepted, hostname: "other.example.com" },
    { ...accepted, action: "login" },
    { success: true },
  ];
  for (const body of cases) {
    let sends = 0;
    const verify = createContactVerifier(fakeFetch(() => Response.json(body)));
    const handle = createContactHandler(Date.now, verify);
    const req = post("/api/contact", { ...valid, turnstileToken: "fake-token" });
    // No Origin is not permission to skip verification.
    const response = await onRequest({ request: req, next: () => handle({
      request: req, env: { ...configured, MAILER: { fetch: async () => { sends++; return Response.json({ ok: true }); } } },
    }) });
    assert.equal(response.status, 400);
    assert.match((await response.json()).message, /email graham@/);
    assert.equal(sends, 0);
  }
});

test("provider failures, invalid config and malformed responses return safe 503 without retries or email", async () => {
  const providers = [
    () => { throw new Error("private timeout details"); },
    () => new Response("private provider body", { status: 502 }),
    () => new Response("{invalid json"),
    () => Response.json(null),
    () => Response.json({ success: "true" }),
    () => Response.json({ success: false, "error-codes": ["invalid-input-secret"] }),
    () => Response.json({ success: false, "error-codes": ["internal-error"] }),
  ];
  for (const provider of providers) {
    let calls = 0;
    let sends = 0;
    const verify = createContactVerifier(fakeFetch(() => { calls++; return provider(); }));
    const response = await createContactHandler(Date.now, verify)({
      request: post("/api/contact", { ...valid, turnstileToken: "fake-token" }),
      env: { ...configured, MAILER: { fetch: async () => { sends++; return Response.json({ ok: true }); } } },
    });
    assert.equal(response.status, 503);
    assert.match((await response.json()).message, /unavailable.*email graham@/);
    assert.equal(calls, 1);
    assert.equal(sends, 0);
  }
});

test("rejected bots across fresh Pages callers leave all 20 fake recipient allowances for verified visitors", async () => {
  let remaining = 20;
  let sends = 0;
  const env = { ...configured, MAILER: { fetch: async () => {
    assert.ok(remaining > 0);
    remaining--;
    sends++;
    return Response.json({ ok: true });
  } } };
  const seen = new Set<string>();
  const verify = createContactVerifier((async (_url, init) => {
    const token = JSON.parse(String(init?.body)).response as string;
    if (!token.startsWith("human-") || seen.has(token)) {
      return Response.json({ success: false, "error-codes": ["timeout-or-duplicate"] });
    }
    seen.add(token);
    return Response.json(accepted);
  }) as typeof fetch);
  const submit = (token: string) => createContactHandler(Date.now, verify)({
    request: post("/api/contact", { ...valid, turnstileToken: token }), env,
  });
  const bots = await Promise.all(Array.from({ length: 50 }, () => submit("bot")));
  assert.ok(bots.every((response) => response.status === 400));
  assert.equal(remaining, 20);
  assert.equal((await submit("human-0")).status, 200);
  assert.equal((await submit("human-0")).status, 400);
  for (let i = 1; i < 20; i++) assert.equal((await submit(`human-${i}`)).status, 200);
  assert.equal(sends, 20);
  assert.equal(remaining, 0);
});
