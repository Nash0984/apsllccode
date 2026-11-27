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
    '/services': page('Services', 'We map where a case stalls, write requirements your vendor can build and you can check, and build working software tied to the rule.'),
    '/about': page('About', 'We draw on experience in public benefits and free tax help. Meet our founder, Graham O’Neill, and see the work behind each service.'),
    '/tools': page('Tools', 'Run our rules engine on sample cases. Every answer cites its rule, and a person confirms the facts first.'),
    '/tools/work-hours-and-income-check': page('Work hours and income check', 'Check a fictional person’s pay and hours against the SNAP time limit and the Medicaid work rule, month by month, with a citation on every step.'),
    '/demos': page('Demos: sample workflows and AI experiments', 'Try our fictional SNAP income and quality-control workflows, or explore separate AI drafts that don’t make program decisions.'),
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
  '/prototypes': '/demos',
  '/field': '/demos',
} satisfies Readonly<Record<string, keyof typeof APS_METADATA.pages>>;
