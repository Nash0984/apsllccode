import { Link } from 'react-router';
import { GridContainer } from '@trussworks/react-uswds';
import { GUIDES, guidePath } from '../content/guides';
import { BackToTop } from '../components/back-to-top';

export default function Guides() {
  return (
    <>
      <section className="site-page-head" aria-labelledby="guides-title">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark">Guides</p>
          <h1 id="guides-title" className="font-heading-2xl margin-top-1">
            Guides for benefits and tax agencies
          </h1>
          <p className="usa-intro measure-5">
            Short guides for agencies deciding where AI fits in eligibility work, how to buy it and how to tell whether
            it keeps eligible people enrolled. Others cover what to put in a vendor contract, how to protect people's
            accounts and keep claims moving in an outage, verification order, test cases for missing wages, the choices
            each jurisdiction makes across benefit programs, PRWORA refundable tax credit readiness and Medicaid
            community engagement operational readiness.
          </p>
          <p className="measure-5 margin-bottom-0">
            Each point links to the rule or source behind it, and each guide gives the day we checked them.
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
