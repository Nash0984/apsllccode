import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { GridContainer } from '@trussworks/react-uswds';

export default function NotFound() {
  return (
    <GridContainer className="padding-y-6">
      <Helmet>
        <title>Page not found | Applied Policy Systems</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <h1 className="font-heading-2xl margin-top-0">Page not found</h1>
      <p className="usa-intro">That page does not exist or has moved.</p>
      <Link className="usa-button" to="/">
        Go to the home page
      </Link>
    </GridContainer>
  );
}
