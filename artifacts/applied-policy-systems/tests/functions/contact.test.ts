import test from "node:test";
import assert from "node:assert";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createContactHandler } from "../../functions/api/contact.ts";
import { post } from "../helpers.ts";
import { CONTACT_LIMITS, topicPrefix } from "../../server/contactLimits.ts";

const valid = { name: "Ana", email: "ana@example.gov", organization: "DHS", message: "Hello" };
const fakeTokenHash = "a".repeat(64);

/** A stand-in for the aps-mailer service binding that records each call. */
function mailer(response: () => Response | Promise<Response>) {
  const calls: { url: string; body: any }[] = [];
  return {
    calls,
    binding: {
      async fetch(url: string, init?: RequestInit) {
        if (new URL(url).pathname === "/_contact/challenge/claim") return new Response(null, { status: 204 });
        calls.push({ url, body: JSON.parse(String(init?.body)) });
        return response();
      },
    },
  };
}

function quietly<T>(fn: () => Promise<T>): Promise<T> {
  const originalError = console.error;
  console.error = () => {};
  return fn().finally(() => { console.error = originalError; });
}

test("POST /api/contact", async (t) => {
  let onRequestPost = createContactHandler(Date.now, async () => ({ ok: true, tokenHash: fakeTokenHash }));
  t.beforeEach(() => { onRequestPost = createContactHandler(Date.now, async () => ({ ok: true, tokenHash: fakeTokenHash })); });
  await t.test("returns 400 for missing fields", async () => {
    const res = await onRequestPost({ request: post("/api/contact", { name: "Ana" }), env: {} });
    assert.strictEqual(res.status, 400);
    assert.strictEqual((await res.json()).success, false);
  });

  await t.test("returns 400 for invalid JSON", async () => {
    const res = await onRequestPost({ request: post("/api/contact", "{not json"), env: {} });
    assert.strictEqual(res.status, 400);
    assert.ok(res.headers.get("x-request-id"));
  });

  await t.test("returns 503 and does not claim success without the MAILER binding", async () => {
    const res = await onRequestPost({ request: post("/api/contact", valid), env: {} });
    assert.strictEqual(res.status, 503);
    assert.strictEqual((await res.json()).success, false);
  });

  await t.test("sends one escaped email through the mailer and returns success", async () => {
    const m = mailer(() => new Response(JSON.stringify({ ok: true }), { status: 200 }));
    const res = await onRequestPost({
      request: post("/api/contact", { ...valid, message: "<img src=x onerror=alert(1)>" }),
      env: { MAILER: m.binding },
    });
    assert.strictEqual(res.status, 200);
    assert.strictEqual((await res.json()).success, true);
    assert.strictEqual(m.calls.length, 1);
    const sent = m.calls[0].body;
    assert.strictEqual(sent.replyTo, "ana@example.gov");
    assert.strictEqual(sent.to, undefined, "the mailer decides the receiver");
    assert.ok(sent.html.includes("&lt;img src=x onerror=alert(1)&gt;"));
    assert.ok(!sent.html.includes("<img"));
    assert.ok(sent.text.includes("Organization: DHS"));
  });

  await t.test("returns 502 when the mailer reports a failure", async () => {
    const m = mailer(() => new Response(JSON.stringify({ ok: false }), { status: 502 }));
    const lines: string[] = [];
    const originalError = console.error;
    console.error = (line?: unknown) => { lines.push(String(line)); };
    let res: Response;
    try {
      res = await onRequestPost({ request: post("/api/contact", valid), env: { MAILER: m.binding } });
    } finally {
      console.error = originalError;
    }
    assert.strictEqual(res.status, 502);
    const requestId = res.headers.get("x-request-id");
    assert.match(requestId ?? "", /^[0-9a-f-]{36}$/i);
    assert.deepStrictEqual(lines.map((line) => JSON.parse(line)), [
      { event: "contact.delivery_failed", requestId },
    ]);
    assert.ok(!lines.join("\n").includes(valid.email), "logs never include the contact address");
    assert.ok(!lines.join("\n").includes(valid.name), "logs never include the contact name");
    assert.deepStrictEqual(await res.json(), {
      success: false,
      message: "We could not confirm delivery. Please email contact@appliedpolicysystems.com directly.",
    });
  });

  await t.test("returns 502 when the mailer cannot be reached", async () => {
    const m = mailer(() => { throw new Error("unreachable"); });
    const res = await quietly(() => onRequestPost({ request: post("/api/contact", valid), env: { MAILER: m.binding } }));
    assert.strictEqual(res.status, 502);
  });

  await t.test("does not report acceptance if the mailer returns an unrelated 2xx response", async () => {
    for (const response of [
      new Response("<html>Not the mailer</html>"),
      new Response(null, { status: 204 }),
      Response.json({ ok: false }),
    ]) {
      const m = mailer(() => response);
      const res = await quietly(() => onRequestPost({ request: post("/api/contact", valid), env: { MAILER: m.binding } }));
      assert.strictEqual(res.status, 502);
      assert.strictEqual((await res.json()).success, false);
      assert.strictEqual(m.calls.length, 1);
    }
  });

  await t.test("accepts a message at the shared limit and rejects one character more", async () => {
    const prefix = topicPrefix("Something else");
    const atLimit = prefix + "a".repeat(CONTACT_LIMITS.message - prefix.length);
    const m = mailer(() => new Response(JSON.stringify({ ok: true }), { status: 200 }));
    const ok = await onRequestPost({ request: post("/api/contact", { ...valid, message: atLimit }), env: { MAILER: m.binding } });
    assert.strictEqual(ok.status, 200);
    const over = await onRequestPost({ request: post("/api/contact", { ...valid, message: `${atLimit}a` }), env: {} });
    assert.strictEqual(over.status, 400);
  });

  await t.test("turns line breaks in the subject into spaces", async () => {
    const m = mailer(() => new Response(JSON.stringify({ ok: true }), { status: 200 }));
    await onRequestPost({
      request: post("/api/contact", { ...valid, organization: "DHS\r\nBcc: x@example.com" }),
      env: { MAILER: m.binding },
    });
    assert.strictEqual(m.calls[0].body.subject, "New inquiry: DHS Bcc: x@example.com - Ana");
  });
});

test("the site and its contact messages show only the public contact address", () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const files = [join(root, "index.html"), ...["src", "server", "functions", "public"].flatMap((dir) =>
    readdirSync(join(root, dir), { recursive: true, encoding: "utf8" })
      .filter((file) => /\.(tsx?|html|txt|xml|json)$/.test(file))
      .map((file) => join(root, dir, file)))];
  for (const file of files) {
    for (const [address] of readFileSync(file, "utf8").matchAll(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g)) {
      if (/@(?:[\w-]+\.)*(?:example\.\w+|agency\.gov|dhs\.gov)$/.test(address)) continue; // form placeholders
      // The screening's consent forms quote Rev. Proc. 2013-14's mandatory statement word for word, with TIGTA's address.
      if (address === "complaints@tigta.treas.gov" && file.endsWith("tax-credits-and-benefits-screening-consents.tsx")) continue;
      // The glossary's hearing terms (and the offline copy built from them) name where a jurisdiction's agency takes a written appeal, as its own rules give it.
      if (/\.gov$/.test(address) && (file.endsWith("schema-extensions/vita-tax-and-hearings.json") || file.endsWith("public/downloads/plain-language-public-benefits-glossary.html"))) continue;
      assert.strictEqual(address, "contact@appliedpolicysystems.com", `${file} shows ${address}`);
    }
  }
  assert.match(readFileSync(join(root, "src/components/Layout.tsx"), "utf8"), /CONTACT_EMAIL = 'contact@appliedpolicysystems\.com'/);
});

// Dec 25, 2026: a deliberate break in the code under test went unnoticed until this check was added.
test("a message with a bad email address or only spaces is refused before any send", async () => {
  const m = mailer(() => Response.json({ ok: true }));
  const handle = createContactHandler(Date.now, async () => ({ ok: true, tokenHash: fakeTokenHash }));
  for (const body of [{ ...valid, email: "not-an-email" }, { ...valid, message: "   " }]) {
    const res = await quietly(() => handle({ request: post("/api/contact", body), env: { MAILER: m.binding } as any }));
    assert.strictEqual(res.status, 400, JSON.stringify(body));
  }
  assert.strictEqual(m.calls.length, 0);
});

test("HEAD /api/contact mirrors GET status and headers without a body", async () => {
  const { onRequestHead } = await import("../../functions/api/contact.ts");
  const unconfigured = onRequestHead({ request: new Request("https://appliedpolicysystems.com/api/contact", { method: "HEAD" }), env: {} });
  assert.strictEqual(unconfigured.status, 503);
  assert.strictEqual(unconfigured.headers.get("cache-control"), "no-store");
  assert.strictEqual(await unconfigured.text(), "");

  const configured = onRequestHead({
    request: new Request("https://appliedpolicysystems.com/api/contact", { method: "HEAD" }),
    env: {
      TURNSTILE_SITE_KEY: "site-key",
      TURNSTILE_SECRET_KEY: "secret-key",
      TURNSTILE_HOSTNAMES: "appliedpolicysystems.com",
    },
  });
  assert.strictEqual(configured.status, 200);
  assert.strictEqual(configured.headers.get("cache-control"), "no-store");
  assert.strictEqual(await configured.text(), "");
});
