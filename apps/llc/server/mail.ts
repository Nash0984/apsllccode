import { sendEmail, type EmailMessage, type EmailResult } from "@aps/shared/email";
import { DEFAULT_SENDER, type Env } from "./env.ts";

/** Sends an email from the LLC site's sender address through Cloudflare Email Sending. */
export function sendSiteEmail(env: Env, message: Omit<EmailMessage, "from">): Promise<EmailResult> {
  return sendEmail(
    { accountId: env.CF_ACCOUNT_ID, apiToken: env.CF_EMAIL_API_TOKEN },
    { from: env.CONTACT_SENDER_EMAIL || DEFAULT_SENDER, ...message },
  );
}
