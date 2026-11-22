import type { Env } from "./env.ts";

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
  env: Env, message: SiteEmail,
): Promise<EmailResult> {
  if (!env.MAILER) {
    console.error(JSON.stringify({ event: "contact.mailer_unconfigured" }));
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
      console.warn(JSON.stringify({ event: "contact.rate_limited" }));
      return { ok: false, status: 429, error: "Email rate limit exceeded" };
    }
    if (response.status === 503) {
      console.error(JSON.stringify({ event: "contact.limiter_unavailable" }));
      return { ok: false, status: 503, error: "Email service unavailable" };
    }
    if (response.status === 502) {
      // Worker owns this counter; never count the same failure twice.
      console.error(JSON.stringify({ event: "contact.delivery_failed" }));
    } else {
      console.error(JSON.stringify({ event: "contact.mailer_bad_response" }));
    }
  } catch {
    console.error(JSON.stringify({ event: "contact.mailer_unreachable" }));
  }
  return { ok: false, status: 502, error: "Email delivery failed" };
}
