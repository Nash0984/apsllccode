import test from "node:test";
import assert from "node:assert";
import { z } from "zod";
import { html, parseBody, SafeHtml } from "@aps/shared/http";

const request = (body: unknown) =>
  new Request("https://example.test/api", { method: "POST", body: JSON.stringify(body) });

test("parseBody", async (t) => {
  const schema = z.object({
    name: z.string().trim().min(1, "Name is required"),
    history: z.array(z.string()).max(2).default([]),
  });

  await t.test("returns parsed output with trimming, defaults, and unknown keys removed", async () => {
    const result = await parseBody(request({ name: " Ana ", extra: true }), schema);
    assert.deepStrictEqual(result, { data: { name: "Ana", history: [] } });
  });

  await t.test("returns the existing invalid-JSON response", async () => {
    const result = await parseBody(new Request("https://example.test/api", { method: "POST", body: "{" }), schema);
    assert.ok("error" in result);
    assert.strictEqual(result.error.status, 400);
    assert.deepStrictEqual(await result.error.json(), { error: "Request body must be valid JSON" });
  });

  await t.test("preserves flattened field and form error response shapes", async () => {
    const fieldResult = await parseBody(request({ name: "" }), schema);
    assert.ok("error" in fieldResult);
    assert.strictEqual(fieldResult.error.status, 400);
    assert.deepStrictEqual(await fieldResult.error.json(), {
      error: "Invalid request",
      details: { formErrors: [], fieldErrors: { name: ["Name is required"] } },
    });

    const formResult = await parseBody(request(null), schema);
    assert.ok("error" in formResult);
    assert.strictEqual(formResult.error.status, 400);
    const body = await formResult.error.json();
    assert.strictEqual(body.error, "Invalid request");
    assert.strictEqual(body.details.formErrors.length, 1);
    assert.deepStrictEqual(body.details.fieldErrors, {});
  });

  await t.test("accepts collections at their maximum and rejects oversized collections before parsing items", async () => {
    let parsedItems = 0;
    const bounded = z.array(z.string().transform((value) => {
      parsedItems += 1;
      return value;
    })).max(2);

    assert.deepStrictEqual(await parseBody(request(["a", "b"]), bounded), { data: ["a", "b"] });
    assert.strictEqual(parsedItems, 2);
    parsedItems = 0;
    const result = await parseBody(request(Array(10_000).fill("a")), bounded);
    assert.ok("error" in result);
    assert.strictEqual(result.error.status, 400);
    assert.strictEqual(parsedItems, 0, "oversized collections must not expand per-item validation work");
  });
});

test("html tagged template", async (t) => {
  await t.test("escapes every interpolated value", () => {
    const out = html`<p>${'<b a="1">&\''}</p>`;
    assert.strictEqual(out.value, "<p>&lt;b a=&quot;1&quot;&gt;&amp;&#039;</p>");
  });

  await t.test("inserts SafeHtml and nested html results without escaping", () => {
    const inner = html`<em>${"<x>"}</em>`;
    assert.strictEqual(html`<p>${inner}${new SafeHtml("<br>")}</p>`.value, "<p><em>&lt;x&gt;</em><br></p>");
  });

  await t.test("turns SafeHtml back into its HTML text", () => {
    assert.strictEqual(`${html`<b>${"&"}</b>`}`, "<b>&amp;</b>");
  });

  await t.test("renders null and undefined as empty and numbers as text", () => {
    assert.strictEqual(html`${null}|${undefined}|${3}`.value, "||3");
  });
});
