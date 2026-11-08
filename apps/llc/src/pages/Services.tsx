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
            description="Eligibility and quality control expertise, policy-to-requirements work, and rules-as-code prototypes for SNAP, Medicaid and tax-credit programs."
            path="/services"
          />
          <p className="site-eyebrow site-eyebrow--dark">Services</p>
          <h1 id="services-title" className="font-heading-2xl margin-top-1">
            Three ways we help
          </h1>
          <p className="usa-intro measure-5">
            Each engagement is led by the firm’s founder, Graham O’Neill, who directed benefits access at the Maryland
            Department of Human Services. You work with him directly.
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
                <h3 className="font-heading-sm margin-top-0">The problem</h3>
                <p>{service.problem}</p>
                <h3 className="font-heading-sm">What we do</h3>
                <ul className="usa-list">
                  {service.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <h3 className="font-heading-sm">What you get</h3>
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

      <section className="site-cta padding-y-6" aria-labelledby="start-title">
        <GridContainer>
          <h2 id="start-title" className="font-heading-lg margin-top-0">
            Not sure which fits?
          </h2>
          <p className="measure-5">
            Describe the program, the system and what is going wrong. We will say plainly whether we can help, and how.
          </p>
          <Link className="usa-button usa-button--big" to="/contact">
            Contact us
          </Link>
        </GridContainer>
      </section>
    </>
  );
}
