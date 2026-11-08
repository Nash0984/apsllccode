import test from "node:test";
import assert from "node:assert";
import { onRequest, onRequestOptions } from "../../functions/_middleware.ts";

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
});
