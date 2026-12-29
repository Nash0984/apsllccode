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

test("the form checker's offline copy may use its own style block and nothing else", () => {
  const headers = readFileSync(new URL("../public/_headers", import.meta.url), "utf8");
  const start = headers.indexOf("/downloads/medical-exemption-form-checker.html");
  // The block ends at the next blank line, so a later block, such as the form reader's, is not read as this one.
  const end = headers.indexOf("\n\n", start);
  const block = headers.slice(start, end === -1 ? undefined : end);
  assert.match(block, /! Content-Security-Policy/);
  assert.match(block, /Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline';/);
  assert.doesNotMatch(block, /script-src/);
});

test("static videos carry an explicit cache header", () => {
  const headers = readFileSync(new URL("../public/_headers", import.meta.url), "utf8");
  const start = headers.indexOf("/videos/*");
  assert.ok(start !== -1, "/videos/* rule exists");
  const end = headers.indexOf("\n\n", start);
  const block = headers.slice(start, end === -1 ? undefined : end);
  assert.match(block, /^ {2}Cache-Control: public, max-age=604800$/m);
});
