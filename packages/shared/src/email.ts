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

/** Cloudflare account IDs are 32 lowercase hex characters. */
const ACCOUNT_ID = /^[0-9a-f]{32}$/;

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
  if (!ACCOUNT_ID.test(config.accountId)) {
    console.error("[email] CF_ACCOUNT_ID is not a 32-character hex account ID");
    return { ok: false, status: 503, error: "Email service is not configured" };
  }
  const endpoint = new URL(`/client/v4/accounts/${config.accountId}/email/sending/send`, "https://api.cloudflare.com");
  const response = await fetch(
    endpoint,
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
