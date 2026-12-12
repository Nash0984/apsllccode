import { Link } from 'react-router-dom';
import { GridContainer } from '@trussworks/react-uswds';
import { GUIDES, GUIDES_CHECKED_ON, guidePath } from '../content/guides';
import { BackToTop } from '../components/back-to-top';

export default function Guides() {
  return (
    <>
      <section className="site-page-head" aria-labelledby="guides-title">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark">Guides</p>
          <h1 id="guides-title" className="font-heading-2xl margin-top-1">
            Guides to AI in SNAP and Medicaid
          </h1>
          <p className="usa-intro measure-5">
            Short guides for agencies deciding where AI fits in eligibility work, how to buy it and how to tell whether
            it keeps eligible people enrolled. One reference guide lists the choices each jurisdiction makes in the
            programs.
          </p>
          <p className="measure-5 margin-bottom-0">
            Each point links to the federal rule behind it. We checked every rule against its source on{' '}
            {GUIDES_CHECKED_ON}.
          </p>
        </GridContainer>
      </section>
      <GridContainer className="padding-y-6">
        <ul className="usa-list usa-list--unstyled" aria-label="Guides">
          {GUIDES.map((item) => (
            <li key={item.slug} className="border-top-1px border-base-lighter padding-y-3">
              <h2 className="font-heading-lg margin-0">
                <Link className="usa-link" to={guidePath(item.slug)}>{item.title}</Link>
              </h2>
              <p className="margin-top-1 margin-bottom-0 measure-5">{item.summary}</p>
              <p className="margin-top-1 margin-bottom-0 text-base-dark">
                <strong>For:</strong> {item.forWhom}
              </p>
            </li>
          ))}
        </ul>
        <p className="margin-top-4">
          <Link className="usa-button" to="/contact">
            Talk about your project
          </Link>
        </p>
      </GridContainer>
      <GridContainer>
        <BackToTop />
      </GridContainer>
    </>
  );
}
