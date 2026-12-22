import { pathToFileURL } from "node:url";

export const APS_PRODUCTION_DOMAINS = [
  "https://appliedpolicysystems.com/",
  "https://www.appliedpolicysystems.com/",
];

const EXPECTED_CONTENT = [
  "<title>Applied Policy Systems | Tax filing and public-benefit systems</title>",
  '<meta property="og:site_name" content="Applied Policy Systems" />',
];
const TURNSTILE_SITE_KEY_PATTERN = /^0x[0-9A-Za-z_-]+$/;

async function checkContactConfig(url, { fetchImpl, timeoutMs }) {
  const contactUrl = new URL("/api/contact", url).href;
  try {
    const response = await fetchImpl(contactUrl, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(timeoutMs),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      await response.body?.cancel();
      return { ok: false, reason: `/api/contact returned HTTP ${response.status} (contact settings missing or unavailable)` };
    }
    const payload = await response.json().catch(() => undefined);
    if (
      !payload ||
      typeof payload !== "object" ||
      payload.mode !== "turnstile" ||
      typeof payload.siteKey !== "string" ||
      !TURNSTILE_SITE_KEY_PATTERN.test(payload.siteKey)
    ) {
      return { ok: false, reason: "/api/contact did not return an active Turnstile configuration" };
    }
    return { ok: true };
  } catch (error) {
    const reason = error?.name === "TimeoutError" || error?.name === "AbortError"
      ? `/api/contact request timed out after ${timeoutMs} ms`
      : "/api/contact request failed";
    return { ok: false, reason };
  }
}

async function checkDomain(url, { fetchImpl, timeoutMs }) {
  try {
    const response = await fetchImpl(url, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(timeoutMs),
      headers: { Accept: "text/html" },
    });
    const body = await response.text();
    if (!response.ok) {
      return { url, ok: false, reason: `HTTP ${response.status}` };
    }
    const missing = EXPECTED_CONTENT.filter((marker) => !body.includes(marker));
    if (missing.length) {
      return {
        url,
        ok: false,
        reason: `HTTP ${response.status}, but the Applied Policy Systems LLC page markers were missing`,
      };
    }
    const contact = await checkContactConfig(url, { fetchImpl, timeoutMs });
    if (!contact.ok) {
      return { url, ok: false, reason: contact.reason };
    }
    return { url, ok: true, status: response.status };
  } catch (error) {
    const reason = error?.name === "TimeoutError" || error?.name === "AbortError"
      ? `request timed out after ${timeoutMs} ms`
      : "request failed";
    return { url, ok: false, reason };
  }
}

/** Requests both production domains and verifies the LLC page and read-only contact config. */
export async function smokeTestApsDomains({
  domains = APS_PRODUCTION_DOMAINS,
  fetchImpl = globalThis.fetch,
  timeoutMs = 10000,
} = {}) {
  if (!Array.isArray(domains) || domains.length !== 2 || domains.some((url) => typeof url !== "string")) {
    throw new Error("domains must contain exactly two URLs.");
  }
  if (typeof fetchImpl !== "function") throw new Error("fetchImpl must be a function.");
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 30000) {
    throw new Error("timeoutMs must be an integer between 1 and 30000.");
  }
  return Promise.all(domains.map((url) => checkDomain(url, { fetchImpl, timeoutMs })));
}

export function formatApsSmokeTestReport(results) {
  return results.map((result) => result.ok
    ? `PASS ${result.url} — Applied Policy Systems LLC page and contact config served (HTTP ${result.status})`
    : `FAIL ${result.url} — ${result.reason}`).join("\n");
}

export async function runApsDomainSmokeTest(args = process.argv.slice(2)) {
  if (args.length) throw new Error("Usage: pnpm run smoke:aps-domains (no arguments)");
  const results = await smokeTestApsDomains();
  console.log(formatApsSmokeTestReport(results));
  return results.every((result) => result.ok) ? 0 : 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    process.exitCode = await runApsDomainSmokeTest();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
