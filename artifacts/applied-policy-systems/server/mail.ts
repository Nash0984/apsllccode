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
  env: Env, message: SiteEmail, waitUntil?: (promise: Promise<unknown>) => void,
): Promise<EmailResult> {
  const report = async (outcome: string) => {
    const task = reportContactFailure(env, outcome);
    if (waitUntil) waitUntil(task);
    else await task;
  };
  if (!env.MAILER) {
    console.error(JSON.stringify({ event: "contact.mailer_unconfigured" }));
    await report("mailer_unconfigured");
    return { ok: false, status: 503, error: "Email service is not configured" };
  }
  try {
    const response = await env.MAILER.fetch("https://aps-mailer/send", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(message),
    });
    if (response.ok) return { ok: true };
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
      await report("mailer_bad_response");
    }
  } catch {
    console.error(JSON.stringify({ event: "contact.mailer_unreachable" }));
    await report("mailer_unreachable");
  }
  return { ok: false, status: 502, error: "Email delivery failed" };
}

async function reportContactFailure(env: Env, outcome: string): Promise<void> {
  if (!env.CONTACT_MONITOR) {
    console.error(JSON.stringify({ event: "contact_monitor.unconfigured", source: "contact" }));
    return;
  }
  try {
    const response = await env.CONTACT_MONITOR.fetch("https://contact-monitor/outcome", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ outcome }), signal: AbortSignal.timeout(2000),
    });
    await response.body?.cancel();
    if (!response.ok) throw new Error("monitor unavailable");
  } catch {
    console.error(JSON.stringify({ event: "contact_monitor.ingest_failed", source: "contact" }));
  }
}
