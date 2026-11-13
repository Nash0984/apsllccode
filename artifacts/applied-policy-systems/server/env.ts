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
  /** Service binding to the aps-mailer Worker, set in wrangler.toml. */
  MAILER?: Fetcher;
  /** Independent, service-binding-only contact operational counters. */
  CONTACT_MONITOR?: Fetcher;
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
