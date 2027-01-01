import test from "node:test";
import assert from "node:assert";
import { onRequest } from "../../functions/api/tool-links.ts";
import { DEFAULT_TOOL_LINKS, readToolLink, readToolLinks } from "../../server/toolLinks.ts";

test("tool addresses come from the backend settings", async (t) => {
  await t.test("with nothing set, the defaults apply and use live tool addresses", () => {
    assert.deepStrictEqual(readToolLinks({}), DEFAULT_TOOL_LINKS);
    assert.strictEqual(DEFAULT_TOOL_LINKS.qcPlatform, "https://qc.appliedpolicysystems.com");
    assert.strictEqual(DEFAULT_TOOL_LINKS.policyNavigator, "https://navigator.appliedpolicysystems.com");
    assert.strictEqual(DEFAULT_TOOL_LINKS.taxRoundtable, "https://free-tax-prep-navigator.cloud.run");
    assert.strictEqual(DEFAULT_TOOL_LINKS.vitaTaxPreparation, "https://vita.appliedpolicysystems.com");
    // Dec 26, 2026: the link opens the Apply page, the part a visitor can use with no sign-in.
    assert.strictEqual(DEFAULT_TOOL_LINKS.partnerReporting, "https://verify.appliedpolicysystems.com/apply");
    assert.doesNotMatch(Object.values(DEFAULT_TOOL_LINKS).join(" "), /onrender\.com|vercel\.app|up\.railway\.app/);
  });

  await t.test("vitaTaxPreparation can be overridden by TOOL_URL_VITA_TAX_PREPARATION", () => {
    assert.strictEqual(readToolLinks({ TOOL_URL_VITA_TAX_PREPARATION: "https://vita.example.org/" }).vitaTaxPreparation, "https://vita.example.org/");
  });

  await t.test("the program case system has no address until a setting names one", () => {
    assert.strictEqual(DEFAULT_TOOL_LINKS.programCases, "");
    assert.strictEqual(readToolLinks({}).programCases, "");
    assert.strictEqual(readToolLinks({ TOOL_URL_PROGRAM_CASES: "https://cases.example.org/" }).programCases, "https://cases.example.org/");
  });

  await t.test("a setting replaces its default", () => {
    const links = readToolLinks({ TOOL_URL_QC_PLATFORM: "https://qc.example.org/app" });
    assert.strictEqual(links.qcPlatform, "https://qc.example.org/app");
    assert.strictEqual(links.policyNavigator, DEFAULT_TOOL_LINKS.policyNavigator);
  });

  await t.test("empty or off turns a link off", () => {
    for (const value of ["", "  ", "off", "OFF"]) {
      assert.strictEqual(readToolLink(value, "https://example.org/"), "", JSON.stringify(value));
    }
  });

  await t.test("anything that is not a plain https address falls back to the default", () => {
    const fallback = "https://example.org/";
    for (const value of ["http://example.org", "javascript:alert(1)", "not a url", "https://user:pw@example.org", "//example.org"]) {
      assert.strictEqual(readToolLink(value, fallback), fallback, value);
    }
  });

  await t.test("GET /api/tool-links answers with the settings and a short cache time", async () => {
    const res = await onRequest({ env: { TOOL_URL_PARTNER_REPORTING: "https://reports.example.gov/" } });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.headers.get("cache-control"), "public, max-age=60");
    const body = await res.json();
    assert.strictEqual(body.links.partnerReporting, "https://reports.example.gov/");
    assert.strictEqual(body.links.qcPlatform, "https://qc.appliedpolicysystems.com");
  });

  await t.test("HEAD returns 200 without a body and POST returns 405 with Allow", async () => {
    const head = await onRequest({
      request: new Request("https://appliedpolicysystems.com/api/tool-links", { method: "HEAD" }),
      env: {},
    });
    assert.strictEqual(head.status, 200);
    assert.strictEqual(head.headers.get("cache-control"), "public, max-age=60");
    assert.strictEqual(await head.text(), "");

    const post = await onRequest({
      request: new Request("https://appliedpolicysystems.com/api/tool-links", { method: "POST" }),
      env: {},
    });
    assert.strictEqual(post.status, 405);
    assert.strictEqual(post.headers.get("allow"), "GET, HEAD, OPTIONS");
  });
});
