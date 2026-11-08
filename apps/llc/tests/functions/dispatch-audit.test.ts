import test from "node:test";
import assert from "node:assert";
import { onRequestPost } from "../../functions/api/dispatch-audit.ts";
import { post, stubFetch } from "../helpers.ts";

test("POST /api/dispatch-audit", async (t) => {
  await t.test("returns 400 for an invalid email", async () => {
    const res = await onRequestPost({
      request: post("/api/dispatch-audit", { email: "nope", auditData: { caseId: "C1" } }),
      env: { RESEND_API_KEY: "re_test" },
    });
    assert.strictEqual(res.status, 400);
  });

  await t.test("returns 413 when the audit log exceeds 256 KB", async () => {
    const res = await onRequestPost({
      request: post("/api/dispatch-audit", {
        email: "a@example.com",
        auditData: { caseId: "C1", blob: "x".repeat(300 * 1024) },
      }),
      env: { RESEND_API_KEY: "re_test" },
    });
    assert.strictEqual(res.status, 413);
  });

  await t.test("attaches the log as base64 JSON and escapes the case title", async () => {
    const stub = stubFetch(() => new Response(JSON.stringify({ id: "em_2" }), { status: 200 }));
    try {
      const auditData = { caseId: "C-1/../x", caseTitle: "<b>t</b>", events: [{ a: "é" }] };
      const res = await onRequestPost({
        request: post("/api/dispatch-audit", { email: "a@example.com", auditData }),
        env: { RESEND_API_KEY: "re_test" },
      });
      assert.strictEqual(res.status, 200);
      const sent = JSON.parse(String(stub.calls[0].init.body));
      assert.strictEqual(sent.to, "a@example.com");
      assert.ok(sent.html.includes("&lt;b&gt;t&lt;/b&gt;"));
      const file = sent.attachments[0];
      assert.match(file.filename, /^APS_AUDIT_LOG_C-1x_\d+\.json$/);
      const decoded = new TextDecoder().decode(Uint8Array.from(atob(file.content), (c) => c.charCodeAt(0)));
      assert.deepStrictEqual(JSON.parse(decoded), auditData);
    } finally {
      stub.restore();
    }
  });
});
