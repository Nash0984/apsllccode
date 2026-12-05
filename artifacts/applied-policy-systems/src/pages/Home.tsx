import { Link } from 'react-router-dom';
import { GridContainer } from '@trussworks/react-uswds';
import { ServiceIcon } from '../components/ServiceIcon';
import { SERVICES } from '../content/services';

export default function Home() {
  return (
    <>
      <section className="site-hero" aria-labelledby="hero-title">
        <GridContainer>
          <div className="tablet-lg:grid-col-9">
            <p className="site-eyebrow">For agencies and the partners who build their services</p>
            <h1 id="hero-title" className="site-hero__title">
              We help agencies put new benefit and tax rules into practice.
            </h1>
            <p className="site-hero__lede">
              Benefit and tax rules keep changing: a new work requirement, a new deduction limit, a new tax form.
              Each change lands on a form, a caseworker’s checklist and the system staff use. We work on all three.
            </p>
            <div className="site-hero__actions">
              <Link className="usa-button usa-button--secondary usa-button--big" to="/contact">
                Talk about your project
              </Link>
              <Link className="usa-button usa-button--outline usa-button--inverse usa-button--big" to="/services">
                See how we help
              </Link>
            </div>
          </div>
        </GridContainer>
      </section>

      <section className="padding-y-8" aria-labelledby="services-title">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark">Services</p>
          <h2 id="services-title" className="font-heading-xl margin-top-1">
            What we work on
          </h2>
          <ul className="site-cards" aria-label="Services">
            {SERVICES.map((service) => (
              <li key={service.id} className="site-card">
                <ServiceIcon name={service.icon} />
                <h3 className="font-heading-md margin-top-2 margin-bottom-1">
                  <Link className="usa-link" to={`/services#${service.id}`}>{service.title}</Link>
                </h3>
                <p className="margin-y-0">{service.summary}</p>
              </li>
            ))}
          </ul>
        </GridContainer>
      </section>

      <section className="padding-y-8" aria-labelledby="process-title">
        <GridContainer>
          <div className="grid-row grid-gap-lg">
            <div className="tablet-lg:grid-col-5">
              <p className="site-eyebrow site-eyebrow--dark">How we work</p>
              <h2 id="process-title" className="font-heading-xl margin-top-1">
                Follow the rule through the service
              </h2>
              <p className="font-body-md">
                We start with one place people get stuck, such as a filing referral that goes cold or a benefits
                application staff send back for missing evidence.
              </p>
            </div>
            <div className="tablet-lg:grid-col-7">
              <ol className="usa-process-list">
                <li className="usa-process-list__item">
                  <h3 className="usa-process-list__heading">Find where the case stalls</h3>
                  <p className="margin-top-05">We trace what the applicant, staff and software each do, and where the case stops.</p>
                </li>
                <li className="usa-process-list__item">
                  <h3 className="usa-process-list__heading">Write the requirements and the tests together</h3>
                  <p className="margin-top-05">Policy staff check how we read the rule. Engineers check that the system applies it.</p>
                </li>
                <li className="usa-process-list__item">
                  <h3 className="usa-process-list__heading">Run sample cases and flag what needs a decision</h3>
                  <p className="margin-top-05">
                    We compare expected and observed results and flag what still needs a program decision.
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </GridContainer>
      </section>

      <section className="site-cta padding-y-6" aria-labelledby="cta-title">
        <GridContainer>
          <div className="grid-row grid-gap flex-align-center">
            <div className="tablet-lg:grid-col-8">
              <h2 id="cta-title" className="font-heading-lg margin-0">
                What needs to work differently?
              </h2>
            </div>
            <div className="tablet-lg:grid-col-4 tablet-lg:text-right margin-top-2 tablet-lg:margin-top-0">
              <Link className="usa-button usa-button--big" to="/contact">
                Talk about your project
              </Link>
            </div>
          </div>
        </GridContainer>
      </section>
    </>
  );
}
