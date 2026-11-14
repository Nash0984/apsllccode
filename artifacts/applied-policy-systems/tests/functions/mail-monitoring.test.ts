import test from "node:test";
import assert from "node:assert/strict";
import { sendSiteEmail } from "../../server/mail.ts";
import { createContactHandler } from "../../functions/api/contact.ts";
import { post } from "../helpers.ts";
import type { Env } from "../../server/env.ts";

const message = {
  subject: "Private Name", html: "private html", text: "private message", replyTo: "private@example.invalid",
};

test("contact errors are safe, distinct and do not double-count Worker outcomes", async (t) => {
  const logs: string[] = [];
  t.mock.method(console, "error", (value: string) => logs.push(value));
  t.mock.method(console, "warn", (value: string) => logs.push(value));
  const outcomes: unknown[] = [];
  const monitor: Env["CONTACT_MONITOR"] = { fetch: async (_url, init) => {
    outcomes.push(JSON.parse(String(init?.body)));
    return new Response(null, { status: 204 });
  } };
  const cases = [
    { status: 429, code: "contact.rate_limited", result: 429 },
    { status: 503, code: "contact.limiter_unavailable", result: 503 },
    { status: 502, code: "contact.delivery_failed", result: 502 },
    { status: 401, code: "contact.mailer_bad_response", result: 502 },
  ];
  for (const entry of cases) {
    const result = await sendSiteEmail({
      MAILER: { fetch: async () => new Response("private provider response", { status: entry.status }) },
      CONTACT_MONITOR: monitor,
    }, message);
    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.status, entry.result);
    assert.ok(logs.some((value) => value.includes(entry.code)));
  }
  assert.deepEqual(outcomes, [{ outcome: "mailer_bad_response" }]);
  await sendSiteEmail({ CONTACT_MONITOR: monitor }, message);
  await sendSiteEmail({
    MAILER: { fetch: async () => { throw new Error("private provider exception credential"); } },
    CONTACT_MONITOR: monitor,
  }, message);
  assert.deepEqual(outcomes.slice(1), [{ outcome: "mailer_unconfigured" }, { outcome: "mailer_unreachable" }]);
  const all = JSON.stringify([logs, outcomes]);
  for (const value of [...Object.values(message), "private provider", "credential"]) {
    assert.ok(!all.includes(value), `must not log ${value}`);
  }
});

test("Pages waitUntil keeps reporting alive without changing the public contact response", async (t) => {
  t.mock.method(console, "error", () => {});
  const pending: Promise<unknown>[] = [];
  let count = 0;
  const response = await createContactHandler(Date.now, async () => ({ ok: true, tokenHash: "c".repeat(64) }))({
    request: post("/api/contact", {
      name: "Synthetic Name", email: "test@example.invalid", organization: "Synthetic", message: "Fake mail only",
    }),
    env: {
      MAILER: { fetch: async (url) => new URL(url).pathname === "/_contact/challenge/claim"
        ? new Response(null, { status: 204 })
        : Promise.reject(new Error("private mailer outage")) },
      CONTACT_MONITOR: { fetch: async () => {
        count++;
        throw new Error("monitor failure");
      } },
    },
    waitUntil(task) { pending.push(task); },
  });
  assert.equal(response.status, 502);
  assert.equal((await response.json()).success, false);
  await Promise.all(pending);
  assert.equal(pending.length, 1);
  assert.equal(count, 1, "no automatic retry of an ingest or contact send");
});
