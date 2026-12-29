import type { SiteMetadata } from '../../../../lib/website-metadata/page-metadata.ts';

function stripSiteSuffix(title: string): string {
  return title.split(' | ')[0];
}

function publisher(site: Omit<SiteMetadata, 'structuredData'>) {
  return {
    '@type': 'Organization',
    name: site.siteName ?? 'Applied Policy Systems',
    url: `${site.origin}/`,
  };
}

function breadcrumb(origin: string, items: readonly (readonly [name: string, path: string])[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: new URL(path, origin).href,
    })),
  };
}

/** Builds per-route Schema.org JSON-LD synchronized between prerendered HTML and SPA navigation. */
export function apsRouteSchema(
  site: Omit<SiteMetadata, 'structuredData'>,
  route: string | null,
): Record<string, unknown> | null {
  if (route === null) return null;
  const page = site.pages[route];
  if (!page) return null;

  const url = new URL(route, site.origin).href;
  const headline = stripSiteSuffix(page.title);
  const org = publisher(site);

  if (route === '/') {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: site.siteName ?? 'Applied Policy Systems',
      url,
      description: page.description,
      inLanguage: 'en-US',
      publisher: org,
    };
  }

  if (route.startsWith('/guides/')) {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumb(site.origin, [['Home', '/'], ['Guides', '/guides'], [headline, route]]),
        {
          '@type': 'TechArticle',
          headline,
          description: page.description,
          url,
          inLanguage: 'en-US',
          author: org,
          publisher: org,
        },
      ],
    };
  }

  if (page.renderMode === 'interactive') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumb(site.origin, [['Home', '/'], ['Tools', '/tools'], [headline, route]]),
        {
          '@type': 'WebApplication',
          name: headline,
          description: page.description,
          url,
          applicationCategory: 'GovernmentApplication',
          operatingSystem: 'Any',
          isAccessibleForFree: true,
          inLanguage: 'en-US',
          provider: org,
        },
      ],
    };
  }

  if (route === '/tools/source-changes' || route === '/tools/rules-api-guide') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumb(site.origin, [['Home', '/'], ['Tools', '/tools'], [headline, route]]),
        {
          '@type': 'TechArticle',
          headline,
          description: page.description,
          url,
          inLanguage: 'en-US',
          author: org,
          publisher: org,
        },
      ],
    };
  }

  if (route === '/contact') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumb(site.origin, [['Home', '/'], [headline, route]]),
        {
          '@type': 'ContactPage',
          name: headline,
          description: page.description,
          url,
          inLanguage: 'en-US',
        },
      ],
    };
  }

  if (route === '/about') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumb(site.origin, [['Home', '/'], [headline, route]]),
        {
          '@type': 'AboutPage',
          name: headline,
          description: page.description,
          url,
          inLanguage: 'en-US',
        },
      ],
    };
  }

  if (route === '/tools' || route === '/guides') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumb(site.origin, [['Home', '/'], [headline, route]]),
        {
          '@type': 'CollectionPage',
          name: headline,
          description: page.description,
          url,
          inLanguage: 'en-US',
        },
      ],
    };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumb(site.origin, [['Home', '/'], [headline, route]]),
      {
        '@type': 'WebPage',
        name: headline,
        description: page.description,
        url,
        inLanguage: 'en-US',
      },
    ],
  };
}
