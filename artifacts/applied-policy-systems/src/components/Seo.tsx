import { Helmet } from 'react-helmet-async';

const SITE = 'Applied Policy Systems';
const SOCIAL_IMAGE = 'https://appliedpolicysystems.com/og-image.png';

/** Sets the page title, description and canonical URL. */
export function Seo({ title, description, path }: { title?: string; description: string; path: string }) {
  const fullTitle = title ? `${title} | ${SITE}` : `${SITE} | Tax filing and public-benefit systems`;
  const url = `https://appliedpolicysystems.com${path}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={SOCIAL_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="Applied Policy Systems in navy, teal and gold, with its connected-cube mark."
      />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SOCIAL_IMAGE} />
    </Helmet>
  );
}
