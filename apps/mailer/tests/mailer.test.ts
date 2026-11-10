import test from "node:test";
import assert from "node:assert";
import worker, { RECEIVER, SENDER, type Env } from "../src/index.ts";

function envWith(send: Env["EMAIL"]["send"]): Env {
  return { EMAIL: { send } };
}

const req = (body: unknown, method = "POST") =>
  new Request("https://mailer/send", { method, body: method === "POST" ? JSON.stringify(body) : undefined });

const valid = { subject: "Hi", html: "<p>Hi</p>", text: "Hi", replyTo: "a@example.gov" };

test("mailer worker", async (t) => {
  await t.test("sends to the fixed receiver from the fixed sender", async () => {
    const sent: unknown[] = [];
    const res = await worker.fetch(req(valid), envWith(async (m) => { sent.push(m); }));
    assert.strictEqual(res.status, 200);
    assert.ok(res.headers.get("x-request-id"));
    assert.deepStrictEqual(sent, [{ from: SENDER, to: RECEIVER, ...valid }]);
  });

  await t.test("ignores a caller-supplied to address", async () => {
    const sent: { to: string }[] = [];
    await worker.fetch(req({ ...valid, to: "x@evil.example" }), envWith(async (m) => { sent.push(m); }));
    assert.strictEqual(sent[0].to, RECEIVER);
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
