import {
  fallbackMarkdownForRoute,
  markdownAssetPath,
  mergeVary,
  normalizePublicRoute,
  notFoundMarkdown,
  prefersMarkdown,
} from "../server/contentNegotiation.ts";
import { ALLOWED_ORIGINS } from "../src/config/cors.ts";
import { SECURITY_HEADERS } from "../src/config/securityHeaders.ts";
import { APS_METADATA } from "../src/content/page-metadata.ts";

interface AssetsBinding {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

interface MiddlewareContext {
  request: Request;
  env?: { ASSETS?: AssetsBinding };
  next: () => Promise<Response>;
}

const HTTP_OK = 200;
const HTTP_NO_CONTENT = 204;
const HTTP_FORBIDDEN = 403;
const HTTP_NOT_FOUND = 404;
const STATE_CHANGING = new Set(["POST", "PUT", "PATCH", "DELETE"]);
const MARKDOWN_CONTENT_TYPE = "text/markdown; charset=utf-8";

/** True when a browser request comes from this site or an origin in ALLOWED_ORIGINS. */
function isTrustedOrigin(request: Request, origin: string): boolean {
  return origin === new URL(request.url).origin || ALLOWED_ORIGINS.includes(origin);
}

/** Applies security headers, optional CORS headers, and Vary tokens consistently. */
function applyResponseHeaders(
  headers: Headers,
  origin: string | null,
  varyTokens: readonly string[],
  stripWildcardCors = false,
): void {
  headers.set("Vary", mergeVary(headers.get("Vary"), varyTokens));
  Object.entries(SECURITY_HEADERS).forEach(([name, value]) => {
    if (!headers.has(name)) headers.set(name, value);
  });
  if (stripWildcardCors && headers.get("Access-Control-Allow-Origin") === "*") {
    headers.delete("Access-Control-Allow-Origin");
    headers.delete("Access-Control-Allow-Credentials");
  }
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Credentials", "true");
  }
}

async function readMarkdownAsset(
  env: MiddlewareContext["env"],
  requestUrl: string,
  assetPath: string,
  fallback: string,
): Promise<string> {
  if (!env?.ASSETS) return fallback;
  try {
    const assetResponse = await env.ASSETS.fetch(new URL(assetPath, requestUrl), {
      method: "GET",
      headers: { Accept: "text/markdown" },
    });
    if (!assetResponse.ok) return fallback;
    const text = await assetResponse.text();
    return text.trim().length > 0 ? text : fallback;
  } catch {
    return fallback;
  }
}

function markdownResponse(
  body: string,
  status: number,
  method: string,
  origin: string | null,
): Response {
  const headers = new Headers({ "Content-Type": MARKDOWN_CONTENT_TYPE });
  applyResponseHeaders(headers, origin, ["Origin", "Accept"], true);
  return new Response(method === "HEAD" ? null : body, { status, headers });
}

export async function onRequestOptions({ request }: Pick<MiddlewareContext, "request">): Promise<Response> {
  const origin = request.headers.get("Origin");

  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "GET, HEAD, POST, OPTIONS",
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
 * Adds CORS and security headers to every response and negotiates `Accept: text/markdown`
 * on public informational routes and 404 responses. A POST from another site is refused with
 * 403 before it reaches a handler, because a plain-text form post skips the CORS preflight.
 * Requests with no Origin header, such as curl, pass through.
 */
export async function onRequest({ request, env, next }: MiddlewareContext): Promise<Response> {
  const origin = request.headers.get("Origin");

  if (origin && STATE_CHANGING.has(request.method) && !isTrustedOrigin(request, origin)) {
    return new Response(JSON.stringify({ error: "Origin not allowed" }), {
      status: HTTP_FORBIDDEN,
      headers: { "content-type": "application/json", ...SECURITY_HEADERS },
    });
  }

  const url = new URL(request.url);
  const isApiRoute = url.pathname === "/api" || url.pathname.startsWith("/api/");
  const isReadMethod = request.method === "GET" || request.method === "HEAD";

  if (!isApiRoute && isReadMethod) {
    const route = normalizePublicRoute(url.pathname);
    const isKnownPage = Object.hasOwn(APS_METADATA.pages, route);
    const wantsMarkdown = prefersMarkdown(request.headers.get("Accept"));

    if (isKnownPage && wantsMarkdown) {
      const body = await readMarkdownAsset(
        env,
        request.url,
        markdownAssetPath(route),
        fallbackMarkdownForRoute(route, APS_METADATA),
      );
      return markdownResponse(body, HTTP_OK, request.method, origin);
    }

    const response = await next();
    if (response.status === HTTP_NOT_FOUND && wantsMarkdown) {
      const body = await readMarkdownAsset(
        env,
        request.url,
        "/md/404.md",
        notFoundMarkdown(APS_METADATA.origin),
      );
      return markdownResponse(body, HTTP_NOT_FOUND, request.method, origin);
    }

    const newHeaders = new Headers(response.headers);
    const contentType = (newHeaders.get("Content-Type") ?? "").toLowerCase();
    const isDocumentOrNotFound = isKnownPage || response.status === HTTP_NOT_FOUND || contentType.includes("text/html");
    const varyTokens = isDocumentOrNotFound
      ? ["Origin", "Accept"]
      : ["Origin"];
    applyResponseHeaders(newHeaders, origin, varyTokens, isDocumentOrNotFound);

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: newHeaders,
    });
  }

  const response = await next();
  const newHeaders = new Headers(response.headers);
  applyResponseHeaders(newHeaders, origin, ["Origin"], isApiRoute);

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: newHeaders,
  });
}
