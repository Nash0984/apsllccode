import assert from "node:assert/strict";
import test from "node:test";
import { onRequest as siteMiddleware } from "../../functions/_middleware.ts";
import { onRequestPost as contact } from "../../functions/api/contact.ts";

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
