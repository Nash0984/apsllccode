import { sendEmail, type EmailMessage, type EmailResult } from "@aps/shared/email";
import { DEFAULT_SENDER, type Env } from "./env.ts";

/** Sends an email from the LLC site's sender address. */
export function sendSiteEmail(env: Env, message: Omit<EmailMessage, "from">): Promise<EmailResult> {
  return sendEmail(env.RESEND_API_KEY, { from: env.CONTACT_SENDER_EMAIL || DEFAULT_SENDER, ...message });
}
