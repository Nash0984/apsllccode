import assert from "node:assert/strict";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { unstable_readConfig } from "wrangler";
import { onRequestGet } from "../../functions/api/contact.ts";

test("Pages source declares public contact settings without enabling secretless previews", async () => {
  const config = fileURLToPath(new URL("../../wrangler.toml", import.meta.url));
  const { vars, services } = unstable_readConfig({ config, env: "production" });
  const { TURNSTILE_SITE_KEY, TURNSTILE_HOSTNAMES } = vars;
  assert.match(String(TURNSTILE_SITE_KEY), /^0x[0-9A-Za-z_-]+$/);
  assert.deepEqual(String(TURNSTILE_HOSTNAMES).split(",").sort(), [
    "appliedpolicysystems.com",
    "apsllccode.pages.dev",
    "www.appliedpolicysystems.com",
  ]);
  assert.equal(Object.hasOwn(vars, "TURNSTILE_SECRET_KEY"), false);
  assert.ok(services?.some(({ binding, service }) => binding === "MAILER" && service === "aps-mailer"));

  const request = new Request("https://appliedpolicysystems.com/api/contact");
  const env = { TURNSTILE_SITE_KEY: String(TURNSTILE_SITE_KEY), TURNSTILE_HOSTNAMES: String(TURNSTILE_HOSTNAMES) };
  assert.equal(onRequestGet({ request, env }).status, 503);
  const response = onRequestGet({ request, env: { ...env, TURNSTILE_SECRET_KEY: "test-fixture" } });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { mode: "turnstile", siteKey: TURNSTILE_SITE_KEY });
});
