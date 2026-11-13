import type { Env } from "./env.ts";

export type Verification = { ok: true } | { ok: false; status: 400 | 503; message: string };
export type ContactVerifier = (env: Env, token: unknown) => Promise<Verification>;
const FALLBACK = "Please email graham@appliedpolicysystems.com directly.";
const unavailable = (): Verification => ({
  ok: false, status: 503, message: `Bot verification is unavailable. ${FALLBACK}`,
});
const rejected = (): Verification => ({
  ok: false, status: 400, message: `Please complete a fresh bot verification and try again. ${FALLBACK}`,
});

/** No request-controlled bypass, provider-body logging, or automatic retry. */
export function createContactVerifier(providerFetch: typeof fetch = fetch): ContactVerifier {
  return async (env, token) => {
    const hosts = env.TURNSTILE_HOSTNAMES?.split(",").map((host) => host.trim()).filter(Boolean);
    if (!env.TURNSTILE_SECRET_KEY || !env.TURNSTILE_SITE_KEY || !hosts?.length) return unavailable();
    if (typeof token !== "string" || !token.trim() || token.length > 2048) return rejected();
    try {
      const response = await providerFetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: token }),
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
      if (typeof result.hostname !== "string" || !hosts.includes(result.hostname) || result.action !== "contact") {
        return rejected();
      }
      return { ok: true };
    } catch {
      return unavailable();
    }
  };
}

export const verifyContact = createContactVerifier();
