import { Link } from 'react-router';
import { GridContainer } from '@trussworks/react-uswds';
import { ServiceIcon } from '../components/ServiceIcon';
import { SERVICES } from '../content/services';
import { HOME_TOOLS } from '../content/home-tools';
import { guide, guidePath } from '../content/guides';
import { BackToTop } from '../components/back-to-top';

/** The enacted law, Public Law 119-21. The Medicaid work requirement and the SNAP cost share both come from it. */
const PUBLIC_LAW = 'https://www.congress.gov/119/plaws/publ21/PLAW-119publ21.htm';

/** The guides a first-time visitor is most likely to need right now: 2027 readiness, verification and vendor review. */
const FEATURED_GUIDES = [
  'medicaid-community-engagement-operational-readiness',
  'snap-fy2027-admin-match-and-error-rate-triage',
  'verify-what-the-rules-require',
  'questions-to-ask-an-ai-vendor',
] as const;

export default function Home() {
  return (
    <>
      <section className="site-hero" aria-labelledby="hero-title">
        <GridContainer>
          <div className="tablet-lg:grid-col-9">
            <p className="site-eyebrow">For benefit agencies, free tax programs and their delivery partners</p>
            <h1 id="hero-title" className="site-hero__title">
              We help agencies put new benefit and tax rules into practice.
            </h1>
            <p className="site-hero__lede">
              When federal or jurisdiction rules change, the hard work lands on forms, notices, caseworker checklists
              and agency systems. We help agencies keep eligible people enrolled and pay benefits accurately, from
              intake through quality control.
            </p>
            <p className="site-hero__source">
              Current examples include the Medicaid work requirement and the SNAP cost share in{' '}
              <a href={PUBLIC_LAW}>H.R.&nbsp;1 (Public&nbsp;Law&nbsp;119-21)</a>.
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

      <section className="padding-y-5" aria-labelledby="services-title">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark">Services</p>
          <h2 id="services-title" className="font-heading-xl margin-top-1">
            How we help an agency
          </h2>
          <ul className="site-cards" aria-label="Services">
            {SERVICES.map((service) => (
              <li key={service.id} className="site-card">
                <ServiceIcon name={service.icon} />
                <h3 className="font-heading-md margin-top-2 margin-bottom-1">
                  <Link className="usa-link" to={`/services#${service.id}`}>{service.title}</Link>
                </h3>
                <p className="margin-y-0">{service.summary}</p>
                <p className="margin-top-2 margin-bottom-0 text-base-dark">
                  <strong>For:</strong> {service.forWhom}
                </p>
              </li>
            ))}
          </ul>
        </GridContainer>
      </section>

      <section className="padding-y-5 bg-base-lightest" aria-labelledby="tools-title">
        <GridContainer>
          <div className="grid-row grid-gap-lg">
            <div className="tablet-lg:grid-col-5">
              <p className="site-eyebrow site-eyebrow--dark">Tools</p>
              <h2 id="tools-title" className="font-heading-xl margin-top-1">
                Try our free tools on a sample case
              </h2>
              <p className="font-body-md">
                Our browser-based tools keep your entries in the browser and link answers to their sources. The Tools
                page also links to the Free Tax Prep Roundtable, the VITA Tax Preparation Practice Site, policy lookup,
                partner reporting and SNAP quality control. It includes walkthroughs for the Benefits Program Case
                System, which has no public address.
              </p>
              <p>
                <Link className="usa-button usa-button--outline" to="/tools">See all tools</Link>
              </p>
            </div>
            <div className="tablet-lg:grid-col-7">
              <ul className="usa-list usa-list--unstyled" aria-label="Tools">
                {HOME_TOOLS.map((tool) => (
                  <li key={tool.href} className="border-top-1px border-base-light padding-y-2">
                    <p className="margin-0 text-bold">
                      <Link className="usa-link" to={tool.href}>{tool.name}</Link>
                    </p>
                    <p className="margin-top-05 margin-bottom-0">{tool.does}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </GridContainer>
      </section>

      <section className="padding-y-5" aria-labelledby="guides-title">
        <GridContainer>
          <div className="grid-row grid-gap-lg">
            <div className="tablet-lg:grid-col-5">
              <p className="site-eyebrow site-eyebrow--dark">Guides</p>
              <h2 id="guides-title" className="font-heading-xl margin-top-1">
                Read before a rule or system ships
              </h2>
              <p className="font-body-md">
                Practical guides for agencies putting benefit and tax rules into practice, writing vendor contracts and
                evaluating AI. Every requirement, guardrail and question links directly to the rule behind it.
              </p>
              <p>
                <Link className="usa-button usa-button--outline" to="/guides">See all guides</Link>
              </p>
            </div>
            <div className="tablet-lg:grid-col-7">
              <ul className="usa-list usa-list--unstyled" aria-label="Guides">
                {FEATURED_GUIDES.map((slug) => (
                  <li key={slug} className="border-top-1px border-base-light padding-y-2">
                    <p className="margin-0 text-bold">
                      <Link className="usa-link" to={guidePath(slug)}>{guide(slug).title}</Link>
                    </p>
                    <p className="margin-top-05 margin-bottom-0">{guide(slug).summary}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </GridContainer>
      </section>

      <section className="padding-y-5 bg-base-lightest" aria-labelledby="process-title">
        <GridContainer>
          <div className="grid-row grid-gap-lg">
            <div className="tablet-lg:grid-col-5">
              <p className="site-eyebrow site-eyebrow--dark">How we work</p>
              <h2 id="process-title" className="font-heading-xl margin-top-1">
                Follow the rule from policy to the front line
              </h2>
              <p className="font-body-md">
                We start with one specific bottleneck, such as a tax referral that drops off before filing or a
                benefits application staff keep returning for missing proof.
              </p>
            </div>
            <div className="tablet-lg:grid-col-7">
              <ol className="usa-process-list">
                <li className="usa-process-list__item">
                  <h3 className="usa-process-list__heading">Find where the case stalls</h3>
                  <p className="margin-top-05">We trace what the applicant, staff and software each do, pinpointing where cases slow down or drop out.</p>
                </li>
                <li className="usa-process-list__item">
                  <h3 className="usa-process-list__heading">Write requirements and test cases together</h3>
                  <p className="margin-top-05">Policy staff verify how we read the rule while engineers verify that the system enforces it accurately.</p>
                </li>
                <li className="usa-process-list__item">
                  <h3 className="usa-process-list__heading">Run sample cases and flag open decisions</h3>
                  <p className="margin-top-05">
                    We compare expected and observed results, document edge cases and flag every question that still needs a program decision.
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </GridContainer>
      </section>

      <section className="site-cta padding-y-5" aria-labelledby="cta-title">
        <GridContainer>
          <div className="grid-row grid-gap flex-align-center">
            <div className="tablet-lg:grid-col-8">
              <h2 id="cta-title" className="font-heading-lg margin-0">
                Have a rule change or service bottleneck to solve?
              </h2>
            </div>
            <div className="tablet-lg:grid-col-4 margin-top-2 tablet-lg:margin-top-0">
              <Link className="usa-button usa-button--big" to="/contact">
                Talk about your project
              </Link>
            </div>
          </div>
        </GridContainer>
      </section>
      <GridContainer>
        <BackToTop />
      </GridContainer>
    </>
  );
}
