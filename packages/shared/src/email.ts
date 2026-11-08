export interface EmailMessage {
  from: string;
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
  bcc?: string;
  attachments?: { filename: string; content: string }[];
}

export type EmailResult = { ok: true; id?: string } | { ok: false; status: number; error: string };

/**
 * Sends one email through the Resend HTTP API.
 * Uses fetch directly so it runs on the Cloudflare Workers runtime without Node APIs.
 * Returns status 503 when no API key is set and 502 when Resend rejects the message.
 */
export async function sendEmail(apiKey: string | undefined, message: EmailMessage): Promise<EmailResult> {
  if (!apiKey) {
    return { ok: false, status: 503, error: "Email service is not configured" };
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: message.from,
      to: message.to,
      subject: message.subject,
      html: message.html,
      reply_to: message.replyTo,
      bcc: message.bcc,
      attachments: message.attachments,
    }),
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    console.error("[resend] send failed", response.status, detail);
    return { ok: false, status: 502, error: "Email delivery failed" };
  }
  const data = (await response.json().catch(() => ({}))) as { id?: string };
  return { ok: true, id: data.id };
}

/** Base64-encodes UTF-8 text without Node's Buffer. */
export function toBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}
