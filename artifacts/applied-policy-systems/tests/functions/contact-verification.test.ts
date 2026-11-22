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
const fakeTokenHash = "d".repeat(64);
const fakeFetch = (response: () => Response | Promise<Response>) =>
  (async () => response()) as typeof fetch;

function fakeMailer(send: () => Response | Promise<Response> = () => Response.json({ ok: true })) {
  const claimed = new Set<string>();
  const claimBodies: unknown[] = [];
  let transaction = Promise.resolve();
  let sends = 0;
  return {
    claimBodies,
    get sends() { return sends; },
    binding: {
      fetch(url: string, init?: RequestInit): Promise<Response> {
        if (new URL(url).pathname === "/_contact/challenge/claim") {
          const body = JSON.parse(String(init?.body)) as { tokenHash: string };
          claimBodies.push(body);
          const result = transaction.then(() => {
            if (claimed.has(body.tokenHash)) return new Response(null, { status: 409 });
            claimed.add(body.tokenHash);
            return new Response(null, { status: 204 });
          });
          transaction = result.then(() => {});
          return result;
        }
        sends++;
        return Promise.resolve(send());
      },
    },
  };
}

test("default production handlers fail closed without config and cannot be bypassed by client flags", async () => {
  let sends = 0;
  const env = { MAILER: { fetch: async () => { sends++; return Response.json({ ok: true }); } } };
  const req = post("/api/contact", { ...valid, mode: "development", skipVerification: true });
  req.headers.set("x-development", "true");
  const response = await onRequestPost({ request: req, env });
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), {
    success: false,
    delivery: "not_sent",
    message: "Bot verification is unavailable. Please email contact@appliedpolicysystems.com directly.",
  });
  assert.equal(sends, 0);
});

test("public config exposes only the site key, never the secret; missing config is unavailable", async () => {
  const request = new Request("https://example.com/api/contact");
  const response = onRequestGet({ request, env: configured });
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), { mode: "turnstile", siteKey: configured.TURNSTILE_SITE_KEY });
  assert.equal(onRequestGet({ request, env: {} }).status, 503);
  for (const env of [
    { ...configured, TURNSTILE_SITE_KEY: "  " },
    { ...configured, TURNSTILE_SECRET_KEY: "  " },
    { ...configured, TURNSTILE_HOSTNAMES: ", , " },
  ]) {
    assert.equal(onRequestGet({ request, env }).status, 503);
    const verify = createContactVerifier(fakeFetch(() => assert.fail("Invalid configuration must not call Siteverify")));
    assert.deepEqual(await verify(env, "test"), {
      ok: false, status: 503,
      message: "Bot verification is unavailable. Please email contact@appliedpolicysystems.com directly.",
    });
  }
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
  const result = await verify(configured, "fake-token");
  assert.deepEqual(result, { ok: true, tokenHash: "e1466187c844c921b622aff2197444cfdc2c87489f7a6e71cef47b31a1602ced" });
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
      request: req, env: { ...configured, MAILER: { fetch: async (url) => {
        if (new URL(url).pathname === "/_contact/challenge/claim") return new Response(null, { status: 204 });
        sends++;
        return Response.json({ ok: true });
      } } },
    }) });
    assert.equal(response.status, 400);
    assert.match((await response.json()).message, /email contact@appliedpolicysystems\.com/);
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
      env: { ...configured, MAILER: { fetch: async (url) => {
        if (new URL(url).pathname === "/_contact/challenge/claim") return new Response(null, { status: 204 });
        sends++;
        return Response.json({ ok: true });
      } } },
    });
    assert.equal(response.status, 503);
    const body = await response.json();
    assert.equal(body.delivery, "not_sent");
    assert.match(body.message, /unavailable.*email contact@appliedpolicysystems\.com/);
    assert.equal(calls, 1);
    assert.equal(sends, 0);
  }
});

test("rejected bots across fresh Pages callers leave all 20 fake recipient allowances for verified visitors", async () => {
  let remaining = 20;
  let sends = 0;
  const env = { ...configured, MAILER: { fetch: async (url: string) => {
    if (new URL(url).pathname === "/_contact/challenge/claim") return new Response(null, { status: 204 });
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

test("simultaneous verified reuse across Pages handlers admits at most one mail dispatch", async () => {
  const m = fakeMailer();
  const verify = async () => ({ ok: true as const, tokenHash: fakeTokenHash });
  const pagesIsolateA = createContactHandler(Date.now, verify);
  const pagesIsolateB = createContactHandler(Date.now, verify);
  const submit = (handler: typeof pagesIsolateA) => handler({
    request: post("/api/contact", { ...valid, turnstileToken: "same-fake-token" }),
    env: { ...configured, MAILER: m.binding },
  });

  const responses = await Promise.all([submit(pagesIsolateA), submit(pagesIsolateB)]);
  assert.equal(m.sends, 1);
  assert.deepEqual(responses.map((response) => response.status).sort(), [200, 400]);
  assert.equal(m.claimBodies.length, 2);
  assert.ok(m.claimBodies.every((body) => JSON.stringify(body) === JSON.stringify({ tokenHash: fakeTokenHash })));
  assert.ok(!JSON.stringify(m.claimBodies).includes("same-fake-token"));
});

test("challenge claim outages fail closed before mail dispatch", async () => {
  let sends = 0;
  const response = await createContactHandler(Date.now, async () => ({ ok: true, tokenHash: fakeTokenHash }))({
    request: post("/api/contact", { ...valid, turnstileToken: "fake-token" }),
    env: {
      ...configured,
      MAILER: { fetch: async (url) => {
        if (new URL(url).pathname === "/_contact/challenge/claim") return new Response(null, { status: 503 });
        sends++;
        return Response.json({ ok: true });
      } },
    },
  });
  assert.equal(response.status, 503);
  assert.equal((await response.json()).delivery, "not_sent");
  assert.equal(sends, 0);
});
