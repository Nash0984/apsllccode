import type { Env } from "./env.ts";

export type Verification = { ok: true; tokenHash: string } | { ok: false; status: 400 | 503; message: string };
export type ContactVerifier = (env: Env, token: unknown) => Promise<Verification>;
export const FALLBACK = "Please email contact@appliedpolicysystems.com directly.";
const encoder = new TextEncoder();
const unavailable = (): Verification => ({
  ok: false, status: 503, message: `Bot verification is unavailable. ${FALLBACK}`,
});
const rejected = (): Verification => ({
  ok: false, status: 400, message: `Please complete a fresh bot verification and try again. ${FALLBACK}`,
});

export function getTurnstileConfig(env: Env) {
  const siteKey = env.TURNSTILE_SITE_KEY?.trim();
  const secret = env.TURNSTILE_SECRET_KEY?.trim();
  const hosts = env.TURNSTILE_HOSTNAMES?.split(",").map((host) => host.trim()).filter(Boolean);
  return siteKey && secret && hosts?.length ? { siteKey, secret, hosts } : undefined;
}

/** Keep only a one-way fingerprint after the provider accepts the challenge. */
async function hashContactToken(token: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(token));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** No request-controlled bypass, provider-body logging, or automatic retry. */
export function createContactVerifier(providerFetch: typeof fetch = fetch): ContactVerifier {
  return async (env, token) => {
    const config = getTurnstileConfig(env);
    if (!config) return unavailable();
    if (typeof token !== "string" || !token.trim() || token.length > 2048) return rejected();
    try {
      const response = await providerFetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ secret: config.secret, response: token }),
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) return unavailable();
      const body: unknown = await response.json();
      if (!body || typeof body !== "object" || !("success" in body)) return unavailable();
      const result = body as { success: unknown; hostname?: unknown; action?: unknown; "error-codes"?: unknown };
      if (result.success === false) {
        const codes = result["error-codes"];
        if (Array.isArray(codes) && codes.some((code: unknown) =>
          code === "internal-error" || code === "missing-input-secret" || code === "invalid-input-secret")) {
          return unavailable();
        }
        return rejected();
      }
      if (result.success !== true) return unavailable();
      if (typeof result.hostname !== "string" || !config.hosts.includes(result.hostname) || result.action !== "contact") {
        return rejected();
      }
      return { ok: true, tokenHash: await hashContactToken(token) };
    } catch {
      return unavailable();
    }
  };
}

export const verifyContact = createContactVerifier();

/** The existing private mailer binding performs the cross-isolate atomic claim. */
export async function claimContactToken(
  mailer: Env["MAILER"],
  tokenHash: string,
): Promise<"claimed" | "duplicate" | "unavailable"> {
  if (!mailer || !/^[a-f0-9]{64}$/.test(tokenHash)) return "unavailable";
  try {
    const response = await mailer.fetch("https://aps-mailer/_contact/challenge/claim", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ tokenHash }),
      signal: AbortSignal.timeout(5000),
    });
    await response.body?.cancel();
    if (response.status === 204) return "claimed";
    if (response.status === 409) return "duplicate";
    return "unavailable";
  } catch {
    return "unavailable";
  }
}
