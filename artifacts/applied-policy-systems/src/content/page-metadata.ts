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
      description: 'We help public-service teams map how people get help, write requirements tied to policy and test selected rules before a build.',
    },
    '/services': page('Services', 'We map service handoffs, write requirements tied to policy and build small prototypes. See what each engagement can deliver.'),
    '/about': page('About', 'We draw on experience in benefits access, free tax preparation and public administration. Meet our founder and see how we work.'),
    '/demos': page('Demos: sample workflows and AI experiments', 'Try our fictional SNAP income and quality-control workflows, or explore separate AI drafts that don’t make program decisions.'),
    '/contact': page('Contact', 'Tell us what your service needs to do, where people get stuck and what decision or deadline your team faces.'),
    '/privacy': page('Privacy', 'What information this website collects and how it is used.'),
    '/terms': page('Terms', 'Terms for using the Applied Policy Systems website and its demos.'),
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
