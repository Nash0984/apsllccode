import './services.css';
import { Fragment, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { GridContainer } from '@trussworks/react-uswds';
import { ServiceIcon } from '../components/ServiceIcon';
import { SERVICES, STARTING_AUDIENCE_GROUPS, type StartingAudienceId } from '../content/services';
import { guide, guidePath } from '../content/guides';
import { BackToTop } from '../components/back-to-top';

/** Every other service section gets a light background, so sections read as separate bands. */
const isShadedBand = (index: number) => index % 2 === 1;

export default function Services() {
  const [activeAudience, setActiveAudience] = useState<StartingAudienceId>('operations');
  const tabBaseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeGroup = STARTING_AUDIENCE_GROUPS.find((group) => group.id === activeAudience) ?? STARTING_AUDIENCE_GROUPS[0];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = STARTING_AUDIENCE_GROUPS.length;
    let nextIndex = -1;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % count;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = count - 1;
    if (nextIndex === -1) return;
    event.preventDefault();
    const target = STARTING_AUDIENCE_GROUPS[nextIndex];
    setActiveAudience(target.id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <>
      <section className="site-page-head" aria-labelledby="services-title">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark">Services</p>
          <h1 id="services-title" className="font-heading-2xl margin-top-1">
            What we can do for your agency
          </h1>
          <p className="usa-intro measure-5">
            Most engagements start with one rule change, one program or one bottleneck.
          </p>
          <p className="measure-5">
            Before we begin, we agree on which rules, handoffs and sample cases we cover, who on your team reviews the
            work and what sits outside scope. We stay independent of software vendors so your agency owns every
            requirement and test case we produce.
          </p>
          <nav aria-label="Services on this page">
            <ul className="site-jumplinks">
              <li>
                <a href="#starting-options">Starting options</a>
              </li>
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href={`#${service.id}`}>
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </GridContainer>
      </section>

      <section id="starting-options" className="padding-y-5 bg-base-lightest" aria-labelledby="starting-options-title">
        <GridContainer>
          <div className="services-options-head">
            <h2 id="starting-options-title" className="font-heading-xl margin-top-0 margin-bottom-1">
              Where agencies start
            </h2>
            <p className="measure-5 margin-top-0 text-base-dark">
              Pick your team&apos;s role to compare small starting projects and what you leave with.
            </p>
          </div>

          <div
            className="services-tablist"
            role="tablist"
            aria-label="Choose your team role"
            data-testid="services-audience-tablist"
          >
            {STARTING_AUDIENCE_GROUPS.map((group, index) => {
              const selected = group.id === activeAudience;
              return (
                <button
                  key={group.id}
                  ref={(node) => { tabRefs.current[index] = node; }}
                  id={`${tabBaseId}-tab-${group.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${tabBaseId}-panel-${group.id}`}
                  tabIndex={selected ? 0 : -1}
                  className="services-tab"
                  onClick={() => { setActiveAudience(group.id); }}
                  onKeyDown={(event) => { handleTabKeyDown(event, index); }}
                  data-testid={`tab-services-audience-${group.id}`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          <div
            id={`${tabBaseId}-panel-${activeGroup.id}`}
            role="tabpanel"
            aria-labelledby={`${tabBaseId}-tab-${activeGroup.id}`}
            className="services-tabpanel"
            data-testid={`panel-services-audience-${activeGroup.id}`}
          >
            <p className="services-tabpanel__summary">{activeGroup.summary}</p>
            <ul className="services-option-grid" aria-label={activeGroup.label}>
              {activeGroup.options.map((option) => (
                <li key={option.id}>
                  <article className="services-option-card">
                    <p className="services-option-card__kicker">{option.focus}</p>
                    <h3 className="services-option-card__title">{option.title}</h3>
                    <p className="services-option-card__desc">{option.description}</p>
                    <p className="services-option-card__deliverable">
                      <strong>You leave with:</strong> {option.deliverable}
                    </p>
                    <div className="services-option-card__actions">
                      <Link
                        className="usa-button"
                        to={`/contact?topic=${option.contactTopic}&option=${option.id}`}
                        data-testid={`link-option-contact-${option.id}`}
                      >
                        Ask about this option
                      </Link>
                      <Link className="usa-link text-bold" to={option.relatedLink.to}>
                        {option.relatedLink.label}
                      </Link>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </GridContainer>
      </section>

      {SERVICES.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`padding-y-5${isShadedBand(index) ? ' bg-base-lightest' : ''}`}
          aria-labelledby={`${service.id}-title`}
        >
          <GridContainer>
            <div className="grid-row grid-gap-lg">
              <div className="tablet-lg:grid-col-5">
                <div className="services-summary-card">
                  <div className="services-card-top">
                    <ServiceIcon name={service.icon} />
                    <span className="services-step-pill">{service.label}</span>
                  </div>
                  <h2 id={`${service.id}-title`} className="font-heading-xl margin-top-2 margin-bottom-1">
                    {service.title}
                  </h2>
                  <p className="font-body-md">{service.example}</p>
                  <div className="services-meta">
                    <p className="margin-top-0">
                      <span className="text-bold">{service.guides.length === 1 ? 'Our guide: ' : 'Our guides: '}</span>
                      {service.guides.map((slug, position) => (
                        <Fragment key={slug}>
                          {position > 0 && (position === service.guides.length - 1 ? ' and ' : ', ')}
                          <Link className="usa-link" to={guidePath(slug)}>{guide(slug).title}</Link>
                        </Fragment>
                      ))}
                    </p>
                    <p className="text-base-dark margin-bottom-0">
                      <strong>For:</strong> {service.forWhom}
                    </p>
                  </div>
                </div>
              </div>
              <div className="tablet-lg:grid-col-7 margin-top-3 tablet-lg:margin-top-0">
                <div className="services-details-card">
                  <h3 className="font-heading-md margin-top-0">What we do</h3>
                  <ul className="usa-list">
                    {service.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                  <div className="services-deliverables">
                    <h3 className="font-heading-md margin-top-0 margin-bottom-0">What you get</h3>
                    <ul className="usa-icon-list">
                      {service.deliverables.map((item) => (
                        <li key={item} className="usa-icon-list__item">
                          <div className="usa-icon-list__icon text-primary">
                            <svg className="usa-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24">
                              <path fill="currentColor" d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                            </svg>
                          </div>
                          <div className="usa-icon-list__content">
                            {item}
                            {service.sample?.deliverable === item && (
                              <>. <Link className="usa-link" to={guidePath(service.sample.guide)}>{service.sample.linkText}</Link></>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="margin-top-3 margin-bottom-0">
                    <Link
                      className="usa-button"
                      to={`/contact?topic=${service.id}`}
                      data-testid={`link-service-contact-${service.id}`}
                    >
                      Ask about this engagement
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </GridContainer>
        </section>
      ))}

      <section className="site-cta padding-y-5" aria-labelledby="start-title">
        <GridContainer>
          <h2 id="start-title" className="font-heading-lg margin-top-0">
            Not sure which engagement fits?
          </h2>
          <div className="site-cta__actions">
            <Link className="usa-button usa-button--big" to="/contact">
              Talk about your project
            </Link>
            <Link className="usa-button usa-button--big usa-button--outline usa-button--inverse" to="/tools">
              Try our tools
            </Link>
          </div>
        </GridContainer>
      </section>
      <GridContainer>
        <BackToTop />
      </GridContainer>
    </>
  );
}
