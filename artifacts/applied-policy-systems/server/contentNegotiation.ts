import type { SiteMetadata } from "../../../lib/website-metadata/page-metadata.ts";

/** Parses an RFC 9110 Accept quality parameter (`q=0..1`), returning 0 when invalid. */
function parseQuality(params: readonly string[]): number {
  for (const raw of params) {
    const trimmed = raw.trim().toLowerCase();
    if (!trimmed.startsWith("q=")) continue;
    const valueText = trimmed.slice(2).trim();
    if (valueText.length === 0) return 0;
    const parsed = Number(valueText);
    if (!Number.isFinite(parsed) || parsed < 0 || parsed > 1) return 0;
    return parsed;
  }
  return 1;
}

/**
 * Returns true when the Accept header explicitly requests `text/markdown` with a positive
 * quality value greater than or equal to HTML (`text/html` or `application/xhtml+xml`).
 */
export function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  let markdownQ = 0;
  let htmlQ = 0;

  for (const entry of acceptHeader.split(",")) {
    const parts = entry.split(";");
    const mediaRange = (parts[0] ?? "").trim().toLowerCase();
    if (!mediaRange) continue;
    const q = parseQuality(parts.slice(1));
    if (mediaRange === "text/markdown" || mediaRange === "text/x-markdown") {
      if (q > markdownQ) markdownQ = q;
    } else if (mediaRange === "text/html" || mediaRange === "application/xhtml+xml") {
      if (q > htmlQ) htmlQ = q;
    }
  }

  return markdownQ > 0 && markdownQ >= htmlQ;
}

/** Normalizes a request pathname into a canonical route key matching APS_METADATA.pages. */
export function normalizePublicRoute(pathname: string): string {
  const lowered = pathname.toLowerCase();
  let trimmed = lowered;
  while (trimmed.length > 1 && trimmed.endsWith("/")) {
    trimmed = trimmed.slice(0, -1);
  }
  if (trimmed === "" || trimmed === "/index.html") return "/";
  if (trimmed.endsWith(".html")) return trimmed.slice(0, -".html".length) || "/";
  return trimmed;
}

/** Maps a normalized public route to its prerendered Markdown mirror asset path. */
export function markdownAssetPath(route: string): string {
  return route === "/" ? "/md/index.md" : `/md${route}.md`;
}

/** Case-insensitively merges Vary header tokens while preserving first-seen casing. */
export function mergeVary(existing: string | null, tokens: readonly string[]): string {
  const result: string[] = [];
  const seen = new Set<string>();
  const add = (token: string) => {
    const cleaned = token.trim();
    if (!cleaned) return;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    result.push(cleaned);
  };
  if (existing) {
    for (const part of existing.split(",")) add(part);
  }
  for (const token of tokens) add(token);
  return result.join(", ");
}

/** Builds a concise Markdown fallback from page metadata when static assets are unavailable. */
export function fallbackMarkdownForRoute(route: string, site: SiteMetadata): string {
  const page = site.pages[route];
  if (!page) return notFoundMarkdown(site.origin);
  const heading = page.title.split(" | ")[0] ?? page.title;
  const canonicalUrl = new URL(route, site.origin).href;
  return [
    `# ${heading}`,
    "",
    `Source: ${canonicalUrl}`,
    `Guide index: ${site.origin}/llms.txt`,
    "",
    page.description,
    "",
    `- [All tools](${site.origin}/tools)`,
    `- [Agency guides](${site.origin}/guides)`,
    `- [XML Sitemap](${site.origin}/sitemap.xml)`,
    `- [Contact](${site.origin}/contact)`,
    "",
  ].join("\n");
}

/** Returns a safe, static Markdown 404 body pointing agents to site discovery links. */
export function notFoundMarkdown(origin: string): string {
  return [
    "# Page not found",
    "",
    "The requested page does not exist or has moved on Applied Policy Systems.",
    "",
    "## Helpful links",
    "",
    `- [Site guide for AI agents (llms.txt)](${origin}/llms.txt)`,
    `- [XML Sitemap](${origin}/sitemap.xml)`,
    `- [Home](${origin}/)`,
    `- [Services](${origin}/services)`,
    `- [Tools](${origin}/tools)`,
    `- [Guides](${origin}/guides)`,
    `- [Contact](${origin}/contact)`,
    "",
  ].join("\n");
}
