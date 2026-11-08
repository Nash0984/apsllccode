/** Environment variables that Cloudflare Pages passes to every function on the LLC site. */
export interface Env {
  GEMINI_API_KEY?: string;
  GEMINI_MODEL?: string;
  RESEND_API_KEY?: string;
  CONTACT_RECEIVER_EMAIL?: string;
  CONTACT_SENDER_EMAIL?: string;
}

export interface PagesContext {
  request: Request;
  env: Env;
}

export const DEFAULT_RECEIVER = "graham@appliedpolicysystems.com";
export const DEFAULT_SENDER = "Applied Policy Systems <onboarding@resend.dev>";
