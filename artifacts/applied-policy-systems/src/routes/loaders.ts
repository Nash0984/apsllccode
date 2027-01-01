import type { ComponentType } from 'react';
import type { APS_METADATA } from '../content/page-metadata';

export type PublicPath = keyof typeof APS_METADATA.pages;
export type LazyPublicPath = Exclude<PublicPath, '/'>;
export type PageLoader = () => Promise<{ default: ComponentType }>;

/**
 * Lazy route module loaders shared between React.lazy in App.tsx and intent-based
 * prefetching in Layout.tsx. Home stays eagerly loaded in App.tsx.
 */
export const ROUTE_LOADERS = {
  '/services': () => import('../pages/Services'),
  '/about': () => import('../pages/About'),
  '/tools': () => import('../pages/Tools'),
  // The tools are the same code as on grahamoneill.com. Each carries its rules and data, so each loads in
  // its own chunk when a visitor opens it.
  '/tools/tax-credits-and-benefits-screening': () => import('../pages/tools/tax-credits-and-benefits-screening'),
  '/tools/cross-enrollment-pathway-planner': () => import('../pages/tools/cross-enrollment-pathway-planner'),
  '/tools/benefit-cliff-explorer': () => import('../pages/tools/benefit-cliff-explorer'),
  '/tools/benefits-by-immigration-status': () => import('../pages/tools/benefits-by-immigration-status'),
  '/tools/medical-exemption-form-checker': () => import('../pages/tools/medical-exemption-form-checker'),
  '/tools/denial-cure-and-fair-hearing-calculator': () => import('../pages/tools/denial-cure-and-fair-hearing-calculator'),
  '/tools/plain-language-public-benefits-glossary': () => import('../pages/tools/plain-language-public-benefits-glossary'),
  '/tools/source-changes': () => import('../pages/tools/source-changes'),
  '/tools/rules-api-guide': () => import('../pages/tools/rules-api-guide'),
  '/guides': () => import('../pages/Guides'),
  '/guides/guardrails-that-protect-access': () => import('../pages/guides/guardrails-that-protect-access'),
  '/guides/access-metrics-for-ai-tools': () => import('../pages/guides/access-metrics-for-ai-tools'),
  '/guides/questions-to-ask-an-ai-vendor': () => import('../pages/guides/questions-to-ask-an-ai-vendor'),
  '/guides/checks-to-write-into-a-vendor-contract': () => import('../pages/guides/checks-to-write-into-a-vendor-contract'),
  '/guides/recipient-security-vendor-continuity-and-fair-ai': () => import('../pages/guides/recipient-security-vendor-continuity-and-fair-ai'),
  '/guides/sample-test-cases-for-missing-wages': () => import('../pages/guides/sample-test-cases-for-missing-wages'),
  '/guides/verify-what-the-rules-require': () => import('../pages/guides/verify-what-the-rules-require'),
  '/guides/snap-fy2027-admin-match-and-error-rate-triage': () => import('../pages/guides/snap-fy2027-admin-match-and-error-rate-triage'),
  '/guides/state-access-options': () => import('../pages/guides/state-access-options'),
  '/guides/prwora-final-rule-operational-readiness': () => import('../pages/guides/prwora-final-rule-operational-readiness'),
  '/guides/medicaid-community-engagement-operational-readiness': () => import('../pages/guides/medicaid-community-engagement-operational-readiness'),
  '/contact': () => import('../pages/Contact'),
  '/privacy': () => import('../pages/Privacy'),
  '/accessibility': () => import('../pages/Accessibility'),
  '/terms': () => import('../pages/Terms'),
} satisfies Record<LazyPublicPath, PageLoader>;

export const NOT_FOUND_LOADER: PageLoader = () => import('../pages/NotFound');

const prefetched = new Set<string>();

/** Prefetches a lazy route chunk once on hover or focus intent. */
export function prefetchRoute(path: string): void {
  if (prefetched.has(path) || !Object.hasOwn(ROUTE_LOADERS, path)) return;
  prefetched.add(path);
  const loader = ROUTE_LOADERS[path as LazyPublicPath];
  void loader().catch(() => {
    prefetched.delete(path);
  });
}
