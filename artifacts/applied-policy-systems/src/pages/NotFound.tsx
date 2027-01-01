import { Link } from 'react-router';
import { GridContainer } from '@trussworks/react-uswds';
import { CONTACT_EMAIL } from '../components/Layout';

export default function NotFound() {
  return (
    <>
      <section className="site-page-head">
        <GridContainer>
          <h1>Page not found</h1>
          <p className="usa-intro">That page doesn't exist or has moved.</p>
        </GridContainer>
      </section>
      <GridContainer className="padding-y-6">
      <Link className="usa-button" to="/">
        Go to the home page
      </Link>
      <nav aria-label="Helpful pages" className="margin-top-4">
        <h2 className="font-heading-md margin-top-0">Where you can go next</h2>
        <ul className="site-notfound-grid">
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/tools">Tools</Link></li>
          <li><Link to="/guides">Guides</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
      <p className="margin-top-3">
        If you followed a broken link, email{' '}
        <a className="usa-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      </GridContainer>
    </>
  );
}
