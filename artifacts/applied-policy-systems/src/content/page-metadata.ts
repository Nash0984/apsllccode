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
    '/about': page('About', 'We draw on experience in public benefits and free tax help. Meet our founder, Graham O’Neill, and see the work behind each service.'),
    '/tools': page('Tools', 'Run our code on fictional SNAP and tax cases. Every figure shows the rule and citation behind it.'),
    '/tools/snap-payment-accuracy-review': page('SNAP payment accuracy review', 'Work a sample SNAP case on the federal QC computation sheet: enter the verified pay and see whether the error counts toward the payment error rate.'),
    '/tools/tax-credits-and-benefits-screening': page('Tax credits and benefits screening', 'Work a family’s return the way a free tax site does: their tax credits, a refund that does not count against benefits, and a SNAP screen with their yes.'),
    '/contact': page('Contact', 'Tell us what your service needs to do, where people get stuck and what decision or deadline your team faces.'),
    '/privacy': page('Privacy', 'What information this website collects and how it is used.'),
    '/terms': page('Terms', 'Terms for using the Applied Policy Systems website and its tools.'),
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
} satisfies Readonly<Record<string, keyof typeof APS_METADATA.pages>>;
