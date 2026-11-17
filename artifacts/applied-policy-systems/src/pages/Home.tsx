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
        description="We help agencies and vendors trace tax and benefit rules into workflows, source-linked requirements, sample-case tests and small prototypes."
        path="/"
      />

      <section className="site-hero" aria-labelledby="hero-title">
        <GridContainer>
          <div className="site-hero__grid">
          <div className="site-hero__main">
            <p className="site-eyebrow">For teams building tax and public-benefit systems</p>
            <h1 id="hero-title" className="site-hero__title">
              Make tax and benefit rules easier to inspect.
            </h1>
            <p className="site-hero__lede">
              We help agencies and vendors trace program rules through the workflows and software that apply them. We
              tie requirements to their sources and test selected cases; small prototypes make the logic available for
              review, not production use.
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
          <div className="site-hero__aside">
            <p className="site-hero__aside-title" id="hero-needs-title">Where we can help</p>
            <ul className="site-hero__needs" aria-labelledby="hero-needs-title">
              <li>a rule change has to reach intake, casework or tax-site workflows</li>
              <li>policy staff and engineers read the same requirement differently</li>
              <li>a vendor build needs sample-case checks before it goes further</li>
            </ul>
          </div>
          </div>
        </GridContainer>
      </section>

      <section className="padding-y-8" aria-labelledby="services-title">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark">Services</p>
          <h2 id="services-title" className="font-heading-xl margin-top-1">
            How we help connect policy and services
          </h2>
          <ul className="site-cards" aria-label="Services">
            {SERVICES.map((service) => (
              <li key={service.id} className="site-card site-card--service">
                <ServiceIcon name={service.icon} />
                <h3 className="font-heading-md margin-top-2 margin-bottom-1">{service.title}</h3>
                <p className="margin-y-0">{service.summary}</p>
                <p className="site-card__outputs-label">You get</p>
                <ul className="site-card__outputs">
                  {service.deliverables.map((d) => <li key={d}>{d}</li>)}
                </ul>
                <Link className="usa-link site-card__more" to={`/services#${service.id}`}>
                  How this service works<span className="usa-sr-only">: {service.title}</span>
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
            These results come from the founder’s public-sector work before the firm, not from APS engagements. Each linked report supports its cited program result; owner-reported context is labeled separately. <Link className="usa-link" to="/about">More about the founder</Link>.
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
                From policy to tools people can use
              </h2>
              <p className="font-body-md">
                We start with the law, program rules and tax-filing guidance. Then we trace each requirement and test
                back to its source—whether the example is a filing workflow, SNAP, Medicaid or LIHEAP.
              </p>
            </div>
            <div className="tablet-lg:grid-col-7">
              <ol className="usa-process-list">
                <li className="usa-process-list__item">
                  <h3 className="usa-process-list__heading">Read the rules and the system together</h3>
                  <p className="margin-top-05">We map how your system applies each rule today, and where it drifts.</p>
                </li>
                <li className="usa-process-list__item">
                  <h3 className="usa-process-list__heading">Write requirements and tests tied to the rule</h3>
                  <p className="margin-top-05">Each one cites its source, so policy staff and engineers check the same thing.</p>
                </li>
                <li className="usa-process-list__item">
                  <h3 className="usa-process-list__heading">Check the build, case by case</h3>
                  <p className="margin-top-05">
                    We use sample cases to compare expected and observed results, and flag questions that need a
                    program decision.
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
                Building or improving a public-service system?
              </h2>
              <p className="margin-bottom-0">
                Tell us what the system needs to do, who it serves and what you need next. We’ll say plainly if we
                can help.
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
