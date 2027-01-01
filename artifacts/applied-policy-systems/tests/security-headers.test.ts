import test from "node:test";
import assert from "node:assert";
import { readFileSync } from "node:fs";
import { SECURITY_HEADERS } from "../src/config/securityHeaders.ts";

const HEADER_INDENT = "  ";

/** Reads the header lines under the "/*" rule in public/_headers. */
function siteWideHeaders(): Record<string, string> {
  const lines = readFileSync(new URL("../public/_headers", import.meta.url), "utf8").split("\n");
  const start = lines.indexOf("/*") + 1;
  const end = lines.findIndex((line, i) => i >= start && !line.startsWith(HEADER_INDENT));
  return Object.fromEntries(
    lines.slice(start, end).map((line) => {
      const colon = line.indexOf(":");
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
    }),
  );
}

test("public/_headers matches SECURITY_HEADERS for every path", () => {
  assert.deepStrictEqual(siteWideHeaders(), SECURITY_HEADERS);
});

test("the content security policy blocks framing and other origins", () => {
  const csp = SECURITY_HEADERS["Content-Security-Policy"];
  ["default-src 'self'", "script-src 'self'", "frame-ancestors 'none'", "object-src 'none'"].forEach((rule) =>
    assert.ok(csp.includes(rule), rule),
  );
  assert.ok(!csp.includes("unsafe-inline"));
});

test("the form checker and glossary offline copies keep their headers on both .html and extensionless paths", () => {
  const headers = readFileSync(new URL("../public/_headers", import.meta.url), "utf8");
  for (const path of ["/downloads/medical-exemption-form-checker.html", "/downloads/medical-exemption-form-checker"]) {
    const start = headers.indexOf(`\n${path}\n`);
    assert.ok(start !== -1, `${path} block exists`);
    // The block ends at the next blank line, so a later block, such as the form reader's, is not read as this one.
    const end = headers.indexOf("\n\n", start + 1);
    const block = headers.slice(start, end === -1 ? undefined : end);
    assert.match(block, /! Content-Security-Policy/);
    assert.match(block, /Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline';/);
    assert.doesNotMatch(block, /script-src/);
  }
  for (const path of ["/downloads/plain-language-public-benefits-glossary.html", "/downloads/plain-language-public-benefits-glossary"]) {
    const start = headers.indexOf(`\n${path}\n`);
    assert.ok(start !== -1, `${path} block exists`);
    const end = headers.indexOf("\n\n", start + 1);
    const block = headers.slice(start, end === -1 ? undefined : end);
    assert.match(block, /Content-Disposition: attachment; filename="plain-language-public-benefits-glossary\.html"/);
  }
});

test("static videos are checked for a newer copy each time", () => {
  const headers = readFileSync(new URL("../public/_headers", import.meta.url), "utf8");
  const start = headers.indexOf("/videos/*");
  assert.ok(start !== -1, "/videos/* rule exists");
  const end = headers.indexOf("\n\n", start);
  const block = headers.slice(start, end === -1 ? undefined : end);
  assert.match(block, /^ {2}Cache-Control: public, max-age=0, must-revalidate$/m);
});

test("browser isolation headers and cross-origin share asset overrides are configured", () => {
  assert.strictEqual(SECURITY_HEADERS["Cross-Origin-Opener-Policy"], "same-origin");
  assert.strictEqual(SECURITY_HEADERS["Cross-Origin-Resource-Policy"], "same-origin");
  assert.strictEqual(SECURITY_HEADERS["X-Permitted-Cross-Domain-Policies"], "none");

  const headers = readFileSync(new URL("../public/_headers", import.meta.url), "utf8");
  for (const path of ["/favicon.svg", "/og-image.png"]) {
    const start = headers.indexOf(`\n${path}\n`);
    assert.ok(start !== -1, `${path} block exists`);
    const end = headers.indexOf("\n\n", start + 1);
    const block = headers.slice(start, end === -1 ? undefined : end);
    assert.match(block, /^ {2}! Cross-Origin-Resource-Policy$/m);
    assert.match(block, /^ {2}Cross-Origin-Resource-Policy: cross-origin$/m);
  }
  for (const [path, maxAge] of [
    ["/robots.txt", "3600"],
    ["/sitemap.xml", "3600"],
    ["/llms.txt", "3600"],
    ["/.well-known/security.txt", "86400"],
  ]) {
    const start = headers.indexOf(`\n${path}\n`);
    assert.ok(start !== -1, `${path} block exists`);
    const end = headers.indexOf("\n\n", start + 1);
    const block = headers.slice(start, end === -1 ? undefined : end);
    assert.match(block, new RegExp(`^ {2}Cache-Control: public, max-age=${maxAge}$`, "m"));
  }
});

test("public/.well-known/security.txt follows RFC 9116 with a future expiration", () => {
  const txt = readFileSync(new URL("../public/.well-known/security.txt", import.meta.url), "utf8");
  assert.doesNotMatch(txt, /[^\x00-\x7f]/u, "security.txt stays plain ASCII");
  assert.match(txt, /^Contact: mailto:contact@appliedpolicysystems\.com$/m);
  assert.match(txt, /^Preferred-Languages: en$/m);
  assert.match(txt, /^Canonical: https:\/\/appliedpolicysystems\.com\/\.well-known\/security\.txt$/m);
  assert.match(txt, /^Policy: https:\/\/appliedpolicysystems\.com\/privacy$/m);
  const expiresMatch = txt.match(/^Expires: (\S+)$/m);
  assert.ok(expiresMatch, "security.txt includes Expires");
  const expiresMs = Date.parse(expiresMatch[1]);
  assert.ok(Number.isFinite(expiresMs) && expiresMs > Date.now(), "Expires is a valid future ISO timestamp");
});
