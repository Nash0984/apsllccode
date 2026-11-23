import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import test from "node:test";
import { APS_METADATA } from "../artifacts/applied-policy-systems/src/content/page-metadata.ts";
import { renderPageMetadata } from "../lib/website-metadata/page-metadata.ts";
import { runReleaseLinkPreviewSmokeTest } from "./smoke-test-release-link-previews.mjs";

const APS_DEPLOYMENT = "https://abcdef01.apsllccode.pages.dev";
const UNKNOWN_PATH = "/release-link-preview-check/does-not-exist";

const approve = (...origins) => origins.flatMap((origin) => ["--approved-target", origin]);

function html(metadata, route, editHead = (head) => head) {
  return `<!doctype html><html><head>${editHead(renderPageMetadata(metadata, route))}</head><body></body></html>`;
}

function htmlResponse(metadata, route, editHead, status = route === null ? 404 : 200) {
  return new Response(html(metadata, route, editHead), {
    status,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

async function run(args, fetchImpl) {
  const reports = [];
  const exit = await runReleaseLinkPreviewSmokeTest(args, { fetchImpl, write: (report) => reports.push(report) });
  assert.equal(reports.length, 1);
  return { exit, report: reports[0] };
}

test("no HTTP is made until all public release origin approvals are valid", async () => {
  let requests = 0;
  const fetchImpl = async () => { requests++; };
  for (const args of [
    [],
    [APS_METADATA.origin],
    ["--approved-target"],
    ...[
      "http://appliedpolicysystems.com",
      "https://appliedpolicysystems.com:443",
      "https://appliedpolicysystems.com/work",
      "https://appliedpolicysystems.com/?q=1",
      "https://appliedpolicysystems.com/#preview",
      "https://user@appliedpolicysystems.com",
      "https://appliedpolicysystems.com.example.org",
      "https://appliedpolicysystems.com\\",
      "https://127.0.0.1",
      "https://apsllccode.pages.dev",
      "https://staging.apsllccode.pages.dev",
      "https://abcdef01.foreign-project.pages.dev",
      `${APS_DEPLOYMENT}\n`,
      `${APS_METADATA.origin}/`,
    ].map((origin) => approve(APS_METADATA.origin, origin)),
    approve(APS_DEPLOYMENT, "https://0123abcd.apsllccode.pages.dev"),
  ]) {
    await assert.rejects(runReleaseLinkPreviewSmokeTest(args, { fetchImpl }));
  }
  assert.equal(requests, 0);
});

test("checks the site through raw HTTP and separates Pages from custom-domain results", async (t) => {
  const seen = [];
  const requests = [];
  const server = createServer((req, res) => {
    const [, target, ...pathSegments] = req.url.split("/");
    const path = `/${pathSegments.join("/")}`;
    requests.push([target, path, req.method, req.headers.accept, req.headers.cookie]);
    const route = "/services";
    if (path === `${route}/` && target === "pages") {
      res.writeHead(301, { location: route });
      return res.end();
    }
    const missing = path === UNKNOWN_PATH;
    const stale = target === "custom" && path === "/services/";
    res.writeHead(missing ? 404 : 200, {
      "content-type": "text/html; charset=utf-8",
      ...(stale ? { "cf-cache-status": "HIT", age: "3600", "cf-ray": "123abc-IAD" } : {}),
    });
    return res.end(html(APS_METADATA, missing ? null : stale ? "/" : route));
  });
  t.after(() => new Promise((resolve) => server.close(resolve)));
  server.listen(0, "127.0.0.1");
  await once(server, "listening");

  const origins = new Map([
    [APS_METADATA.origin, "custom"],
    [APS_DEPLOYMENT, "pages"],
  ]);
  const { exit, report } = await run(approve(...origins.keys()), (url, options) => {
    const { origin, pathname } = new URL(url);
    seen.push([origin, pathname, options.redirect, options.credentials]);
    return fetch(`http://127.0.0.1:${server.address().port}/${origins.get(origin)}${pathname}`, options);
  });

  assert.equal(exit, 1);
  assert.equal(requests.length, 6);
  assert.ok(requests.every(([, , method, accept, cookie]) => method === "GET" && accept === "text/html" && !cookie));
  assert.ok(seen.every(([, , redirect, credentials]) => redirect === "manual" && credentials === "omit"));
  for (const origin of origins.keys()) {
    assert.deepEqual(seen.filter(([host]) => host === origin).map(([, path]) => path).sort(), ["/services", "/services/", UNKNOWN_PATH].sort());
  }
  const [custom, pages] = report.split("\n\n");
  assert.match(custom, /^Custom domains:\n/);
  assert.match(custom, /FAIL https:\/\/appliedpolicysystems\.com\/services\/ — HTTP 200; cf-cache-status=HIT, age=3600, cf-ray=123abc-IAD; title: did not match/u);
  assert.match(pages, /^Pages deployment URLs:\n/);
  assert.match(pages, /PASS https:\/\/abcdef01\.apsllccode\.pages\.dev\/services\/ — HTTP 301; redirects to \/services/u);
  assert.equal(pages.match(/^PASS /gm)?.length, 3);
});

test("accepts parsed metadata with encoded values and ignores inert fake duplicates", async () => {
  const { exit, report } = await run(approve(`${APS_DEPLOYMENT}/`), async (url) => {
    const route = url.endsWith(UNKNOWN_PATH) ? null : "/services";
    return htmlResponse(APS_METADATA, route, (head) => head
      .replaceAll("’", "&#8217;")
      .replace('<meta property="og:title"', "<meta PROPERTY='og:title'")
      .concat('<!-- <title>not a title</title> --><script>const s = \'<meta name="description" content="not metadata">\';</script>'));
  });
  assert.equal(exit, 0);
  assert.match(report, /^Custom domains:\nNOT RUN/u);
  assert.equal(report.match(/^PASS /gm)?.length, 3);
});

test("rejects competing metadata even when the expected tag also exists", async () => {
  const { exit, report } = await run(approve(APS_METADATA.origin), async (url) => {
    if (url.endsWith(UNKNOWN_PATH)) return htmlResponse(APS_METADATA, null);
    return htmlResponse(APS_METADATA, "/services", (head) => head.concat(
      '<meta content="stale" name="OG:TITLE"><meta name="description" content="stale">',
    ));
  });
  assert.equal(exit, 1);
  assert.match(report, /description: expected 1, found 2; og:title: expected 1, found 2/u);
  assert.match(report, /^PASS .*does-not-exist — HTTP 404/mu);
});

test("rejects a slash alias that advertises a different preferred URL or omits a preview tag", async () => {
  const { exit, report } = await run(approve(APS_DEPLOYMENT), async (url) => {
    if (url.endsWith(UNKNOWN_PATH)) return htmlResponse(APS_METADATA, null);
    if (url.endsWith("/services")) return htmlResponse(APS_METADATA, "/services");
    return htmlResponse(APS_METADATA, "/services", (head) => head
      .replaceAll(`${APS_METADATA.origin}/services`, `${APS_METADATA.origin}/services/`)
      .replace(/<meta name="twitter:card"[^>]*>/, ""));
  });
  assert.equal(exit, 1);
  assert.match(report, /twitter:card: expected 1, found 0; og:url: did not match release metadata; canonical: did not match release metadata/u);
});

test("requires a true 404 with its own noindex metadata and no public URL", async () => {
  for (const [badResponse, failure] of [
    [() => htmlResponse(APS_METADATA, "/", undefined, 200), /HTTP 200; expected 404/],
    [() => htmlResponse(APS_METADATA, "/", undefined, 404), /robots: did not match release metadata/],
    [() => htmlResponse(APS_METADATA, null, (head) => head.concat(
      `<link rel="canonical" href="${APS_METADATA.origin}/"><meta property="og:url" content="${APS_METADATA.origin}/">`,
    )), /og:url: expected 0, found 1; canonical: expected 0, found 1/],
  ]) {
    const { exit, report } = await run(approve(APS_DEPLOYMENT), async (url) =>
      url.endsWith(UNKNOWN_PATH) ? badResponse() : htmlResponse(APS_METADATA, "/services"));
    assert.equal(exit, 1);
    assert.match(report, failure);
  }
});

test("refuses external, cross-target, wrong-path and temporary redirects", async () => {
  for (const [status, location] of [
    [301, "https://example.org/services"],
    [308, `${APS_DEPLOYMENT}/services`],
    [308, "/"],
    [301, "/services/"],
    [308, "/services?different"],
    [302, "/services"],
    [308, null],
  ]) {
    const { exit, report } = await run(approve(APS_METADATA.origin), async (url) => {
      if (url.endsWith("/services/")) return new Response(null, { status, headers: location ? { location } : {} });
      if (url.endsWith("/services")) return htmlResponse(APS_METADATA, "/services");
      if (url.endsWith(UNKNOWN_PATH)) return htmlResponse(APS_METADATA, null);
      assert.fail(`Unexpected request: ${url}`);
    });
    assert.equal(exit, 1);
    assert.match(report, /FAIL https:\/\/appliedpolicysystems\.com\/services\/ — HTTP (?:301|302|308); expected/u);
    assert.doesNotMatch(report, /could not read HTTP response/u);
  }
});

test("keeps non-HTML, private Pages, and timeout failures attached to their routes", async () => {
  const { exit, report } = await run(approve(APS_DEPLOYMENT), async (url) => {
    if (url.endsWith("/services")) return new Response("Not HTML", { status: 200 });
    if (url.endsWith("/services/")) return new Response(null, { status: 403 });
    throw new DOMException("Not for the report", "TimeoutError");
  });
  assert.equal(exit, 1);
  assert.match(report, /\/services — HTTP 200; expected HTML/u);
  assert.match(report, /\/services\/ — HTTP 403; expected 200, 301 or 308/u);
  assert.match(report, /\/does-not-exist — request timed out after 10000 ms/u);
  assert.doesNotMatch(report, /Not for the report/u);
});
