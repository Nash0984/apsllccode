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
        description="SNAP and Medicaid rules expertise for the teams building eligibility systems. Applied Policy Systems puts a former state benefits director beside your engineers."
        path="/"
      />

      <section className="site-hero" aria-labelledby="hero-title">
        <GridContainer>
          <div className="tablet-lg:grid-col-9">
            <p className="site-eyebrow">For teams building eligibility systems</p>
            <h1 id="hero-title" className="site-hero__title">
              Get SNAP and Medicaid rules right the first time.
            </h1>
            <p className="site-hero__lede">
              Applied Policy Systems puts a former state benefits director beside your engineers. Every requirement, test
              and decision ties back to the rule it comes from, so your system matches the law that reviewers check.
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
            Three ways we help
          </h2>
          <ul className="site-cards" aria-label="Services">
            {SERVICES.map((service) => (
              <li key={service.id} className="site-card">
                <ServiceIcon name={service.icon} />
                <h3 className="font-heading-md margin-top-2 margin-bottom-1">{service.title}</h3>
                <p className="margin-top-0">{service.summary}</p>
                <Link className="usa-link text-bold" to={`/services#${service.id}`}>
                  More about {service.short}
                </Link>
              </li>
            ))}
          </ul>
        </GridContainer>
      </section>

      <section className="site-proof padding-y-8" aria-labelledby="proof-title">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark">Track record</p>
          <h2 id="proof-title" className="font-heading-xl margin-top-1">
            Results from inside the programs
          </h2>
          <p className="measure-5 font-body-md">
            Before founding the firm, Graham O’Neill spent 15 years running benefits and tax programs. These results come
            from public reports.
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
              <p className="site-eyebrow site-eyebrow--dark">How it works</p>
              <h2 id="process-title" className="font-heading-xl margin-top-1">
                From the rule to working software
              </h2>
              <p className="font-body-md">
                We work from the law outward: the statute, the regulation, your policy manual, then your system. Nothing
                gets built on a reading of the rule that nobody wrote down.
              </p>
            </div>
            <div className="tablet-lg:grid-col-7">
              <ol className="usa-process-list">
                <li className="usa-process-list__item">
                  <h3 className="usa-process-list__heading">Read the rules and the system together</h3>
                  <p className="margin-top-05">
                    We map how your system or vendor design applies each rule today, and where it drifts.
                  </p>
                </li>
                <li className="usa-process-list__item">
                  <h3 className="usa-process-list__heading">Write requirements and tests tied to the rule</h3>
                  <p className="margin-top-05">
                    Each requirement and test case cites its source, so policy staff and engineers check the same thing.
                  </p>
                </li>
                <li className="usa-process-list__item">
                  <h3 className="usa-process-list__heading">Check the build, case by case</h3>
                  <p className="margin-top-05">We test what the engineers build until the results match the rules.</p>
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
                Building or fixing an eligibility system?
              </h2>
              <p className="margin-bottom-0">Tell us the program, the system and the deadline. We will say plainly whether we can help.</p>
            </div>
            <div className="tablet-lg:grid-col-4 tablet-lg:text-right margin-top-2 tablet-lg:margin-top-0">
              <Link className="usa-button usa-button--big" to="/contact">
                Contact us
              </Link>
            </div>
          </div>
        </GridContainer>
      </section>
    </>
  );
}
