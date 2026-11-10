import test from "node:test";
import assert from "node:assert";
import { onRequest } from "../../functions/api/health.ts";

test("GET /api/health", async (t) => {
  await t.test("returns status ok without runtime by default", async () => {
    const res = await onRequest({ request: new Request("http://localhost/api/health") });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.headers.get("content-type"), "application/json");
    const body = await res.json();
    assert.strictEqual(body.status, "ok");
    assert.strictEqual(body.platform, "Cloudflare Pages");
    assert.ok(!Number.isNaN(Date.parse(body.timestamp)));
    assert.strictEqual(body.runtime, undefined);
  });

  await t.test("adds runtime when verbose=true", async () => {
    const res = await onRequest({ request: new Request("http://localhost/api/health?verbose=true") });
    assert.strictEqual((await res.json()).runtime, "Cloudflare Workers");
  });

  await t.test("ignores verbose values other than true", async () => {
    for (const v of ["false", "1", ""]) {
      const res = await onRequest({ request: new Request(`http://localhost/api/health?verbose=${v}`) });
      assert.strictEqual((await res.json()).runtime, undefined, `verbose=${v}`);
    }
  });
});
