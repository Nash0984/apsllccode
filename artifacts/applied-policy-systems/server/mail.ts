import type { Env } from "./env.ts";
import { logRequestEvent } from "./observability.ts";

export interface SiteEmail {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export type EmailResult = { ok: true } | { ok: false; status: number; error: string };

/**
 * Emails the site owner through the aps-mailer Worker.
 * The Worker holds the send_email binding, so this site stores no email credentials.
 */
export async function sendSiteEmail(
  env: Env, message: SiteEmail, requestId: string,
): Promise<EmailResult> {
  if (!env.MAILER) {
    logRequestEvent("contact.mailer_unconfigured", requestId);
    return { ok: false, status: 503, error: "Email service is not configured" };
  }
  try {
    const response = await env.MAILER.fetch("https://aps-mailer/send", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(message),
    });
    if (response.ok) {
      const receipt: unknown = await response.json().catch(() => undefined);
      if (receipt && typeof receipt === "object" && "ok" in receipt && receipt.ok === true) {
        return { ok: true };
      }
    }
    if (response.status === 429) {
      logRequestEvent("contact.rate_limited", requestId, "warn");
      return { ok: false, status: 429, error: "Email rate limit exceeded" };
    }
    if (response.status === 503) {
      logRequestEvent("contact.limiter_unavailable", requestId);
      return { ok: false, status: 503, error: "Email service unavailable" };
    }
    if (response.status === 502) {
      // Worker owns this counter; never count the same failure twice.
      logRequestEvent("contact.delivery_failed", requestId);
    } else {
      logRequestEvent("contact.mailer_bad_response", requestId);
    }
  } catch {
    logRequestEvent("contact.mailer_unreachable", requestId);
  }
  return { ok: false, status: 502, error: "Email delivery failed" };
}
