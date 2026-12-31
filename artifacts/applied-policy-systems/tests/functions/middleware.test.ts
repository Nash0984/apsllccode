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
    assert.strictEqual(res.headers.get("Access-Control-Allow-Methods"), "GET, HEAD, POST, OPTIONS");
  });

  await t.test("adds the security headers to every response", async () => {
    const res = await onRequest({ request: new Request("http://localhost/"), next });
    Object.entries(SECURITY_HEADERS).forEach(([name, value]) => assert.strictEqual(res.headers.get(name), value));
  });

  await t.test("strips upstream wildcard CORS on HTML, 404, and API responses", async () => {
    const wildcardNext = (status: number, contentType: string) => async () => new Response("body", {
      status,
      headers: {
        "Content-Type": contentType,
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Credentials": "true",
      },
    });
    for (const [url, status, contentType] of [
      ["https://appliedpolicysystems.com/", 200, "text/html; charset=utf-8"],
      ["https://appliedpolicysystems.com/missing", 404, "text/html; charset=utf-8"],
      ["https://appliedpolicysystems.com/api/contact", 200, "application/json"],
    ] as const) {
      const noOrigin = await onRequest({ request: new Request(url), next: wildcardNext(status, contentType) });
      assert.strictEqual(noOrigin.headers.get("Access-Control-Allow-Origin"), null, url);
      assert.strictEqual(noOrigin.headers.get("Access-Control-Allow-Credentials"), null, url);

      const evil = await onRequest({
        request: new Request(url, { headers: { Origin: "https://evil.example" } }),
        next: wildcardNext(status, contentType),
      });
      assert.strictEqual(evil.headers.get("Access-Control-Allow-Origin"), null, `${url} evil`);

      const allowed = await onRequest({
        request: new Request(url, { headers: { Origin: "https://appliedpolicysystems.com" } }),
        next: wildcardNext(status, contentType),
      });
      assert.strictEqual(allowed.headers.get("Access-Control-Allow-Origin"), "https://appliedpolicysystems.com", `${url} allowed`);
      assert.strictEqual(allowed.headers.get("Access-Control-Allow-Credentials"), "true", `${url} creds`);
    }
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

test("Markdown content negotiation on public pages and 404s", async (t) => {
  const { prefersMarkdown } = await import("../../server/contentNegotiation.ts");

  await t.test("parses Accept header quality values", () => {
    assert.strictEqual(prefersMarkdown(null), false);
    assert.strictEqual(prefersMarkdown("text/html,application/xhtml+xml,*/*;q=0.8"), false);
    assert.strictEqual(prefersMarkdown("*/*"), false);
    assert.strictEqual(prefersMarkdown("text/markdown"), true);
    assert.strictEqual(prefersMarkdown("text/markdown, text/html;q=0.9"), true);
    assert.strictEqual(prefersMarkdown("text/markdown, text/html"), true);
    assert.strictEqual(prefersMarkdown("text/html, text/markdown;q=0.5"), false);
    assert.strictEqual(prefersMarkdown("text/markdown;q=0, text/html;q=0.8"), false);
    assert.strictEqual(prefersMarkdown("text/markdown;q=0"), false);
    assert.strictEqual(prefersMarkdown("text/markdown;q=invalid"), false);
    assert.strictEqual(prefersMarkdown("text/markdown;q=1.5"), false);
    assert.strictEqual(prefersMarkdown("application/json, text/markdown;q=0.7"), true);
  });

  await t.test("serves static Markdown asset when env.ASSETS provides it", async () => {
    const requested: string[] = [];
    const env = {
      ASSETS: {
        async fetch(input: RequestInfo | URL) {
          requested.push(input instanceof URL ? input.pathname : String(input));
          return new Response("# Services\n\nConsulting details.\n", {
            status: 200,
            headers: { "Content-Type": "text/markdown; charset=utf-8" },
          });
        },
      },
    };
    const request = new Request("https://appliedpolicysystems.com/services/", {
      headers: { Accept: "text/markdown" },
    });
    const res = await onRequest({ request, env, next: async () => assert.fail("next must not run") });
    assert.strictEqual(res.status, HTTP_OK);
    assert.strictEqual(res.headers.get("Content-Type"), "text/markdown; charset=utf-8");
    assert.strictEqual(res.headers.get("Vary"), "Origin, Accept");
    assert.strictEqual(res.headers.get("X-Content-Type-Options"), "nosniff");
    assert.deepStrictEqual(requested, ["/md/services.md"]);
    assert.match(await res.text(), /^# Services/);
  });

  await t.test("falls back to metadata Markdown when env.ASSETS is absent and leaves HEAD body empty", async () => {
    const getReq = new Request("https://appliedpolicysystems.com/", {
      headers: { Accept: "text/markdown, text/html;q=0.9" },
    });
    const getRes = await onRequest({ request: getReq, next: async () => assert.fail("next must not run") });
    assert.strictEqual(getRes.status, HTTP_OK);
    assert.strictEqual(getRes.headers.get("Content-Type"), "text/markdown; charset=utf-8");
    assert.strictEqual(getRes.headers.get("Vary"), "Origin, Accept");
    assert.match(await getRes.text(), /Applied Policy Systems/);

    const headReq = new Request("https://appliedpolicysystems.com/", {
      method: "HEAD",
      headers: { Accept: "text/markdown" },
    });
    const headRes = await onRequest({ request: headReq, next: async () => assert.fail("next must not run") });
    assert.strictEqual(headRes.status, HTTP_OK);
    assert.strictEqual(await headRes.text(), "");
    assert.strictEqual(headRes.headers.get("Vary"), "Origin, Accept");
  });

  await t.test("keeps HTML with Vary: Origin, Accept when Accept prefers HTML", async () => {
    const request = new Request("https://appliedpolicysystems.com/services", {
      headers: { Accept: "text/html, text/markdown;q=0.5" },
    });
    const res = await onRequest({
      request,
      next: async () => new Response("<html><body>ok</body></html>", { headers: { "Content-Type": "text/html; charset=utf-8" } }),
    });
    assert.strictEqual(res.status, HTTP_OK);
    assert.strictEqual(res.headers.get("Content-Type"), "text/html; charset=utf-8");
    assert.strictEqual(res.headers.get("Vary"), "Origin, Accept");
  });

  await t.test("returns Markdown 404 body with Vary: Origin, Accept for unknown paths", async () => {
    const request = new Request("https://appliedpolicysystems.com/missing-page", {
      headers: { Accept: "text/markdown" },
    });
    const res = await onRequest({
      request,
      next: async () => new Response("<html>404</html>", { status: 404, headers: { "Content-Type": "text/html" } }),
    });
    assert.strictEqual(res.status, 404);
    assert.strictEqual(res.headers.get("Content-Type"), "text/markdown; charset=utf-8");
    assert.strictEqual(res.headers.get("Vary"), "Origin, Accept");
    const body = await res.text();
    assert.match(body, /# Page not found/);
    assert.match(body, /llms\.txt/);
    assert.match(body, /sitemap\.xml/);
    assert.doesNotMatch(body, /missing-page/);
  });

  await t.test("keeps API routes unchanged with Vary: Origin", async () => {
    const request = new Request("https://appliedpolicysystems.com/api/health", {
      headers: { Accept: "text/markdown", Origin: "https://appliedpolicysystems.com" },
    });
    const res = await onRequest({
      request,
      next: async () => new Response('{"ok":true}', { headers: { "Content-Type": "application/json" } }),
    });
    assert.strictEqual(res.headers.get("Content-Type"), "application/json");
    assert.strictEqual(res.headers.get("Vary"), "Origin");
  });
});

