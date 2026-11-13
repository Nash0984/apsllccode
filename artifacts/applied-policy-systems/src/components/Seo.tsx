import { Helmet } from 'react-helmet-async';

const SITE = 'Applied Policy Systems';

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
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
