import { Link } from 'react-router-dom';
import { GridContainer } from '@trussworks/react-uswds';
import { Seo } from '../components/Seo';
import { SERVICES } from '../content/services';

export default function Home() {
  return (
    <>
      <Seo
        description="Applied Policy Systems helps state agencies and the technology firms that serve them build SNAP, Medicaid and tax-credit rules into systems that match the law."
        path="/"
      />

      <section className="site-hero padding-y-8" aria-labelledby="hero-title">
        <GridContainer>
          <div className="tablet-lg:grid-col-9">
            <h1 id="hero-title" className="font-heading-2xl margin-top-0">
              Benefits rules, built into systems correctly
            </h1>
            <p className="font-body-lg line-height-sans-5 measure-4">
              Applied Policy Systems helps state agencies and the technology firms that serve them turn SNAP, Medicaid
              and tax-credit rules into requirements, test cases and software that match the law.
            </p>
            <div className="margin-top-4">
              <Link className="usa-button usa-button--big" to="/contact">
                Talk about your project
              </Link>
              <Link className="usa-button usa-button--outline usa-button--big" to="/services">
                See the services
              </Link>
            </div>
          </div>
        </GridContainer>
      </section>

      <section className="padding-y-6" aria-labelledby="services-title">
        <GridContainer>
          <h2 id="services-title" className="font-heading-xl margin-top-0">
            What we do
          </h2>
          <ul className="usa-card-group">
            {SERVICES.map((service) => (
              <li key={service.id} className="usa-card tablet-lg:grid-col-4">
                <div className="usa-card__container">
                  <div className="usa-card__header">
                    <h3 className="usa-card__heading">{service.title}</h3>
                  </div>
                  <div className="usa-card__body">
                    <p>{service.summary}</p>
                  </div>
                  <div className="usa-card__footer">
                    <Link className="usa-link" to={`/services#${service.id}`}>
                      More about {service.short}
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </GridContainer>
      </section>

      <section className="bg-base-lightest padding-y-6" aria-labelledby="founder-title">
        <GridContainer>
          <div className="tablet-lg:grid-col-8">
            <h2 id="founder-title" className="font-heading-xl margin-top-0">
              Fifteen years inside benefits and tax programs
            </h2>
            <p className="font-body-md line-height-sans-5">
              Applied Policy Systems was founded in 2026 by Graham O’Neill. He directed the Office of Benefits Access
              at the Maryland Department of Human Services, ran Philadelphia’s You Earned It EITC campaign, and serves
              on the IRS Electronic Tax Administration Advisory Committee.
            </p>
            <p className="font-body-md line-height-sans-5">
              That work started at the intake desk, enrolling families in SNAP, Medicaid and health coverage at
              Benefits Data Trust.
            </p>
            <Link className="usa-link" to="/about">
              About the firm and its founder
            </Link>
          </div>
        </GridContainer>
      </section>

      <section className="padding-y-6" aria-labelledby="process-title">
        <GridContainer>
          <h2 id="process-title" className="font-heading-xl margin-top-0">
            How an engagement works
          </h2>
          <ol className="usa-process-list">
            <li className="usa-process-list__item">
              <h3 className="usa-process-list__heading">Read the rules and the system together</h3>
              <p className="margin-top-05">
                We start from the statute, the regulation and your policy manual, then look at how your system or
                vendor design applies them today.
              </p>
            </li>
            <li className="usa-process-list__item">
              <h3 className="usa-process-list__heading">Write requirements and tests tied to the rule</h3>
              <p className="margin-top-05">
                Each requirement and test case cites the rule it comes from, so anyone can check it against the law.
              </p>
            </li>
            <li className="usa-process-list__item">
              <h3 className="usa-process-list__heading">Check the build against those tests</h3>
              <p className="margin-top-05">
                We review what the engineers build, case by case, until the results match the rules.
              </p>
            </li>
          </ol>
        </GridContainer>
      </section>

      <section className="bg-primary-lighter padding-y-5" aria-labelledby="cta-title">
        <GridContainer>
          <h2 id="cta-title" className="font-heading-lg margin-top-0">
            Working on SNAP, Medicaid or tax-credit eligibility?
          </h2>
          <p className="measure-4">Tell us about the program, the system and the deadline.</p>
          <Link className="usa-button" to="/contact">
            Contact us
          </Link>
        </GridContainer>
      </section>
    </>
  );
}
