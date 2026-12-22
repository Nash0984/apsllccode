import { describe, test } from "node:test";
import assert from "node:assert/strict";
import {
  APS_PRODUCTION_DOMAINS,
  formatApsSmokeTestReport,
  smokeTestApsDomains,
} from "./smoke-test-aps-domains.mjs";

const LLC_PAGE = `<!doctype html>
<title>Applied Policy Systems | Tax filing and public-benefit systems</title>
<meta property="og:site_name" content="Applied Policy Systems" />`;
const CONTACT_CONFIG = JSON.stringify({
  mode: "turnstile",
  siteKey: "0x4AAAAAAF_0Jw3Pe925Q_xH",
});

describe("smokeTestApsDomains", () => {
  test("requests both production domains and accepts the expected LLC page and contact config", async () => {
    const requested = [];
    const results = await smokeTestApsDomains({
      fetchImpl: async (url, options) => {
        requested.push(url);
        assert.equal(options.method, "GET");
        assert.equal(options.redirect, "follow");
        if (url.endsWith("/api/contact")) {
          return new Response(CONTACT_CONFIG, {
            status: 200,
            headers: { "content-type": "application/json" },
          });
        }
        return new Response(LLC_PAGE, { status: 200 });
      },
    });

    assert.deepEqual(requested, [
      APS_PRODUCTION_DOMAINS[0],
      APS_PRODUCTION_DOMAINS[1],
      "https://appliedpolicysystems.com/api/contact",
      "https://www.appliedpolicysystems.com/api/contact",
    ]);
    assert.deepEqual(results.map((result) => result.ok), [true, true]);
  });

  test("reports the affected domain for HTTP and unexpected-content failures", async () => {
    const results = await smokeTestApsDomains({
      fetchImpl: async (url) => url === APS_PRODUCTION_DOMAINS[0]
        ? new Response("unavailable", { status: 503 })
        : new Response("<title>Different site</title>", { status: 200 }),
    });

    assert.deepEqual(results.map((result) => result.ok), [false, false]);
    const report = formatApsSmokeTestReport(results);
    assert.match(report, /FAIL https:\/\/appliedpolicysystems\.com\/ — HTTP 503/);
    assert.match(report, /FAIL https:\/\/www\.appliedpolicysystems\.com\/ — HTTP 200, but the Applied Policy Systems LLC page markers were missing/);
  });

  test("fails when /api/contact reports missing or invalid contact settings", async () => {
    const results = await smokeTestApsDomains({
      fetchImpl: async (url) => {
        if (url === "https://appliedpolicysystems.com/api/contact") {
          return new Response(JSON.stringify({ mode: "unavailable" }), { status: 503 });
        }
        if (url === "https://www.appliedpolicysystems.com/api/contact") {
          return new Response(JSON.stringify({ mode: "turnstile", siteKey: "" }), { status: 200 });
        }
        return new Response(LLC_PAGE, { status: 200 });
      },
    });

    assert.deepEqual(results.map((result) => result.ok), [false, false]);
    const report = formatApsSmokeTestReport(results);
    assert.match(report, /FAIL https:\/\/appliedpolicysystems\.com\/ — \/api\/contact returned HTTP 503/);
    assert.match(report, /FAIL https:\/\/www\.appliedpolicysystems\.com\/ — \/api\/contact did not return an active Turnstile configuration/);
  });

  test("keeps a network failure attached to its domain and checks the other host", async () => {
    const results = await smokeTestApsDomains({
      fetchImpl: async (url) => {
        if (url === APS_PRODUCTION_DOMAINS[0]) throw new Error("network details");
        if (url.endsWith("/api/contact")) {
          return new Response(CONTACT_CONFIG, {
            status: 200,
            headers: { "content-type": "application/json" },
          });
        }
        return new Response(LLC_PAGE, { status: 200 });
      },
    });

    assert.deepEqual(results.map((result) => result.ok), [false, true]);
    assert.match(formatApsSmokeTestReport(results), /FAIL https:\/\/appliedpolicysystems\.com\/ — request failed/);
  });
});
