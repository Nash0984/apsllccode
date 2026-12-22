const pagesOrigin = "http://127.0.0.1:5001";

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
  const forwarded = { ...headers, host: "127.0.0.1:5001" };
  delete forwarded.forwarded;
  delete forwarded["x-forwarded-host"];
  delete forwarded["x-forwarded-port"];
  delete forwarded["x-forwarded-proto"];
  return forwarded;
}

export function safeDevelopmentPagesResponseHeaders(headers) {
  if (headers.location === undefined) return headers;
  if (typeof headers.location !== "string" || !headers.location.trim()) return null;

  try {
    const location = new URL(headers.location, pagesOrigin);
    if (location.origin !== pagesOrigin) return null;
    return {
      ...headers,
      location: `${location.pathname}${location.search}${location.hash}`,
    };
  } catch {
    return null;
  }
}
