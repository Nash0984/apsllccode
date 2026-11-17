import { useEffect } from 'react';
import { SITE_NAME } from '@/data/site';

const SITE_ORIGIN = 'https://grahamoneill.com';
const SHARE_IMAGE = `${SITE_ORIGIN}/og-image.png`;

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/** Sets a unique title, description, Open Graph and robots tags for the current route. */
export function usePageMeta({
  title,
  description,
  home = false,
  noindex = false,
}: {
  title: string;
  description: string;
  home?: boolean;
  noindex?: boolean;
}) {
  useEffect(() => {
    const full = home ? SITE_NAME : `${title} | ${SITE_NAME}`;
    const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '');
    const currentPath = window.location.pathname;
    const routePath =
      basePath && (currentPath === basePath || currentPath.startsWith(`${basePath}/`))
        ? currentPath.slice(basePath.length) || '/'
        : currentPath;
    const canonicalUrl = new URL(routePath, SITE_ORIGIN).href;
    document.title = full;
    setCanonical(canonicalUrl);
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', full);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:image', SHARE_IMAGE);
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');
    setMeta(
      'property',
      'og:image:alt',
      'Graham O’Neill’s portfolio in a warm paper-and-rust color palette.',
    );
    setMeta('name', 'twitter:title', full);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:image', SHARE_IMAGE);
    setMeta('name', 'robots', noindex ? 'noindex' : 'index, follow');
  }, [title, description, home, noindex]);
}
