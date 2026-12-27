/** The aps-mailer Worker, reached through a service binding. */
export interface Fetcher {
  fetch(input: string, init?: RequestInit): Promise<Response>;
}

/** Cloudflare edge rate-limit binding configured in wrangler.toml. */
export interface RateLimiter {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

/** Environment variables and bindings that Cloudflare Pages passes to every function on the LLC site. */
export interface Env {
  /** Public widget identifier; never put the verification secret in client config. */
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  /** Comma-separated exact hostnames authorized for the contact widget. */
  TURNSTILE_HOSTNAMES?: string;
  GEMINI_API_KEY?: string;
  GEMINI_MODEL?: string;
  /** Address of the Tax and Benefits Policy Navigator. "off" or empty hides the link. */
  TOOL_URL_POLICY_NAVIGATOR?: string;
  /** Address of Free Tax Prep Roundtable. "off" or empty hides the link. */
  TOOL_URL_TAX_ROUNDTABLE?: string;
  /** Address of the VITA tax preparation demo. "off" or empty hides the link. */
  TOOL_URL_VITA_TAX_PREPARATION?: string;
  /** Address of the benefits quality control system. "off" or empty hides the link. */
  TOOL_URL_QC_PLATFORM?: string;
  /** Address of partner change reporting. "off" or empty hides the link. */
  TOOL_URL_PARTNER_REPORTING?: string;
  /** Address of the Benefits Program Case System. Unset, "off" or empty hides the link; it has no public address yet. */
  TOOL_URL_PROGRAM_CASES?: string;
  /** Service binding to the aps-mailer Worker, set in wrangler.toml. */
  MAILER?: Fetcher;
  /** Shared edge rate limit across all anonymous AI routes. */
  AI_RATE_LIMITER?: RateLimiter;
  /** Additional edge budget for low-cost rule routing requests. */
  AI_LIGHTWEIGHT_RATE_LIMITER?: RateLimiter;
  /** Additional edge budget shared by all token-heavy AI requests. */
  AI_EXPENSIVE_RATE_LIMITER?: RateLimiter;
}

export interface PagesContext {
  request: Request;
  env: Env;
  waitUntil?(promise: Promise<unknown>): void;
}
