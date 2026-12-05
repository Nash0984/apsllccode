import type { SiteMetadata } from '../../../../lib/website-metadata/page-metadata.ts';

const SITE = 'Applied Policy Systems';

function page(title: string, description: string) {
  return { title: `${title} | ${SITE}`, description };
}

export const APS_METADATA = {
  origin: 'https://appliedpolicysystems.com',
  siteName: SITE,
  imageAlt: 'Applied Policy Systems in navy, teal and gold, with its connected-cube mark.',
  pages: {
    '/': {
      title: `${SITE} | Tax filing and public-benefit systems`,
      description: 'We help agencies put new benefit and tax rules into practice, with every figure tied to the rule behind it.',
    },
    '/services': page('Services', 'We map where a case stalls and write requirements your vendor can build and you can check.'),
    '/about': page('About', 'We’re a Philadelphia firm that helps agencies put benefit and tax rules into practice. See our services, tools and guides, and who leads the firm.'),
    '/tools': page('Tools', 'Run the tax credits and SNAP screening, find benefits by immigration status, check exemption forms, look up plain benefits terms, and open SNAP QC software.'),
    '/tools/tax-credits-and-benefits-screening': page('Tax credits and SNAP screening', 'Set a household and see who counts for each 2026 tax credit, why the refund does not count against benefits, and a SNAP screen, each line linked to its source.'),
    '/tools/benefits-by-immigration-status': page('Benefits by immigration status', 'Find the code on a green card, I-94 or work permit and see which of 18 federal programs it opens since H.R. 1, each answer linked to its law.'),
    '/tools/plain-language-public-benefits-glossary': page('Plain language benefits glossary', 'Find the plain words for a public benefits term and the rule behind it, or check a notice or screen for plain language, each term linked to its source.'),
    '/tools/snap-medical-exemption-form-checker': page('Medical exemption form checker', 'See whether a person needs a SNAP or Medicaid medical exemption form, check a form against the federal work rules, and print a model form or short letter.'),
    '/guides': page('Guides', 'Guides for agencies on AI in SNAP and Medicaid: guardrails, access measures, vendor questions and verification, each point linked to its federal rule.'),
    '/guides/guardrails-that-protect-access': page('Guardrails that protect access', 'Where AI fits in SNAP and Medicaid eligibility work, and seven guardrails that keep eligible people enrolled, each tied to its federal rule.'),
    '/guides/access-metrics-for-ai-tools': page('Access metrics for AI tools', 'Seven measures that show whether an AI tool in a benefits program keeps eligible people enrolled, with how to count each one.'),
    '/guides/questions-to-ask-an-ai-vendor': page('Questions to ask an AI vendor', '14 questions an AI vendor should answer in writing before an agency buys a tool for SNAP or Medicaid, and the contract terms to require.'),
    '/guides/state-access-options': page('Jurisdiction choices in public benefits', 'Which choices and federal figures each jurisdiction has in SNAP, Medicaid and CHIP, TANF, WIC and LIHEAP, listed with the exact words of the official source.'),
    '/guides/verify-what-the-rules-require': page('Verify what the rules require', 'What SNAP and Medicaid require an agency to verify, the order to verify it in, and where automation and AI fit.'),
    '/contact': page('Contact', 'Tell us what your service needs to do, where people get stuck and what decision or deadline your team faces.'),
    '/privacy': page('Privacy', 'What information this website collects and how it is used: no tracking cookies, and contact form email kept for up to 90 days, then deleted.'),
    '/terms': page('Terms', 'Terms for using the Applied Policy Systems website and its tools: general information only, and tool results are not benefit decisions.'),
  },
  notFound: page('Page not found', 'The page you requested could not be found. Return to Applied Policy Systems home.'),
} satisfies SiteMetadata;

/** Older public paths go to their current equivalents. */
export const REDIRECTS = {
  '/capabilities': '/services',
  '/capabilities/*': '/services',
  '/expertise': '/services',
  '/research': '/',
  '/research/*': '/',
  '/insights': '/',
  '/prototypes': '/tools',
  '/field': '/tools',
  '/demos': '/tools',
  '/tools/work-hours-and-income-check': '/tools',
  // The payment accuracy review gave way to the SNAP quality control software on the Tools page (Dec 1, 2026).
  '/tools/snap-payment-accuracy-review': '/tools',
} satisfies Readonly<Record<string, keyof typeof APS_METADATA.pages>>;
