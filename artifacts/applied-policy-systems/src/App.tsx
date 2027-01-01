import { lazy, type ComponentType } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import { GridContainer } from '@trussworks/react-uswds';
import { Layout } from './components/Layout';
import { Seo } from './components/Seo';
import Home from './pages/Home';
import { NOT_FOUND_LOADER, ROUTE_LOADERS, type PublicPath } from './routes/loaders';

const NotFound = lazy(NOT_FOUND_LOADER);

const pages = {
  '/': Home,
  '/services': lazy(ROUTE_LOADERS['/services']),
  '/about': lazy(ROUTE_LOADERS['/about']),
  '/tools': lazy(ROUTE_LOADERS['/tools']),
  '/tools/tax-credits-and-benefits-screening': lazy(ROUTE_LOADERS['/tools/tax-credits-and-benefits-screening']),
  '/tools/benefit-cliff-explorer': lazy(ROUTE_LOADERS['/tools/benefit-cliff-explorer']),
  '/tools/cross-enrollment-pathway-planner': lazy(ROUTE_LOADERS['/tools/cross-enrollment-pathway-planner']),
  '/tools/benefits-by-immigration-status': lazy(ROUTE_LOADERS['/tools/benefits-by-immigration-status']),
  '/tools/medical-exemption-form-checker': lazy(ROUTE_LOADERS['/tools/medical-exemption-form-checker']),
  '/tools/denial-cure-and-fair-hearing-calculator': lazy(ROUTE_LOADERS['/tools/denial-cure-and-fair-hearing-calculator']),
  '/tools/plain-language-public-benefits-glossary': lazy(ROUTE_LOADERS['/tools/plain-language-public-benefits-glossary']),
  '/tools/source-changes': lazy(ROUTE_LOADERS['/tools/source-changes']),
  '/tools/rules-api-guide': lazy(ROUTE_LOADERS['/tools/rules-api-guide']),
  '/guides': lazy(ROUTE_LOADERS['/guides']),
  '/guides/guardrails-that-protect-access': lazy(ROUTE_LOADERS['/guides/guardrails-that-protect-access']),
  '/guides/access-metrics-for-ai-tools': lazy(ROUTE_LOADERS['/guides/access-metrics-for-ai-tools']),
  '/guides/questions-to-ask-an-ai-vendor': lazy(ROUTE_LOADERS['/guides/questions-to-ask-an-ai-vendor']),
  '/guides/checks-to-write-into-a-vendor-contract': lazy(ROUTE_LOADERS['/guides/checks-to-write-into-a-vendor-contract']),
  '/guides/recipient-security-vendor-continuity-and-fair-ai': lazy(ROUTE_LOADERS['/guides/recipient-security-vendor-continuity-and-fair-ai']),
  '/guides/sample-test-cases-for-missing-wages': lazy(ROUTE_LOADERS['/guides/sample-test-cases-for-missing-wages']),
  '/guides/verify-what-the-rules-require': lazy(ROUTE_LOADERS['/guides/verify-what-the-rules-require']),
  '/guides/snap-fy2027-admin-match-and-error-rate-triage': lazy(ROUTE_LOADERS['/guides/snap-fy2027-admin-match-and-error-rate-triage']),
  '/guides/state-access-options': lazy(ROUTE_LOADERS['/guides/state-access-options']),
  '/guides/prwora-final-rule-operational-readiness': lazy(ROUTE_LOADERS['/guides/prwora-final-rule-operational-readiness']),
  '/guides/medicaid-community-engagement-operational-readiness': lazy(ROUTE_LOADERS['/guides/medicaid-community-engagement-operational-readiness']),
  '/contact': lazy(ROUTE_LOADERS['/contact']),
  '/privacy': lazy(ROUTE_LOADERS['/privacy']),
  '/accessibility': lazy(ROUTE_LOADERS['/accessibility']),
  '/terms': lazy(ROUTE_LOADERS['/terms']),
} satisfies Record<PublicPath, ComponentType>;

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<><Seo path="/" /><Home /></>} />
          {(Object.keys(pages) as PublicPath[]).filter((path) => path !== '/').map((path) => {
            const Page = pages[path];
            // A tool page fills the site's content column, as it does on grahamoneill.com.
            const page = path.startsWith('/tools/') ? <GridContainer><Page /></GridContainer> : <Page />;
            return <Route key={path} path={path.slice(1)} element={<><Seo path={path} />{page}</>} />;
          })}
          <Route path="*" element={<><Seo path={null} /><NotFound /></>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
