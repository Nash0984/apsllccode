import assert from "node:assert/strict";
import test from "node:test";
import { onRequest as siteMiddleware } from "../../functions/_middleware.ts";
import { onRequest as aiMiddleware } from "../../functions/api/ai/_middleware.ts";
import { onRequestPost as contact } from "../../functions/api/contact.ts";
import { post } from "../helpers.ts";

// Compose the same middleware boundaries as Pages. This is not a substitute
// for verifying that production actually has its Cloudflare bindings attached.
test("Pages request boundary refuses cross-origin contact submissions before email delivery", async () => {
  const request = new Request("https://example.test/api/contact", {
    method: "POST",
    headers: { Origin: "https://untrusted.example", "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Example", email: "example@example.test", organization: "Example", message: "Synthetic test" }),
  });
  let sent = false;
  const response = await siteMiddleware({
    request,
    next: () => contact({
      request,
      env: { MAILER: { fetch: async () => { sent = true; return Response.json({ ok: true }); } } },
    }),
  });
  assert.equal(response.status, 403);
  assert.equal(sent, false);
  assert.ok(response.headers.has("content-security-policy"));
});

test("Pages request boundary fails closed for AI without edge bindings and preserves security headers", async () => {
  const request = post("/api/ai/route", { userMessage: "Synthetic test" });
  let modelCalled = false;
  const response = await siteMiddleware({
    request,
    next: () => aiMiddleware({
      request,
      env: {},
      next: async () => { modelCalled = true; return Response.json({ result: "not reached" }); },
    }),
  });
  assert.equal(response.status, 503);
  assert.equal(modelCalled, false);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.ok(response.headers.has("content-security-policy"));
  assert.ok(!(await response.text()).includes("Synthetic test"));
});
