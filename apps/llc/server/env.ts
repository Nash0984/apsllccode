/** Environment variables that Cloudflare Pages passes to every function on the LLC site. */
export interface Env {
  GEMINI_API_KEY?: string;
  GEMINI_MODEL?: string;
  /** Cloudflare account that owns the onboarded sending domain. */
  CF_ACCOUNT_ID?: string;
  /** Secret. Cloudflare API token with the Email Sending: Edit permission. */
  CF_EMAIL_API_TOKEN?: string;
  /** Must be a verified destination address in the Cloudflare account. */
  CONTACT_RECEIVER_EMAIL?: string;
  /** Must use the domain onboarded under Email Service > Email Sending. */
  CONTACT_SENDER_EMAIL?: string;
}

export interface PagesContext {
  request: Request;
  env: Env;
}

export const DEFAULT_RECEIVER = "graham@appliedpolicysystems.com";
export const DEFAULT_SENDER = "Applied Policy Systems <noreply@appliedpolicysystems.com>";
