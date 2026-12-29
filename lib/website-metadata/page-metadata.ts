export type PageCopy = {
  title: string;
  description: string;
  renderMode?: 'static' | 'interactive';
};

export type SiteMetadata = {
  origin: string;
  imageAlt: string;
  siteName?: string;
  pages: Readonly<Record<string, PageCopy>>;
  notFound: PageCopy;
  structuredData?: (route: string | null) => Record<string, unknown> | null;
};

type HeadTag = readonly [attribute: 'name' | 'property' | 'rel', key: string, value: string];

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function pageMetadata(site: SiteMetadata, route: string | null) {
  const page = route === null ? site.notFound : site.pages[route];
  if (!page) throw new Error(`No page metadata for ${route}`);

  const image = new URL('/og-image.png', site.origin).href;
  const tags: HeadTag[] = [
    ['name', 'description', page.description],
    ['name', 'robots', route === null ? 'noindex' : 'index, follow'],
    ['property', 'og:title', page.title],
    ['property', 'og:description', page.description],
    ['property', 'og:type', 'website'],
    ['property', 'og:image', image],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', site.imageAlt],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', page.title],
    ['name', 'twitter:description', page.description],
    ['name', 'twitter:image', image],
  ];
  if (site.siteName) tags.push(['property', 'og:site_name', site.siteName]);
  if (route !== null) {
    const url = new URL(route, site.origin).href;
    tags.push(['property', 'og:url', url], ['rel', 'canonical', url]);
  }
  return { title: page.title, tags };
}

export function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function renderPageMetadata(site: SiteMetadata, route: string | null) {
  const { title, tags } = pageMetadata(site, route);
  const schema = site.structuredData?.(route) ?? null;
  const lines = [
    `<title>${escapeHtml(title)}</title>`,
    ...tags.map(([attribute, key, value]) => attribute === 'rel'
      ? `<link rel="${key}" href="${escapeHtml(value)}" />`
      : `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`),
  ];
  if (schema) {
    lines.push(`<script type="application/ld+json" data-route-schema="true">${serializeJsonLd(schema)}</script>`);
  }
  return lines.join('\n    ');
}

export function applyPageMetadata(head: HTMLHeadElement, site: SiteMetadata, route: string | null) {
  const { title, tags } = pageMetadata(site, route);
  head.ownerDocument.title = title;

  if (route === null) {
    head.querySelectorAll('link[rel="canonical"], meta[property="og:url"]').forEach((tag) => tag.remove());
  }
  for (const [attribute, key, value] of tags) {
    const isLink = attribute === 'rel';
    const element = isLink ? 'link' : 'meta';
    const tag = head.querySelector(`${element}[${attribute}="${key}"]`)
      ?? head.ownerDocument.createElement(element);
    tag.setAttribute(attribute, key);
    tag.setAttribute(isLink ? 'href' : 'content', value);
    if (!tag.parentNode) head.append(tag);
  }

  const schema = site.structuredData?.(route) ?? null;
  const existing = head.querySelector('script[data-route-schema="true"]');
  if (!schema) {
    existing?.remove();
    return;
  }
  const script = existing ?? head.ownerDocument.createElement('script');
  script.setAttribute('type', 'application/ld+json');
  script.setAttribute('data-route-schema', 'true');
  script.textContent = serializeJsonLd(schema);
  if (!script.parentNode) head.append(script);
}
