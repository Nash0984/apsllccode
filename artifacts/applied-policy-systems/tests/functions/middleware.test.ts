import test from "node:test";
import assert from "node:assert";
import { onRequest, onRequestOptions } from "../../functions/_middleware.ts";
import { SECURITY_HEADERS } from "../../src/config/securityHeaders.ts";

const HTTP_OK = 200;
const HTTP_FORBIDDEN = 403;

const next = async () => new Response("ok", { status: 200 });

test("functions middleware CORS", async (t) => {
  await t.test("echoes an allowed origin", async () => {
    const request = new Request("http://localhost/api/health", { headers: { Origin: "https://appliedpolicysystems.com" } });
    const res = await onRequest({ request, next });
    assert.strictEqual(res.headers.get("Access-Control-Allow-Origin"), "https://appliedpolicysystems.com");
    assert.strictEqual(res.headers.get("Vary"), "Origin");
  });

  await t.test("omits CORS headers for other origins", async () => {
    const request = new Request("http://localhost/api/health", { headers: { Origin: "https://evil.example" } });
    const res = await onRequest({ request, next });
    assert.strictEqual(res.headers.get("Access-Control-Allow-Origin"), null);
    assert.strictEqual(res.status, 200);
  });

  await t.test("answers preflight with 204", async () => {
    const request = new Request("http://localhost/api/contact", {
      method: "OPTIONS",
      headers: { Origin: "https://applied-policy-systems.pages.dev" },
    });
    const res = await onRequestOptions({ request });
    assert.strictEqual(res.status, 204);
    assert.strictEqual(res.headers.get("Access-Control-Allow-Origin"), "https://applied-policy-systems.pages.dev");
  });

  await t.test("adds the security headers to every response", async () => {
    const res = await onRequest({ request: new Request("http://localhost/"), next });
    Object.entries(SECURITY_HEADERS).forEach(([name, value]) => assert.strictEqual(res.headers.get(name), value));
  });
});

test("functions middleware origin check", async (t) => {
  const postFrom = (origin?: string) =>
    new Request("https://appliedpolicysystems.com/api/contact", {
      method: "POST",
      headers: origin ? { Origin: origin, "content-type": "text/plain" } : { "content-type": "text/plain" },
      body: "{}",
    });

  await t.test("refuses a POST from another site with 403", async () => {
    const res = await onRequest({ request: postFrom("https://evil.example"), next: async () => assert.fail("must not run") });
    assert.strictEqual(res.status, HTTP_FORBIDDEN);
    assert.strictEqual(res.headers.get("X-Content-Type-Options"), "nosniff");
  });

  await t.test("passes a same-origin POST, an allowed origin and a POST with no Origin", async () => {
    const origins = ["https://appliedpolicysystems.com", "https://apsllccode.pages.dev", undefined];
    const statuses = await Promise.all(origins.map(async (origin) => (await onRequest({ request: postFrom(origin), next })).status));
    assert.deepStrictEqual(statuses, [HTTP_OK, HTTP_OK, HTTP_OK]);
  });

  await t.test("passes a GET from another site", async () => {
    const request = new Request("http://localhost/api/health", { headers: { Origin: "https://evil.example" } });
    assert.strictEqual((await onRequest({ request, next })).status, HTTP_OK);
  });
});

// Dec 25, 2026: a deliberate break in the code under test went unnoticed until this check was added.
test("a POST from a look-alike origin that only starts with the site's address is refused", async () => {
  const request = new Request("https://appliedpolicysystems.com/api/contact", {
    method: "POST",
    headers: { Origin: "https://appliedpolicysystems.com.evil.example", "content-type": "text/plain" },
    body: "x",
  });
  const res = await onRequest({ request, next: async () => new Response("ran") });
  assert.strictEqual(res.status, HTTP_FORBIDDEN);
});
