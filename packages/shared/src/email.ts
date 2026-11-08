export interface EmailMessage {
  from: string;
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
}

/** Cloudflare account and API token used for Cloudflare Email Sending. */
export interface EmailConfig {
  accountId?: string;
  apiToken?: string;
}

export type EmailResult = { ok: true } | { ok: false; status: number; error: string };

/**
 * Sends one email through the Cloudflare Email Sending REST API.
 * Sends to a verified destination address in the account are free on every plan.
 * Returns status 503 when the account or token is missing and 502 when Cloudflare rejects the message.
 */
export async function sendEmail(config: EmailConfig, message: EmailMessage): Promise<EmailResult> {
  if (!config.accountId || !config.apiToken) {
    return { ok: false, status: 503, error: "Email service is not configured" };
  }
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(config.accountId)}/email/sending/send`,
    {
      method: "POST",
      headers: { authorization: `Bearer ${config.apiToken}`, "content-type": "application/json" },
      body: JSON.stringify(message),
    },
  );
  const data = (await response.json().catch(() => ({}))) as {
    success?: boolean;
    errors?: unknown[];
    result?: { permanent_bounces?: string[] };
  };
  if (!response.ok || !data.success || (data.result?.permanent_bounces?.length ?? 0) > 0) {
    console.error("[email] send failed", response.status, JSON.stringify(data.errors ?? data.result ?? {}));
    return { ok: false, status: 502, error: "Email delivery failed" };
  }
  return { ok: true };
}
