const pagesOrigin = "http://127.0.0.1:5001";

const BLOCKED_REQUEST_HEADERS = new Set([
  "__proto__",
  "constructor",
  "prototype",
  "host",
  "forwarded",
  "x-forwarded-host",
  "x-forwarded-port",
  "x-forwarded-proto",
]);

const ALLOWED_RESPONSE_HEADERS = new Set([
  "content-type",
  "cache-control",
  "content-length",
  "content-disposition",
  "etag",
  "last-modified",
  "vary",
  "retry-after",
  "content-security-policy",
  "x-content-type-options",
  "x-frame-options",
  "referrer-policy",
  "permissions-policy",
  "strict-transport-security",
  "set-cookie",
]);

function hasControlChars(value) {
  if (typeof value === "string") return /[\r\n]/u.test(value);
  if (Array.isArray(value)) return value.some((item) => typeof item !== "string" || /[\r\n]/u.test(item));
  return false;
}

export function parseDevelopmentRequestTarget(target) {
  if (typeof target !== "string" || !target.startsWith("/") || target.startsWith("//") || target.includes("\\")) {
    return null;
  }

  try {
    const url = new URL(target, pagesOrigin);
    return url.origin === pagesOrigin ? url : null;
  } catch {
    return null;
  }
}

export function developmentPagesRequestHeaders(headers) {
  const forwarded = {};
  if (headers && typeof headers === "object") {
    for (const [rawKey, value] of Object.entries(headers)) {
      const key = rawKey.toLowerCase();
      if (BLOCKED_REQUEST_HEADERS.has(key) || value === undefined || hasControlChars(value)) {
        continue;
      }
      forwarded[key] = value;
    }
  }
  forwarded.host = "127.0.0.1:5001";
  return forwarded;
}

export function safeDevelopmentRedirectLocation(rawLocation) {
  if (typeof rawLocation !== "string" || !rawLocation.trim() || hasControlChars(rawLocation)) {
    return null;
  }
  if (rawLocation.startsWith("//") || rawLocation.includes("\\")) {
    return null;
  }

  try {
    const location = new URL(rawLocation, pagesOrigin);
    if (location.origin !== pagesOrigin) return null;
    if (
      !location.pathname.startsWith("/")
      || location.pathname.startsWith("//")
      || location.pathname.includes("\\")
    ) {
      return null;
    }
    return `${location.pathname}${location.search}${location.hash}`;
  } catch {
    return null;
  }
}

export function safeDevelopmentPagesResponseHeaders(headers) {
  if (!headers || typeof headers !== "object") return null;

  const safe = {};
  let rawLocation;
  let hasLocation = false;

  for (const [rawKey, value] of Object.entries(headers)) {
    const key = rawKey.toLowerCase();
    if (value === undefined) continue;
    if (key === "location") {
      hasLocation = true;
      rawLocation = value;
      continue;
    }
    if (!ALLOWED_RESPONSE_HEADERS.has(key) || hasControlChars(value)) {
      continue;
    }
    safe[key] = value;
  }

  if (hasLocation) {
    const safeLocation = safeDevelopmentRedirectLocation(rawLocation);
    if (!safeLocation) return null;
    safe.location = safeLocation;
  }

  return safe;
}
