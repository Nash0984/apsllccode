import { Link } from 'react-router-dom';
import { GridContainer } from '@trussworks/react-uswds';
import { Seo } from '../components/Seo';
import { ServiceIcon } from '../components/ServiceIcon';
import { SERVICES } from '../content/services';

/** Every other service section gets a light background, so sections read as separate bands. */
const isShadedBand = (index: number) => index % 2 === 1;

export default function Services() {
  return (
    <>
      <section className="site-page-head" aria-labelledby="services-title">
        <GridContainer>
          <Seo
            title="Services"
            description="We map service handoffs, write requirements tied to policy and build small prototypes. See what each engagement can deliver."
            path="/services"
          />
          <p className="site-eyebrow site-eyebrow--dark">Services</p>
          <h1 id="services-title" className="font-heading-2xl margin-top-1">
            Choose what your team needs to review or build
          </h1>
          <p className="usa-intro measure-5">
            You might need to redesign a referral, prepare requirements for a vendor or see whether a rule works
            in software. Start with the decision your team needs to make and what would help it make that decision.
          </p>
          <p className="measure-5">
            We agree on which rules, handoffs and sample cases to cover, who will review the work and what’s
            outside the engagement.
          </p>
          <nav aria-label="Services on this page">
            <ul className="site-jumplinks">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a className="usa-link" href={`#${service.id}`}>
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </GridContainer>
      </section>

      {SERVICES.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`padding-y-8${isShadedBand(index) ? ' bg-base-lightest' : ''}`}
          aria-labelledby={`${service.id}-title`}
        >
          <GridContainer>
            <div className="grid-row grid-gap-lg">
              <div className="tablet-lg:grid-col-5">
                <ServiceIcon name={service.icon} />
                <h2 id={`${service.id}-title`} className="font-heading-xl margin-top-2">
                  {service.title}
                </h2>
                <p className="font-body-md">{service.summary}</p>
                <p className="text-base-dark">
                  <strong>For:</strong> {service.forWhom}
                </p>
              </div>
              <div className="tablet-lg:grid-col-7">
                <h3 className="font-heading-md margin-top-0">What we do</h3>
                <ul className="usa-list">
                  {service.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <h3 className="font-heading-md">What you get</h3>
                <ul className="usa-icon-list">
                  {service.deliverables.map((item) => (
                    <li key={item} className="usa-icon-list__item">
                      <div className="usa-icon-list__icon text-primary">
                        <svg className="usa-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                        </svg>
                      </div>
                      <div className="usa-icon-list__content">{item}</div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GridContainer>
        </section>
      ))}

      <section className="padding-y-6 bg-base-lightest" aria-labelledby="grounded-title">
        <GridContainer>
          <h2 id="grounded-title" className="font-heading-xl margin-top-0">
            What your team can check before accepting the work
          </h2>
          <ul className="usa-list measure-7">
            <li>Trace requirements to the policy source, jurisdiction and effective date.</li>
            <li>Use sample scenarios to compare expected and observed results.</li>
            <li>Make limits and decisions that need a person explicit.</li>
          </ul>
        </GridContainer>
      </section>

      <section className="site-cta padding-y-6" aria-labelledby="start-title">
        <GridContainer>
          <h2 id="start-title" className="font-heading-lg margin-top-0">
            Not sure where to start?
          </h2>
          <p className="measure-5">
            Send us a short description of the problem and the decision or deadline ahead. Or look through the
            simulations to see how we explain what software does and what staff still need to check.
          </p>
          <Link className="usa-button usa-button--big" to="/contact">
            Talk about your project
          </Link>
          <Link className="usa-button usa-button--outline" to="/demos">
            Try the sample workflows
          </Link>
        </GridContainer>
      </section>
    </>
  );
}
