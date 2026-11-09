import test from "node:test";
import assert from "node:assert";
import { html, SafeHtml } from "@aps/shared/http";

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
