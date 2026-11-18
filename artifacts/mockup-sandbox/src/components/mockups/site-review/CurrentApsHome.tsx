import { useState } from 'react';
import './_group.css';

const services = [
  {
    title: 'Connect policy to program operations',
    summary:
      'Bring benefits, tax-program and service-delivery experience to changes that span SNAP, Medicaid, LIHEAP, free tax filing and tax credits.',
    icon: 'expert',
  },
  {
    title: 'Turn policy into build-ready requirements',
    summary:
      'Translate laws, policy guidance and tax-filing rules into requirements that policy teams can verify and engineers can test.',
    icon: 'requirements',
  },
  {
    title: 'Prototype traceable rules and tools',
    summary:
      'Model selected program rules in small software prototypes so teams can inspect the logic before committing to a production build.',
    icon: 'code',
  },
];

const proof = [
  {
    figure: '2,700+',
    label: 'Maryland families enrolled in SNAP',
    context:
      'Maryland DHS, 2025. Graham moved a text campaign to the day summer grocery benefits were issued. It reached 170,700 households in all 24 jurisdictions.',
    sourceLabel: 'Maryland DHS, March 19, 2026',
    source: 'https://dhs.maryland.gov/targeted-outreach-narrows-snap-enrollment-gap-for-maryland-sun-bucks-families/',
  },
  {
    figure: '15',
    label: 'benefit navigators placed at free tax sites',
    context:
      'Maryland DHS, 2025. Graham designed the model and wrote the application for up to $400,000 in state matching funds. The first cohort served 4 jurisdictions.',
    sourceLabel: 'Maryland DHS, Benefit Navigator Corps',
    source:
      'https://dhs.maryland.gov/six-new-counties-join-maryland-department-of-human-services-benefit-navigator-corps-under-maryland-service-year-program/',
  },
  {
    figure: '$36M',
    label: 'in federal refunds in one Philadelphia tax season',
    context:
      'City of Philadelphia, tax year 2017. Graham ran the You Earned It Philly EITC campaign: 26,000+ returns at 20 City sites.',
    sourceLabel: 'City of Philadelphia EITC report, PDF',
    source: 'https://www.phila.gov/media/20181128100255/2018-EITC-implementation-report.pdf',
  },
];

function ServiceGlyph({ name }: { name: string }) {
  if (name === 'expert') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5.2 3.4 9.8 8 11 4.6-1.2 8-5.8 8-11V5l-8-3Zm-1 14-4-4 1.4-1.4L11 13.2l4.6-4.6L17 10l-6 6Z" /></svg>;
  }
  if (name === 'requirements') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v2H3V5Zm3 6h12v2H6v-2Zm3 6h6v2H9v-2Z" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8.7 16.6-4.6-4.6 4.6-4.6L7.3 6l-6 6 6 6 1.4-1.4Zm6.6 0 4.6-4.6-4.6-4.6L16.7 6l6 6-6 6-1.4-1.4ZM13.2 3l-3 18h2l3-18h-2Z" /></svg>;
}

const footerLinks = [
  ['Services', '/services'],
  ['Demos', '/demos'],
  ['About', '/about'],
  ['Contact', '/contact'],
  ['Privacy', '/privacy'],
  ['Terms', '/terms'],
];

function ApsHeader() {
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <a className="usa-skipnav" href="#aps-main">Skip to main content</a>
      <header className="usa-header usa-header--basic">
        <div className="usa-nav-container">
          <div className="usa-navbar">
            <a href="/" className="site-brand" aria-label="Applied Policy Systems LLC home">
              <img className="site-brand__mark" src="/__mockup/images/aps-cube.svg" width="44" height="44" alt="" />
              <span className="site-brand__wordmark"><span>Applied Policy</span><span>Systems LLC</span></span>
            </a>
            <button className="usa-menu-btn" type="button" aria-expanded={expanded} aria-controls="aps-nav" onClick={() => setExpanded(!expanded)}>
              {expanded ? 'Close' : 'Menu'}
            </button>
          </div>
          <nav id="aps-nav" className={`usa-nav${expanded ? ' is-open' : ''}`} aria-label="Primary navigation">
            <ul className="usa-nav__primary">
              {footerLinks.slice(0, 4).map(([label, href]) => (
                <li className="usa-nav__primary-item" key={href}><a className="usa-nav__link" href={href}><span>{label}</span></a></li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}

export function CurrentApsHome() {
  return (
    <div className="aps-preview">
      <ApsHeader />
      <main id="aps-main">
        <section className="site-hero" aria-labelledby="aps-hero-title">
          <div className="grid-container">
            <div className="tablet-lg:grid-col-9">
              <p className="site-eyebrow">For teams building tax and public-benefit systems</p>
              <h1 id="aps-hero-title" className="site-hero__title">Turn tax-filing, SNAP, Medicaid and LIHEAP rules into software people can use.</h1>
              <p className="site-hero__lede">
                From free tax filing and tax credits to SNAP, Medicaid and LIHEAP, we help agencies and vendors turn
                program rules into clear requirements, tests and working prototypes. Led by a former state benefits
                director and tax-program strategist. Our goal is software that is easier for families to use and easier
                for program teams to run.
              </p>
              <div className="site-hero__actions">
                <a className="usa-button usa-button--secondary usa-button--big" href="/contact">Talk about your project</a>
                <a className="usa-button usa-button--outline usa-button--inverse usa-button--big" href="/services">See how we help</a>
              </div>
            </div>
          </div>
        </section>
        <section className="padding-y-8" aria-labelledby="aps-services-title">
          <div className="grid-container">
            <p className="site-eyebrow site-eyebrow--dark">Services</p>
            <h2 id="aps-services-title" className="font-heading-xl margin-top-1">How we help connect policy and services</h2>
            <ul className="site-cards" aria-label="Services">
              {services.map((service) => (
                <li key={service.title} className="site-card">
                  <span className="service-icon"><ServiceGlyph name={service.icon} /></span>
                  <h3 className="font-heading-md margin-top-2 margin-bottom-1">{service.title}</h3>
                  <p className="margin-y-0">{service.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="site-proof padding-y-8" aria-labelledby="aps-proof-title">
          <div className="grid-container">
            <p className="site-eyebrow site-eyebrow--dark">Track record</p>
            <h2 id="aps-proof-title" className="font-heading-xl margin-top-1">Results from inside the programs</h2>
            <p className="measure-5 font-body-md">Graham O’Neill ran benefits and tax programs for 15 years. These results come from public reports.</p>
            <ul className="site-proof__list">
              {proof.map((point) => (
                <li key={point.figure} className="site-proof__item">
                  <p className="site-proof__figure">{point.figure}</p>
                  <p className="site-proof__label">{point.label}</p>
                  <p className="site-proof__context">{point.context}</p>
                  <a className="usa-link" href={point.source}>Source: {point.sourceLabel}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="padding-y-8" aria-labelledby="aps-process-title">
          <div className="grid-container">
            <div className="grid-row grid-gap-lg">
              <div className="tablet-lg:grid-col-5">
                <p className="site-eyebrow site-eyebrow--dark">How it works</p>
                <h2 id="aps-process-title" className="font-heading-xl margin-top-1">From policy to tools people can use</h2>
                <p className="font-body-md">We start with the law, program rules and tax-filing guidance. Then we trace each requirement and test back to its source—whether the example is a filing workflow, SNAP, Medicaid or LIHEAP.</p>
              </div>
              <div className="tablet-lg:grid-col-7">
                <ol className="usa-process-list">
                  <li className="usa-process-list__item"><h3 className="usa-process-list__heading">Read the rules and the system together</h3><p className="margin-top-05">We map how your system applies each rule today, and where it drifts.</p></li>
                  <li className="usa-process-list__item"><h3 className="usa-process-list__heading">Write requirements and tests tied to the rule</h3><p className="margin-top-05">Each one cites its source, so policy staff and engineers check the same thing.</p></li>
                  <li className="usa-process-list__item"><h3 className="usa-process-list__heading">Check the build, case by case</h3><p className="margin-top-05">We test the build until the results match the rules.</p></li>
                </ol>
              </div>
            </div>
          </div>
        </section>
        <section className="site-cta padding-y-6" aria-labelledby="aps-cta-title">
          <div className="grid-container">
            <div className="grid-row grid-gap flex-align-center">
              <div className="tablet-lg:grid-col-8"><h2 id="aps-cta-title" className="font-heading-lg margin-0">Building or improving a public-service system?</h2><p className="margin-bottom-0">Tell us what the system needs to do, who it serves and what you need next. We will say plainly if we can help.</p></div>
              <div className="tablet-lg:grid-col-4 tablet-lg:text-right margin-top-2 tablet-lg:margin-top-0"><a className="usa-button usa-button--big" href="/contact">Talk about your project</a></div>
            </div>
          </div>
        </section>
      </main>
      <footer className="usa-footer usa-footer--slim">
        <div className="usa-footer__primary-section"><div className="grid-container"><div className="grid-row grid-gap">
          <div className="mobile-lg:grid-col-8"><nav className="usa-footer__nav" aria-label="Footer navigation"><ul className="grid-row grid-gap">
            {footerLinks.map(([label, href]) => <li key={href} className="mobile-lg:grid-col-auto usa-footer__primary-content"><a className="usa-footer__primary-link" href={href}>{label}</a></li>)}
          </ul></nav></div>
          <div className="mobile-lg:grid-col-4"><address className="usa-footer__address"><div className="usa-footer__contact-info"><a href="mailto:contact@appliedpolicysystems.com">contact@appliedpolicysystems.com</a></div></address></div>
        </div></div></div>
        <div className="usa-footer__secondary-section"><div className="grid-container"><p className="margin-0">© {new Date().getFullYear()} Applied Policy Systems LLC · Philadelphia, Pennsylvania</p></div></div>
      </footer>
    </div>
  );
}
