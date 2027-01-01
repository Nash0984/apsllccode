import { APS_METADATA } from './page-metadata.ts';

export interface BreadcrumbItem {
  label: string;
  to: string;
}

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed || '/';
}

function pageLabel(pathname: string): string | null {
  const entry = APS_METADATA.pages[pathname as keyof typeof APS_METADATA.pages];
  if (!entry) return null;
  return entry.title.split(' | ')[0];
}

/**
 * Returns breadcrumb items for interior tool and guide routes, matching the
 * Schema.org BreadcrumbList in route-schema.ts. Returns null on top-level
 * pages and unknown routes.
 */
export function getBreadcrumbs(pathname: string): readonly BreadcrumbItem[] | null {
  const route = normalizePath(pathname);

  if (route.startsWith('/tools/')) {
    const label = pageLabel(route);
    if (!label) return null;
    return [
      { label: 'Home', to: '/' },
      { label: 'Tools', to: '/tools' },
      { label, to: route },
    ];
  }

  if (route.startsWith('/guides/')) {
    const label = pageLabel(route);
    if (!label) return null;
    return [
      { label: 'Home', to: '/' },
      { label: 'Guides', to: '/guides' },
      { label, to: route },
    ];
  }

  return null;
}
