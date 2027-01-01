import type { SiteMetadata } from '../../../../lib/website-metadata/page-metadata.ts';
import { apsRouteSchema } from './route-schema.ts';

const SITE = 'Applied Policy Systems';

/** Search results cut a title near 75 characters, so a long page title goes without the site's name. */
const MAX_TITLE_LENGTH = 75;
function page(title: string, description: string) {
  const withSite = `${title} | ${SITE}`;
  return { title: withSite.length <= MAX_TITLE_LENGTH ? withSite : title, description };
}

const BASE_METADATA = {
  origin: 'https://appliedpolicysystems.com',
  siteName: SITE,
  imageAlt: 'Applied Policy Systems in navy, teal and gold, with its connected-cube mark.',
  pages: {
    '/': {
      title: `${SITE} | Tax filing and public-benefit systems`,
      description: 'We help agencies put new benefit and tax rules into practice, keep eligible people enrolled and pay benefits accurately, with every figure tied to its rule.',
    },
    '/services': page('Services', 'We map where benefit and tax cases stall, stay independent of vendors and write testable requirements your agency owns and verifies before work ships.'),
    '/about': page('About', 'We\'re a Philadelphia firm helping agencies deliver accurate benefits and tax credits through vendor-independent consulting, public tools and cited guides.'),
    '/tools': page('Tools', 'Use tax and benefits tools in your browser, visit the Free Tax Prep Roundtable, and explore VITA practice, policy, partner reporting and SNAP quality control.'),
    '/tools/tax-credits-and-benefits-screening': {
      ...page('Tax Help and Benefits in One Visit', 'One free tax site visit: a 2026 refund, 12-month refund asset exclusion, SNAP, Medicaid, CHIP, WIC, LIHEAP, school meals, Summer EBT and TANF checks.'),
      renderMode: 'interactive',
    },
    '/tools/cross-enrollment-pathway-planner': {
      ...page('Cross-Enrollment Pathway and Privacy Planner', 'Check tax privacy rules for cross-enrollment, model Medicaid ex parte renewal gains, compare conversion rates and track 2027 deadlines.'),
      renderMode: 'interactive',
    },
    '/tools/benefit-cliff-explorer': {
      ...page('Pay Raise and Benefit Change Calculator', 'SNAP and tax credits only (excludes Medicaid and child care): compare an hourly raise or extra shift against SNAP, federal tax credits and jurisdiction EITC.'),
      renderMode: 'interactive',
    },
    '/tools/denial-cure-and-fair-hearing-calculator': {
      ...page('SNAP and Medicaid Denial and Hearing Deadlines', 'Calculate SNAP and Medicaid aid-paid-pending, reopening and 90-day fair hearing deadlines, find alternative proof for common denials and print a request.'),
      renderMode: 'interactive',
    },
    '/tools/benefits-by-immigration-status': {
      ...page('Benefits by Immigration Status', 'Find the code on a green card, I-94 or work permit and see which of 19 federal programs it opens under H.R. 1 and T.D. 10064, linked to law.'),
      renderMode: 'interactive',
    },
    '/tools/plain-language-public-benefits-glossary': {
      ...page('Plain Language Benefits Glossary', 'Look up plain words for a benefits term with its rule, check a notice or screen for plain language, or check a text message for length and scam patterns.'),
      renderMode: 'interactive',
    },
    '/tools/medical-exemption-form-checker': {
      ...page('Medical Exemption Form Checker', 'See whether a person needs a SNAP or Medicaid medical exemption form, check a form against the federal work rules, and print a model form or short letter.'),
      renderMode: 'interactive',
    },
    '/tools/source-changes': page('Source changes', 'Every change to a source the tools cite, newest first, with the reason: moved links, archived copies of pages taken down, and rules that changed.'),
    '/tools/rules-api-guide': page('Rules API guide', 'How software can call our benefit and tax rules API: a first request, running a rule on facts, coverage, dated sources, limits and errors.'),
    '/guides': page('Guides', 'Cited guides for agencies on benefit and tax rules, vendor contracts, AI guardrails, verification and operational readiness, each linked to its rule.'),
    '/guides/guardrails-that-protect-access': page('Guardrails for AI in SNAP and Medicaid Eligibility', 'Where AI fits in SNAP and Medicaid eligibility work, and seven guardrails that keep eligible people enrolled, each tied to its federal rule.'),
    '/guides/access-metrics-for-ai-tools': page('Access Measures for AI Tools in Benefits Programs', 'Seven measures that show whether an AI tool in a benefits program keeps eligible people enrolled, with how to count each one.'),
    '/guides/questions-to-ask-an-ai-vendor': page('Questions for AI Vendors in SNAP and Medicaid', '14 questions an AI vendor should answer in writing before an agency buys a tool for SNAP or Medicaid, and the contract terms to require.'),
    '/guides/checks-to-write-into-a-vendor-contract': page('Vendor Contract Checks for SNAP and Medicaid Systems', 'Eight checks to test before you accept a SNAP or Medicaid eligibility system or call center, each with its federal rule, plus a one-page checklist.'),
    '/guides/recipient-security-vendor-continuity-and-fair-ai': page('Recipient-Side Security, Vendor Continuity, and Fair AI', '17 requirements to write into a benefits system contract, each with a test: safer sign-in, EBT card controls, outage plans and human review of AI.'),
    '/guides/sample-test-cases-for-missing-wages': page('Test Cases for Missing Wages in SNAP and Medicaid', '13 SNAP and Medicaid test cases with expected results that show why a blank wage box is not zero, with the math by hand and a one-page test sheet.'),
    '/guides/state-access-options': page('Jurisdiction Options in Public Benefits Programs', 'Choices and federal figures by jurisdiction in SNAP, Medicaid and CHIP, TANF, WIC and LIHEAP, each with its source. Quoted values show the exact words.'),
    '/guides/prwora-final-rule-operational-readiness': page('Agency Readiness for the PRWORA Refundable Credit Rule', 'What revenue and human services agencies need to do before Treasury\'s refundable credit rule (T.D. 10064) takes effect February 22, 2027.'),
    '/guides/medicaid-community-engagement-operational-readiness': page('Agency Readiness for Medicaid Community Engagement Rules', 'What Medicaid agencies need for the January 1, 2027 work requirement rule (42 CFR 435.550-435.563): exclusions, court orders and CMS hold harmless.'),
    '/guides/snap-fy2027-admin-match-and-error-rate-triage': page('SNAP FY 2027 Triage: Lowering Error Rates Under a 75 Percent Admin Share', 'Six low-cost SNAP changes ranked by caseworker hours and payment error rate, with what to verify first as the federal admin share falls to 25 percent.'),
    '/guides/verify-what-the-rules-require': page('Verification Requirements in SNAP and Medicaid', 'What SNAP and Medicaid require an agency to verify, the order to verify it in, and where automation and AI fit.'),
    '/contact': page('Contact', 'Tell us which benefit or tax service you run, where cases get stuck and what deadline your team faces. We reply by email to discuss scope.'),
    '/privacy': page('Privacy', 'What this site collects and how it is used, including contact messages sent by email and the status of the planned inbox cleanup.'),
    '/accessibility': page('Accessibility', 'How well this site works with a keyboard, a screen reader and larger text, the problems we know of, how it was tested and how to report a problem.'),
    '/terms': page('Terms', 'Terms for using the Applied Policy Systems website and its tools: general information only, and tool results are not benefit decisions.'),
  },
  notFound: page('Page not found', 'The page you requested could not be found. Return to Applied Policy Systems home.'),
} satisfies SiteMetadata;

export const APS_METADATA = {
  ...BASE_METADATA,
  structuredData: (route: string | null) => apsRouteSchema(BASE_METADATA, route),
} satisfies SiteMetadata;

