import { lazy, type ComponentType } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import { GridContainer } from '@trussworks/react-uswds';
import { Layout } from './components/Layout';
import { Seo } from './components/Seo';
import type { APS_METADATA } from './content/page-metadata';
import Home from './pages/Home';

const Services = lazy(() => import('./pages/Services'));
const About = lazy(() => import('./pages/About'));
const Tools = lazy(() => import('./pages/Tools'));
// The tools are the same code as on grahamoneill.com. Each carries its rules and data, so each loads in
// its own chunk when a visitor opens it.
const TaxCreditsAndBenefitsScreening = lazy(() => import('./pages/tools/tax-credits-and-benefits-screening'));
const BenefitsByImmigrationStatus = lazy(() => import('./pages/tools/benefits-by-immigration-status'));
const MedicalExemptionFormChecker = lazy(() => import('./pages/tools/medical-exemption-form-checker'));
const PlainLanguagePublicBenefitsGlossary = lazy(() => import('./pages/tools/plain-language-public-benefits-glossary'));
const SourceChanges = lazy(() => import('./pages/tools/source-changes'));
const RulesApiGuide = lazy(() => import('./pages/tools/rules-api-guide'));
const Guides = lazy(() => import('./pages/Guides'));
const GuardrailsThatProtectAccess = lazy(() => import('./pages/guides/guardrails-that-protect-access'));
const AccessMetricsForAiTools = lazy(() => import('./pages/guides/access-metrics-for-ai-tools'));
const QuestionsToAskAnAiVendor = lazy(() => import('./pages/guides/questions-to-ask-an-ai-vendor'));
const ChecksToWriteIntoAVendorContract = lazy(() => import('./pages/guides/checks-to-write-into-a-vendor-contract'));
const RecipientSecurityVendorContinuityAndFairAi = lazy(() => import('./pages/guides/recipient-security-vendor-continuity-and-fair-ai'));
const SampleTestCasesForMissingWages = lazy(() => import('./pages/guides/sample-test-cases-for-missing-wages'));
const VerifyWhatTheRulesRequire = lazy(() => import('./pages/guides/verify-what-the-rules-require'));
const StateAccessOptions = lazy(() => import('./pages/guides/state-access-options'));
const PrworaFinalRuleOperationalReadiness = lazy(() => import('./pages/guides/prwora-final-rule-operational-readiness'));
const MedicaidCommunityEngagementOperationalReadiness = lazy(() => import('./pages/guides/medicaid-community-engagement-operational-readiness'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Accessibility = lazy(() => import('./pages/Accessibility'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));

type PublicPath = keyof typeof APS_METADATA.pages;

const pages = {
  '/': Home,
  '/services': Services,
  '/about': About,
  '/tools': Tools,
  '/tools/tax-credits-and-benefits-screening': TaxCreditsAndBenefitsScreening,
  '/tools/benefits-by-immigration-status': BenefitsByImmigrationStatus,
  '/tools/medical-exemption-form-checker': MedicalExemptionFormChecker,
  '/tools/plain-language-public-benefits-glossary': PlainLanguagePublicBenefitsGlossary,
  '/tools/source-changes': SourceChanges,
  '/tools/rules-api-guide': RulesApiGuide,
  '/guides': Guides,
  '/guides/guardrails-that-protect-access': GuardrailsThatProtectAccess,
  '/guides/access-metrics-for-ai-tools': AccessMetricsForAiTools,
  '/guides/questions-to-ask-an-ai-vendor': QuestionsToAskAnAiVendor,
  '/guides/checks-to-write-into-a-vendor-contract': ChecksToWriteIntoAVendorContract,
  '/guides/recipient-security-vendor-continuity-and-fair-ai': RecipientSecurityVendorContinuityAndFairAi,
  '/guides/sample-test-cases-for-missing-wages': SampleTestCasesForMissingWages,
  '/guides/verify-what-the-rules-require': VerifyWhatTheRulesRequire,
  '/guides/state-access-options': StateAccessOptions,
  '/guides/prwora-final-rule-operational-readiness': PrworaFinalRuleOperationalReadiness,
  '/guides/medicaid-community-engagement-operational-readiness': MedicaidCommunityEngagementOperationalReadiness,
  '/contact': Contact,
  '/privacy': Privacy,
  '/accessibility': Accessibility,
  '/terms': Terms,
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
