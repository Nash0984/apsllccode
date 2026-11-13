import { Link } from 'react-router-dom';
import { GridContainer } from '@trussworks/react-uswds';
import { Seo } from '../components/Seo';
import { ServiceIcon } from '../components/ServiceIcon';
import { SERVICES } from '../content/services';
import { claimText } from '@workspace/website-claims';

/** Every other service section gets a light background, so sections read as separate bands. */
const isShadedBand = (index: number) => index % 2 === 1;

export default function Services() {
  return (
    <>
      <section className="site-page-head" aria-labelledby="services-title">
        <GridContainer>
          <Seo
            title="Services"
            description="We map program workflows, write source-linked requirements and test selected tax and benefit rules with small prototypes."
            path="/services"
          />
          <p className="site-eyebrow site-eyebrow--dark">Services</p>
          <h1 id="services-title" className="font-heading-2xl margin-top-1">
            Connect program rules to operations and software
          </h1>
          <p className="usa-intro measure-5">
            A program rule can affect a form, referral, case review or software result. We help teams map those steps,
            write requirements they can check and identify questions that need a program decision.
          </p>
          <p className="measure-5">
            Founder {claimText('identity.founder-name')} has {claimText('career.experience-years')} of experience in benefits and tax programs, including directing the
            Office of Benefits Access at the Maryland Department of Human Services.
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
            Clear sources. Tested rules. Human judgment.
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
            Not sure which fits?
          </h2>
          <p className="measure-5">
            Tell us the program, the system and the problem. We’ll say plainly if we can help.
          </p>
          <Link className="usa-button usa-button--big" to="/contact">
            Talk about your project
          </Link>
        </GridContainer>
      </section>
    </>
  );
}
