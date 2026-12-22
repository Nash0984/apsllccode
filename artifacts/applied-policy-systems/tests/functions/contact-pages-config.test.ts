import assert from "node:assert/strict";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { unstable_readConfig } from "wrangler";
import { createContactHandler, onRequestGet } from "../../functions/api/contact.ts";

const AI_RATE_LIMIT_BINDINGS = [
  "AI_EXPENSIVE_RATE_LIMITER",
  "AI_LIGHTWEIGHT_RATE_LIMITER",
  "AI_RATE_LIMITER",
];

test("Pages production declares public contact settings without enabling secretless previews", async () => {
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
  assert.deepEqual(
    services?.filter(({ service }) => service === "aps-ai-rate-limits").map(({ binding }) => binding).sort(),
    AI_RATE_LIMIT_BINDINGS,
  );

  const request = new Request("https://appliedpolicysystems.com/api/contact");
  const env = { TURNSTILE_SITE_KEY: String(TURNSTILE_SITE_KEY), TURNSTILE_HOSTNAMES: String(TURNSTILE_HOSTNAMES) };
  assert.equal(onRequestGet({ request, env }).status, 503);
  const response = onRequestGet({ request, env: { ...env, TURNSTILE_SECRET_KEY: "test-fixture" } });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { mode: "turnstile", siteKey: TURNSTILE_SITE_KEY });
});

test("Pages preview omits MAILER and fails closed so preview tests cannot send real email", async () => {
  const config = fileURLToPath(new URL("../../wrangler.toml", import.meta.url));
  const { vars, services } = unstable_readConfig({ config, env: "preview" });
  assert.equal(
    services?.some(({ binding, service }) => binding === "MAILER" || service === "aps-mailer"),
    false,
    "preview environment must not bind MAILER or reference aps-mailer",
  );
  assert.deepEqual(
    services?.filter(({ service }) => service === "aps-ai-rate-limits").map(({ binding }) => binding).sort(),
    AI_RATE_LIMIT_BINDINGS,
  );
  assert.equal(Object.hasOwn(vars, "TURNSTILE_SECRET_KEY"), false);
  assert.equal(Object.hasOwn(vars, "TURNSTILE_SITE_KEY"), false);
  assert.equal(Object.hasOwn(vars, "TURNSTILE_HOSTNAMES"), false);

  const previewEnv = {};
  const getResponse = onRequestGet({
    request: new Request("https://preview.apsllccode.pages.dev/api/contact"),
    env: previewEnv,
  });
  assert.equal(getResponse.status, 503);
  assert.equal((await getResponse.json()).mode, "unavailable");

  const handleContact = createContactHandler();
  const postResponse = await handleContact({
    request: new Request("https://preview.apsllccode.pages.dev/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json", "CF-Connecting-IP": "203.0.113.10" },
      body: JSON.stringify({
        name: "Preview Test",
        email: "preview@example.com",
        organization: "Preview Org",
        message: "Preview submission must fail closed without sending mail.",
        turnstileToken: "preview-token",
      }),
    }),
    env: previewEnv,
  });
  assert.equal(postResponse.status, 503);
  assert.equal((await postResponse.json()).delivery, "not_sent");
});
