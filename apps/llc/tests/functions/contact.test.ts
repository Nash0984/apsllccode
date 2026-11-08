import test from "node:test";
import assert from "node:assert";
import { onRequestPost } from "../../functions/api/contact.ts";
import { post, stubFetch } from "../helpers.ts";

const valid = { name: "Ana", email: "ana@example.gov", organization: "DHS", message: "Hello" };

test("POST /api/contact", async (t) => {
  await t.test("returns 400 for missing fields", async () => {
    const res = await onRequestPost({ request: post("/api/contact", { name: "Ana" }), env: {} });
    assert.strictEqual(res.status, 400);
    assert.strictEqual((await res.json()).success, false);
  });

  await t.test("returns 400 for invalid JSON", async () => {
    const res = await onRequestPost({ request: post("/api/contact", "{not json"), env: {} });
    assert.strictEqual(res.status, 400);
  });

  await t.test("returns 503 and does not claim success when Resend is not configured", async () => {
    const res = await onRequestPost({ request: post("/api/contact", valid), env: {} });
    assert.strictEqual(res.status, 503);
    assert.strictEqual((await res.json()).success, false);
  });

  await t.test("sends one escaped email to the receiver and returns success", async () => {
    const stub = stubFetch(() => new Response(JSON.stringify({ id: "em_1" }), { status: 200 }));
    try {
      const res = await onRequestPost({
        request: post("/api/contact", { ...valid, message: "<img src=x onerror=alert(1)>" }),
        env: { RESEND_API_KEY: "re_test", CONTACT_RECEIVER_EMAIL: "owner@example.com" },
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual((await res.json()).success, true);
      assert.strictEqual(stub.calls.length, 1);
      assert.strictEqual(stub.calls[0].url, "https://api.resend.com/emails");
      const sent = JSON.parse(String(stub.calls[0].init.body));
      assert.strictEqual(sent.to, "owner@example.com");
      assert.strictEqual(sent.reply_to, "ana@example.gov");
      assert.ok(sent.html.includes("&lt;img src=x onerror=alert(1)&gt;"));
      assert.ok(!sent.html.includes("<img"));
    } finally {
      stub.restore();
    }
  });

  await t.test("returns 502 when Resend rejects the email", async () => {
    const stub = stubFetch(() => new Response("bad", { status: 422 }));
    const originalError = console.error;
    console.error = () => {};
    try {
      const res = await onRequestPost({ request: post("/api/contact", valid), env: { RESEND_API_KEY: "re_test" } });
      assert.strictEqual(res.status, 502);
      assert.strictEqual((await res.json()).success, false);
    } finally {
      stub.restore();
      console.error = originalError;
    }
  });
});
