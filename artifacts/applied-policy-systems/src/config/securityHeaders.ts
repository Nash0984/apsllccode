/**
 * Security headers for every LLC site response. functions/_middleware.ts adds them, and
 * public/_headers repeats them for static files; tests/security-headers.test.ts keeps the two equal.
 * img-src allows data: for the USWDS icons in the CSS and blob: for the audit log download. connect-src allows the
 * rules API, from which the tax help and benefits screening fetches the pinned rules release (only the release and rule
 * ids, never an answer), as on grahamoneill.com.
 */
export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' https://challenges.cloudflare.com",
  "frame-src https://challenges.cloudflare.com",
  "style-src 'self'",
  "font-src 'self'",
  "img-src 'self' data: blob:",
  "connect-src 'self' https://challenges.cloudflare.com https://benefit-and-tax-rules-api.graham-oneill.workers.dev",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

export const SECURITY_HEADERS: Record<string, string> = {
  // Six months, the first step Mozilla's guidance recommends before any longer value or preload.
  "Strict-Transport-Security": "max-age=15552000",
  "Content-Security-Policy": CONTENT_SECURITY_POLICY,
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "X-Permitted-Cross-Domain-Policies": "none",
};
