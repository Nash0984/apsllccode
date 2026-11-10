import { ALLOWED_ORIGINS } from "../src/config/cors.ts";
import { SECURITY_HEADERS } from "../src/config/securityHeaders.ts";

interface MiddlewareContext {
  request: Request;
  next: () => Promise<Response>;
}

const HTTP_NO_CONTENT = 204;
const HTTP_FORBIDDEN = 403;
const STATE_CHANGING = new Set(["POST", "PUT", "PATCH", "DELETE"]);

/** True when a browser request comes from this site or an origin in ALLOWED_ORIGINS. */
function isTrustedOrigin(request: Request, origin: string): boolean {
  return origin === new URL(request.url).origin || ALLOWED_ORIGINS.includes(origin);
}

export async function onRequestOptions({ request }: Pick<MiddlewareContext, "request">): Promise<Response> {
  const origin = request.headers.get("Origin");

  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };

  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Credentials"] = "true";
  }

  return new Response(null, { status: HTTP_NO_CONTENT, headers });
}

/**
 * Adds CORS and security headers to every response. A POST from another site is refused with 403
 * before it reaches a handler, because a plain-text form post skips the CORS preflight.
 * Requests with no Origin header, such as curl, pass through.
 */
export async function onRequest({ request, next }: MiddlewareContext): Promise<Response> {
  const origin = request.headers.get("Origin");

  if (origin && STATE_CHANGING.has(request.method) && !isTrustedOrigin(request, origin)) {
    return new Response(JSON.stringify({ error: "Origin not allowed" }), {
      status: HTTP_FORBIDDEN,
      headers: { "content-type": "application/json", ...SECURITY_HEADERS },
    });
  }

  const response = await next();
  const newHeaders = new Headers(response.headers);
  newHeaders.set("Vary", "Origin");
  Object.entries(SECURITY_HEADERS).forEach(([name, value]) => {
    if (!newHeaders.has(name)) newHeaders.set(name, value);
  });

  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    newHeaders.set("Access-Control-Allow-Origin", origin);
    newHeaders.set("Access-Control-Allow-Credentials", "true");
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: newHeaders,
  });
}
