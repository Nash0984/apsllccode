import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import './_group.css';

const portrait = '/__mockup/images/graham-oneill.jpg';
const audiences = ['state agencies', 'nonprofits', 'funders', 'tech teams'];
const stats = [
  {
    num: '2,700+',
    label: 'enrolled in SNAP after texts to 170,700 Maryland households getting SUN Bucks, the Summer EBT benefit',
    source: 'Maryland DHS, 2026',
    href: 'https://dhs.maryland.gov/targeted-outreach-narrows-snap-enrollment-gap-for-maryland-sun-bucks-families/',
    accent: 'rust',
  },
  {
    num: '$36M',
    label: 'in federal refunds from 26,000+ free tax returns in one Philadelphia season',
    source: 'City of Philadelphia, 2018 report, PDF',
    href: 'https://www.phila.gov/media/20181128100255/2018-EITC-implementation-report.pdf',
    accent: 'green',
  },
  {
    num: '15',
    label: 'benefit navigators placed at free tax sites in 4 Maryland jurisdictions',
    source: 'Maryland DHS, 2026',
    href: 'https://dhs.maryland.gov/six-new-counties-join-maryland-department-of-human-services-benefit-navigator-corps-under-maryland-service-year-program/',
    accent: 'ochre',
  },
  {
    num: '2 weeks',
    label: 'to move free tax filing online, with about 6,000 virtual returns over two seasons',
    source: 'GetYourRefund partner list (partnership only; timing and count are author-reported)',
    href: 'https://web.archive.org/web/20201202182908/https://www.getyourrefund.org/about-us',
    accent: 'plum',
  },
];

const strengths = [
  {
    title: 'Program design and launch',
    body: 'At Maryland DHS I designed the model that puts benefit navigators at volunteer tax sites, led the build and wrote the training.',
  },
  {
    title: 'Procurement and contracts',
    body: 'I ran Philadelphia’s EITC awareness contract from the request for proposals to vendor monitoring. In Maryland I monitored the mRelief contract behind the SUN Bucks texts.',
  },
  {
    title: 'Coalitions with many partners',
    body: 'I brought Campaign for Working Families into Code for America’s GetYourRefund pilot. In June 2023 I brought together United Way, Code for America, ideas42 and others for the IRS Direct File briefing.',
  },
  {
    title: 'Policy writing and funding',
    body: 'I wrote the application for up to $400,000 in Maryland state cash match and the proposals behind $2.2 million+ in grants at Campaign for Working Families. I co-wrote an NEJM Catalyst article.',
  },
];

function PortfolioHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a className="skip-link" href="#portfolio-main">Skip to main content</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a href="/" className="site-name"><span className="mark" aria-hidden="true">GO</span>Graham O’Neill</a>
          <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="portfolio-home-nav" onClick={() => setOpen((v) => !v)}>
            <span className="menu-bars" aria-hidden="true" data-open={open} />{open ? 'Close' : 'Menu'}
          </button>
          <nav id="portfolio-home-nav" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Main"><ul>
            <li><a aria-current="page" href="/">Home</a></li><li><a href="/work">Work</a></li><li><a href="/writing">Writing</a></li><li><a href="/resume">Resume</a></li><li><a href="/contact">Contact</a></li>
          </ul></nav>
        </div>
      </header>
    </>
  );
}

function PortfolioFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <p className="footer-line">Graham O’Neill makes complex public programs easier to use—and easier to run.</p>
        <ul className="footer-links">
          <li><a href="mailto:contact@grahamoneill.com">contact@grahamoneill.com</a></li>
          <li><a href="https://www.linkedin.com/in/grahamoneill1">LinkedIn</a></li>
        </ul>
        <p className="footer-note">No tracking, no cookies.</p>
      </div>
    </footer>
  );
}

export function CurrentPortfolioHome() {
  return (
    <div className="portfolio-preview">
      <PortfolioHeader />
      <main id="portfolio-main">
        <div className="wrap">
          <section className="hero" aria-labelledby="portfolio-hero-title">
            <div className="hero-text">
              <p className="eyebrow stagger" style={{ '--d': 0 } as React.CSSProperties}>Public benefits and tax administration</p>
              <h1 id="portfolio-hero-title" className="stagger" style={{ '--d': 1 } as React.CSSProperties}>I make <em>complex public programs</em> easier to use—and easier to run.</h1>
              <p className="lede stagger" style={{ '--d': 2 } as React.CSSProperties}>Tax filing and public benefits are part of the same family experience. Yet families often navigate separate offices and systems. For 15 years, I have worked to make those handoffs easier—from a free tax site to directing a state benefits office.</p>
              <p className="hero-software stagger" style={{ '--d': 3 } as React.CSSProperties}><strong>I also write code</strong>, turning policy into practical tools people can use.</p>
              <p className="audience stagger" style={{ '--d': 4 } as React.CSSProperties}><span className="audience-label">I work with</span><span className="audience-chips">{audiences.map((a) => <span key={a} className="chip">{a}</span>)}</span></p>
              <div className="actions stagger" style={{ '--d': 5 } as React.CSSProperties}>
                <a className="button" href="/work" data-testid="link-hero-work">See the case studies <ArrowRight size={18} aria-hidden="true" className="btn-arrow" /></a>
                <a className="button secondary" href="/contact" data-testid="link-hero-contact">Get in touch</a>
              </div>
            </div>
            <div className="hero-portrait stagger" style={{ '--d': 2 } as React.CSSProperties}>
              <div className="portrait-frame"><img src={portrait} alt="Portrait of Graham O’Neill" width="385" height="385" data-testid="img-portrait" /></div>
              <div className="bridge" aria-hidden="true"><span>Tax filing</span><svg viewBox="0 0 120 24" className="bridge-line"><path d="M2 12 C 30 -4, 90 28, 118 12" /></svg><span>Benefits</span></div>
            </div>
          </section>
          <section className="band" aria-labelledby="portfolio-results-title">
            <h2 id="portfolio-results-title">Selected results</h2>
            <ul className="stats">{stats.map((s, i) => <li key={s.num} className={`stat accent-${s.accent}`} data-testid={`stat-${i}`}><span className="num">{s.num}</span><span className="label">{s.label}</span><a className="stat-source" href={s.href}>{s.source}<ArrowUpRight size={15} aria-hidden="true" className="ext" /></a></li>)}</ul>
            <p className="credential">Since September 2024: member of the IRS Electronic Tax Administration Advisory Committee, State/Government Subgroup.</p>
          </section>
          <section aria-labelledby="portfolio-bring-title" className="bring">
            <h2 id="portfolio-bring-title">Making public services simpler to reach, use, and deliver.</h2>
            <ol className="strengths">{strengths.map((s, i) => <li key={s.title} className="strength"><span className="strength-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{s.title}</h3><p>{s.body}</p></li>)}</ol>
          </section>
          <section className="cta" aria-labelledby="portfolio-cta-title">
            <h2 id="portfolio-cta-title">Let’s talk about what you’re working on.</h2>
            <p>Whether you’re shaping a public program or building software, I’d like to hear about it.</p>
            <div className="actions"><a className="button" href="/contact">Get in touch <ArrowRight size={18} aria-hidden="true" className="btn-arrow" /></a></div>
          </section>
        </div>
      </main>
      <PortfolioFooter />
    </div>
  );
}
