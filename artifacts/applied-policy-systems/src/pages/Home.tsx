import { Link } from 'react-router-dom';
import { GridContainer } from '@trussworks/react-uswds';
import { Seo } from '../components/Seo';
import { ServiceIcon } from '../components/ServiceIcon';
import { SERVICES } from '../content/services';
import { PROOF } from '../content/proof';

export default function Home() {
  return (
    <>
      <Seo
        description="We help public-service teams map how people get help, write requirements tied to policy and test selected rules before a build."
        path="/"
      />

      <section className="site-hero" aria-labelledby="hero-title">
        <GridContainer>
          <div className="tablet-lg:grid-col-9">
            <p className="site-eyebrow">For agencies, service partners and vendors</p>
            <h1 id="hero-title" className="site-hero__title">
              Make public services easier to deliver.
            </h1>
            <p className="site-hero__lede">
              A new rule may change what a resident fills out, what staff need to check or what software calculates.
              We help teams map those changes, write requirements they can verify and try small prototypes before
              committing to a build.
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
            What you can ask us to work on
          </h2>
          <ul className="site-cards" aria-label="Services">
            {SERVICES.map((service) => (
              <li key={service.id} className="site-card">
                <ServiceIcon name={service.icon} />
                <h3 className="font-heading-md margin-top-2 margin-bottom-1">{service.title}</h3>
                <p className="margin-y-0">{service.summary}</p>
              </li>
            ))}
          </ul>
        </GridContainer>
      </section>

      <section className="site-proof padding-y-8" aria-labelledby="proof-title">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark">Public-program examples</p>
          <h2 id="proof-title" className="font-heading-xl margin-top-1">
            What outreach and service delivery can achieve
          </h2>
          <p className="measure-5 font-body-md">
            These are results reported by public agencies and their partners, not APS engagements. They illustrate
            different paths to getting help: outreach, local navigation and free tax preparation.
          </p>
          <ul className="site-proof__list">
            {PROOF.map((point) => (
              <li key={point.figure} className="site-proof__item">
                <p className="site-proof__figure">{point.figure}</p>
                <p className="site-proof__label">{point.label}</p>
                <p className="site-proof__context">{point.context}</p>
                <a className="usa-link" href={point.source}>
                  Source: {point.sourceLabel}
                </a>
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
                Start with one place people get stuck, such as a filing referral that goes cold or a benefits
                application staff send back for missing evidence.
              </p>
            </div>
            <div className="tablet-lg:grid-col-7">
              <ol className="usa-process-list">
                <li className="usa-process-list__item">
                  <h3 className="usa-process-list__heading">Find where the handoff breaks down</h3>
                  <p className="margin-top-05">We map what the resident, staff and software do, and where they need better information.</p>
                </li>
                <li className="usa-process-list__item">
                  <h3 className="usa-process-list__heading">Write requirements and tests tied to the rule</h3>
                  <p className="margin-top-05">Policy staff can check the interpretation; engineers can check whether the system applies it.</p>
                </li>
                <li className="usa-process-list__item">
                  <h3 className="usa-process-list__heading">Check what happens in sample cases</h3>
                  <p className="margin-top-05">
                    We compare expected and observed results, and flag questions that still need a program decision.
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
              <p className="margin-bottom-0">
                Tell us who the service is for and where the work is getting stuck. We’ll say whether we can help
                and suggest a starting point.
              </p>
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
