import type { Env } from "../../../server/env.ts";

interface AiMiddlewareContext {
  request: Request;
  env: Env;
  next: () => Promise<Response>;
}

const RETRY_AFTER_SECONDS = 60;
const HTTP_TOO_MANY_REQUESTS = 429;
const HTTP_SERVICE_UNAVAILABLE = 503;
const LIGHTWEIGHT_ROUTE = "/api/ai/route";

function rateLimitResponse(status: number, error: string, retryAfter?: number): Response {
  const headers = new Headers({
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  });
  if (retryAfter !== undefined) headers.set("Retry-After", String(retryAfter));

  return new Response(JSON.stringify({ error }), { status, headers });
}

/**
 * Applies a shared Cloudflare edge limit plus a route-class budget to every AI POST
 * before parsing request data. Unknown routes use the stricter expensive budget.
 * Only the platform-provided client IP is used as a key; request bodies are never read or logged.
 */
export async function onRequest({ request, env, next }: AiMiddlewareContext): Promise<Response> {
  if (request.method !== "POST") return next();

  const routeLimiter = new URL(request.url).pathname === LIGHTWEIGHT_ROUTE
    ? env.AI_LIGHTWEIGHT_RATE_LIMITER
    : env.AI_EXPENSIVE_RATE_LIMITER;

  if (!env.AI_RATE_LIMITER || !routeLimiter) {
    return rateLimitResponse(HTTP_SERVICE_UNAVAILABLE, "AI service temporarily unavailable");
  }

  // Cloudflare supplies this header at the edge and overwrites client-provided values.
  const clientIp = request.headers.get("CF-Connecting-IP")?.trim() || "unknown";
  try {
    const shared = await env.AI_RATE_LIMITER.limit({ key: clientIp });
    if (!shared.success) {
      return rateLimitResponse(
        HTTP_TOO_MANY_REQUESTS,
        "Too many requests. Please try again shortly.",
        RETRY_AFTER_SECONDS,
      );
    }

    const routeBudget = await routeLimiter.limit({ key: clientIp });
    if (!routeBudget.success) {
      return rateLimitResponse(
        HTTP_TOO_MANY_REQUESTS,
        "Too many requests. Please try again shortly.",
        RETRY_AFTER_SECONDS,
      );
    }
  } catch {
    // Fail closed so a rate-limiter outage cannot expose the Gemini quota.
    return rateLimitResponse(HTTP_SERVICE_UNAVAILABLE, "AI service temporarily unavailable");
  }

  return next();
}
