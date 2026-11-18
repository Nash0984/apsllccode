import test from "node:test";
import assert from "node:assert/strict";
import { createContactHandler } from "../../functions/api/contact.ts";
import { post } from "../helpers.ts";
import { onRequest } from "../../functions/_middleware.ts";
import type { Fetcher } from "../../server/env.ts";

const valid = { name: "Test", email: "test@example.org", organization: "Test", message: "Synthetic only" };
const fakeTokenHash = "b".repeat(64);
function fakeMailer(send: () => Response | Promise<Response>) {
  return { fetch: async (url: string) => new URL(url).pathname === "/_contact/challenge/claim"
    ? new Response(null, { status: 204 })
    : send() };
}
function request(ip?: string, index = 0) {
  const result = post("/api/contact", { ...valid, email: `sender${index}@example.org`, message: `Message ${index}` });
  if (ip) result.headers.set("CF-Connecting-IP", ip);
  result.headers.set("X-Forwarded-For", `spoof-${index}`);
  return result;
}

test("direct requests without Origin cannot bypass client limits by changing content or forwarded headers", async () => {
  let time = 1000;
  let sends = 0;
  const handle = createContactHandler(() => time, async () => ({ ok: true, tokenHash: fakeTokenHash }));
  const env = { MAILER: fakeMailer(async () => { sends++; return Response.json({ ok: true }); }) };
  const submit = (index: number) => {
    const req = request("192.0.2.1", index);
    return onRequest({ request: req, next: () => handle({ request: req, env }) });
  };
  for (let i = 0; i < 3; i++) assert.equal((await submit(i)).status, 200);
  time += 1000;
  const blocked = await submit(4);
  assert.equal(blocked.status, 429);
  assert.equal(blocked.headers.get("retry-after"), "59");
  assert.equal(blocked.headers.get("cache-control"), "no-store");
  const body = await blocked.json();
  assert.equal(body.success, false);
  assert.match(body.message, /wait a minute/);
  assert.equal(sends, 3);
  time = 61000;
  assert.equal((await submit(5)).status, 200);
  assert.equal(sends, 4);
});

test("missing client IP shares a conservative budget rather than bypassing it", async () => {
  const handle = createContactHandler(Date.now, async () => ({ ok: true, tokenHash: fakeTokenHash }));
  let sends = 0;
  const env = { MAILER: fakeMailer(async () => { sends++; return Response.json({ ok: true }); }) };
  for (let i = 0; i < 4; i++) {
    assert.equal((await handle({ request: request(undefined, i), env })).status, i < 3 ? 200 : 429);
  }
  assert.equal(sends, 3);
});

test("aggregate budget bounds a concurrent burst across changing clients and resets at expiry", async () => {
  let time = 1000;
  let sends = 0;
  const handle = createContactHandler(() => time, async () => ({ ok: true, tokenHash: fakeTokenHash }));
  const env = { MAILER: fakeMailer(async () => { sends++; return Response.json({ ok: true }); }) };
  const responses = await Promise.all(Array.from({ length: 25 }, (_, i) =>
    handle({ request: request(`192.0.2.${i}`, i), env })));
  assert.equal(sends, 20);
  assert.equal(responses.filter((r) => r.status === 429).length, 5);
  time += 60000;
  assert.equal((await handle({ request: request("192.0.2.99"), env })).status, 200);
});

test("delivery failures consume attempts, return safe errors and are never retried", async () => {
  let sends = 0;
  const handle = createContactHandler(Date.now, async () => ({ ok: true, tokenHash: fakeTokenHash }));
  const env = { MAILER: fakeMailer(async () => { sends++; throw new Error("private provider details"); }) };
  const original = console.error;
  console.error = () => {};
  try {
    for (let i = 0; i < 4; i++) {
      const response = await handle({ request: request("192.0.2.1"), env });
      assert.equal(response.status, i < 3 ? 502 : 429);
      assert.ok(!(await response.text()).includes("private provider details"));
    }
    assert.equal(sends, 3);
  } finally { console.error = original; }
});

test("propagates mail Worker throttling and outages without exposing its response", async () => {
  for (const status of [429, 503]) {
    const handle = createContactHandler(Date.now, async () => ({ ok: true, tokenHash: fakeTokenHash }));
    let sends = 0;
    const binding: Fetcher = { fetch: async (url) => {
      if (new URL(url).pathname === "/_contact/challenge/claim") return new Response(null, { status: 204 });
      sends++;
      return new Response("private upstream data", { status });
    } };
    const response = await handle({ request: request(), env: { MAILER: binding } });
    assert.equal(response.status, status);
    assert.equal(sends, 1);
    if (status === 429) assert.equal(response.headers.get("retry-after"), "60");
    const body = await response.json();
    assert.equal(body.success, false);
    assert.match(body.message, /email contact@appliedpolicysystems\.com/);
    assert.ok(!body.message.includes("private upstream data"));
  }
});
