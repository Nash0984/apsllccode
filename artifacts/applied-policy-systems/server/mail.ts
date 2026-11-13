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
export async function sendSiteEmail(env: Env, message: SiteEmail): Promise<EmailResult> {
  if (!env.MAILER) return { ok: false, status: 503, error: "Email service is not configured" };
  try {
    const response = await env.MAILER.fetch("https://aps-mailer/send", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(message),
    });
    if (response.ok) return { ok: true };
    if (response.status === 429) return { ok: false, status: 429, error: "Email rate limit exceeded" };
    if (response.status === 503) return { ok: false, status: 503, error: "Email service unavailable" };
    console.error(JSON.stringify({ event: "mailer_failed", status: response.status }));
  } catch {
    console.error(JSON.stringify({ event: "mailer_unreachable" }));
  }
  return { ok: false, status: 502, error: "Email delivery failed" };
}
