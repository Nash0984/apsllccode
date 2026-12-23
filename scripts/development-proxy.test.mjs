import assert from "node:assert/strict";
import test from "node:test";
import {
  developmentPagesRequestHeaders,
  parseDevelopmentRequestTarget,
  safeDevelopmentPagesResponseHeaders,
} from "./development-proxy.mjs";

test("accepts only origin-form paths for the local Pages proxy", () => {
  const url = parseDevelopmentRequestTarget("/services?from=preview");
  assert.equal(url?.origin, "http://127.0.0.1:5001");
  assert.equal(`${url?.pathname}${url?.search}`, "/services?from=preview");

  for (const target of [
    "https://attacker.example/path",
    "//attacker.example/path",
    "/\\\\attacker.example/path",
    "mailto:attacker@example.com",
    "not-a-path",
  ]) {
    assert.equal(parseDevelopmentRequestTarget(target), null, target);
  }
});

test("overwrites host and removes client-supplied forwarding headers", () => {
  const headers = developmentPagesRequestHeaders({
    host: "attacker.example",
    "x-forwarded-host": "attacker.example",
    "x-forwarded-port": "443",
    "x-forwarded-proto": "https",
    forwarded: "host=attacker.example;proto=https",
    accept: "text/html",
  });

  assert.equal(headers.host, "127.0.0.1:5001");
  assert.equal(headers.accept, "text/html");
  assert.equal("x-forwarded-host" in headers, false);
  assert.equal("x-forwarded-port" in headers, false);
  assert.equal("x-forwarded-proto" in headers, false);
  assert.equal("forwarded" in headers, false);
});

test("keeps local redirects relative and rejects external redirect destinations", () => {
  assert.deepEqual(
    safeDevelopmentPagesResponseHeaders({ location: "/services/?from=preview" }),
    { location: "/services/?from=preview" },
  );
  assert.deepEqual(
    safeDevelopmentPagesResponseHeaders({ location: "http://127.0.0.1:5001/services/" }),
    { location: "/services/" },
  );

  for (const location of [
    "https://attacker.example/path",
    "//attacker.example/path",
    "http://127.0.0.1:5001//attacker.example/path",
    "http://127.0.0.1:5001/\\\\attacker.example/path",
    "/services\r\nSet-Cookie: bad=1",
    "mailto:attacker@example.com",
    "",
  ]) {
    assert.equal(safeDevelopmentPagesResponseHeaders({ location }), null, location);
  }
});

test("allowlists safe response headers and drops arbitrary or prototype-polluting keys", () => {
  const protoKey = ["__", "proto", "__"].join("");
  const input = Object.create(null);
  input["Content-Type"] = "text/html; charset=utf-8";
  input["cache-control"] = "no-store";
  input["x-unexpected-header"] = "drop-me";
  input["constructor"] = "bad";
  input["prototype"] = "bad";
  Object.defineProperty(input, protoKey, {
    value: { polluted: true },
    enumerable: true,
    configurable: true,
  });

  const headers = safeDevelopmentPagesResponseHeaders(input);
  assert.deepEqual(headers, {
    "content-type": "text/html; charset=utf-8",
    "cache-control": "no-store",
  });
  assert.equal(Object.hasOwn(headers, "x-unexpected-header"), false);
  assert.equal(Object.hasOwn(headers, "constructor"), false);
  assert.equal(Object.hasOwn(headers, "prototype"), false);
  assert.equal(Object.hasOwn(headers, protoKey), false);
  assert.equal(({}).polluted, undefined);
});

test("drops prototype-polluting keys and control chars from forwarded request headers", () => {
  const protoKey = ["__", "proto", "__"].join("");
  const input = Object.create(null);
  input.accept = "text/html";
  input["x-bad-header"] = "ok\r\ninjected: 1";
  input["constructor"] = "bad";
  input["prototype"] = "bad";
  Object.defineProperty(input, protoKey, {
    value: { polluted: true },
    enumerable: true,
    configurable: true,
  });

  const headers = developmentPagesRequestHeaders(input);
  assert.deepEqual(headers, {
    accept: "text/html",
    host: "127.0.0.1:5001",
  });
  assert.equal(({}).polluted, undefined);
});
