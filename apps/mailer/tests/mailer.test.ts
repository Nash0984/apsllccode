import test from "node:test";
import assert from "node:assert";
import worker, { SENDER, type Env } from "../src/index.ts";

const RECIPIENT = "inbox@example.org";

function envWith(send: Env["EMAIL"]["send"]): Env {
  return {
    EMAIL: { send },
    CONTACT_SEND_LIMITER: { limit: async () => ({ success: true }) },
    RECIPIENT_BUDGET_MODE: "enforce",
    CONTACT_RECIPIENT: RECIPIENT,
    RECIPIENT_BUDGET: {
      idFromName: (name) => name,
      get: () => ({ fetch: async () => Response.json({ allowed: true, retryAfter: 0 }) }),
    },
  };
}

const req = (body: unknown, method = "POST") =>
  new Request("https://mailer/send", { method, body: method === "POST" ? JSON.stringify(body) : undefined });

const valid = { subject: "Hi", html: "<p>Hi</p>", text: "Hi", replyTo: "a@example.gov" };

test("mailer worker", async (t) => {
  await t.test("enforces a fixed recipient budget before sending, even when reply-to changes", async () => {
    let sends = 0;
    let checks = 0;
    const keys: string[] = [];
    const env = envWith(async () => { sends++; });
    env.CONTACT_SEND_LIMITER = { limit: async ({ key }) => {
      keys.push(key);
      return { success: ++checks <= 20 };
    } };
    const responses = await Promise.all(Array.from({ length: 25 }, (_, i) =>
      worker.fetch(req({ ...valid, replyTo: `sender${i}@example.org` }), env)));
    assert.strictEqual(responses.filter((r) => r.status === 200).length, 20);
    assert.strictEqual(sends, 20);
    assert.deepStrictEqual([...new Set(keys)], ["contact:recipient"]);
    for (const response of responses.filter((r) => r.status === 429)) {
      assert.strictEqual(response.headers.get("retry-after"), "60");
      assert.strictEqual(response.headers.get("cache-control"), "no-store");
      assert.strictEqual((await response.json()).ok, false);
    }
  });

  await t.test("fails safely without sending when the limiter is missing or throws", async () => {
    const originalError = console.error;
    const logs: string[] = [];
    console.error = (entry) => { logs.push(String(entry)); };
    try {
      for (const limiter of [undefined, { limit: async () => { throw new Error("private limiter failure"); } }]) {
        const env = envWith(async () => assert.fail("must not send"));
        // Exercise a misconfigured runtime despite the compile-time contract.
        Object.assign(env, { CONTACT_SEND_LIMITER: limiter });
        const response = await worker.fetch(req(valid), env);
        assert.strictEqual(response.status, 503);
        assert.strictEqual((await response.json()).error, "Email service temporarily unavailable");
      }
      assert.ok(logs.every((entry) => entry.includes("mailer.limit_unavailable")));
      assert.ok(logs.every((entry) => !entry.includes("private limiter failure")));
    } finally {
      console.error = originalError;
    }
  });

  await t.test("sends to the fixed receiver from the fixed sender", async () => {
    const sent: unknown[] = [];
    const res = await worker.fetch(req(valid), envWith(async (m) => { sent.push(m); }));
    assert.strictEqual(res.status, 200);
    assert.ok(res.headers.get("x-request-id"));
    assert.deepStrictEqual(sent, [{ from: SENDER, to: RECIPIENT, ...valid }]);
  });

  await t.test("ignores a caller-supplied to address", async () => {
    const sent: { to: string }[] = [];
    await worker.fetch(req({ ...valid, to: "x@evil.example" }), envWith(async (m) => { sent.push(m); }));
    assert.strictEqual(sent[0].to, RECIPIENT);
  });

  await t.test("fails closed without sending when the recipient secret is missing or malformed", async () => {
    const originalError = console.error;
    const logs: string[] = [];
    console.error = (entry) => { logs.push(String(entry)); };
    try {
      for (const value of [undefined, "", "not-an-address", "a@example.org, b@example.org"]) {
        const env = envWith(async () => assert.fail("must not send"));
        Object.assign(env, { CONTACT_RECIPIENT: value });
        const response = await worker.fetch(req(valid), env);
        assert.strictEqual(response.status, 503);
      }
      assert.ok(logs.length > 0 && logs.every((entry) => entry.includes("mailer.recipient_misconfigured")));
    } finally {
      console.error = originalError;
    }
  });

  await t.test("rejects GET with 405", async () => {
    const res = await worker.fetch(req(null, "GET"), envWith(async () => {}));
    assert.strictEqual(res.status, 405);
  });

  await t.test("rejects a missing field and an oversized subject with 400", async () => {
    const send = async () => assert.fail("must not send");
    assert.strictEqual((await worker.fetch(req({ subject: "x" }), envWith(send))).status, 400);
    assert.strictEqual((await worker.fetch(req({ ...valid, subject: "x".repeat(201) }), envWith(send))).status, 400);
  });

  await t.test("rejects a body that is not JSON with 400", async () => {
    const send = async () => assert.fail("must not send");
    const bad = new Request("https://mailer/send", { method: "POST", body: "{not json" });
    const res = await worker.fetch(bad, envWith(send));
    assert.strictEqual(res.status, 400);
    assert.strictEqual((await res.json()).error, "Body must be valid JSON");
  });

  await t.test("rejects a replyTo that is not a string with 400", async () => {
    const send = async () => assert.fail("must not send");
    const res = await worker.fetch(req({ ...valid, replyTo: 42 }), envWith(send));
    assert.strictEqual(res.status, 400);
    assert.strictEqual((await res.json()).error, "replyTo is invalid");
  });

  await t.test("rejects header injection and oversized requests", async () => {
    const send = async () => assert.fail("must not send");
    assert.strictEqual((await worker.fetch(req({ ...valid, subject: "hello\r\nBcc: victim@example.com" }), envWith(send))).status, 400);
    assert.strictEqual((await worker.fetch(req({ ...valid, replyTo: "a@example.com\r\nBcc: victim@example.com" }), envWith(send))).status, 400);
    const tooLarge = new Request("https://mailer/send", {
      method: "POST",
      headers: { "content-type": "application/json", "content-length": "600000" },
      body: "{}",
    });
    assert.strictEqual((await worker.fetch(tooLarge, envWith(send))).status, 413);
  });

  await t.test("returns 502 when the binding throws", async () => {
    const originalError = console.error;
    let logged = "";
    console.error = (message) => {
      logged = String(message);
    };
    try {
      const res = await worker.fetch(req(valid), envWith(async () => { throw new Error("nope"); }));
      assert.strictEqual(res.status, 502);
      assert.ok(res.headers.get("x-request-id"));
      assert.ok(logged.includes("mailer.send_failed"));
      assert.ok(!logged.includes("nope"));
    } finally {
      console.error = originalError;
    }
  });
});

// Dec 25, 2026: a deliberate break in the code under test went unnoticed until this check was added.
test("the mailer sends from the site's contact address, and refuses a bad limiter answer or recipient", async () => {
  assert.strictEqual(SENDER.email, "contact@appliedpolicysystems.com");
  let sends = 0;
  const noAnswer = envWith(async () => { sends++; });
  noAnswer.CONTACT_SEND_LIMITER = { limit: async () => ({}) as { success: boolean } };
  assert.notStrictEqual((await worker.fetch(req(valid), noAnswer)).status, 200);
  const twoAts = envWith(async () => { sends++; });
  twoAts.CONTACT_RECIPIENT = "a@b@example.org";
  assert.notStrictEqual((await worker.fetch(req(valid), twoAts)).status, 200);
  assert.strictEqual(sends, 0);
});
