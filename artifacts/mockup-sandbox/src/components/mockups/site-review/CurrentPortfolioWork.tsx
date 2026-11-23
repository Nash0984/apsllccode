import { useMemo, useState } from 'react';
import { ArrowUpRight, Plus, Search, X } from 'lucide-react';
import './_group.css';

type Topic = 'benefits' | 'tax' | 'digital';
type CaseStudy = {
  id: string;
  accent: string;
  topics: Topic[];
  kicker: string;
  title: string;
  figure: { num: string; label: string };
  context: string;
  did: string[];
  outcome: string;
  source: { label: string; href: string };
};
const topics: { value: Topic | 'all'; label: string }[] = [
  { value: 'all', label: 'All projects' },
  { value: 'benefits', label: 'SNAP and benefits' },
  { value: 'tax', label: 'Tax filing' },
  { value: 'digital', label: 'Online delivery' },
];
const cases: CaseStudy[] = [
  {
    id: 'sunbucks', accent: 'rust', topics: ['benefits'], kicker: 'Maryland Department of Human Services · 2025',
    title: 'SUN Bucks families to SNAP by text', figure: { num: '2,700+', label: 'enrolled in SNAP across all 24 Maryland jurisdictions' },
    context: 'Families getting SUN Bucks, the Summer EBT grocery benefit for children, were often eligible for SNAP but not enrolled.',
    did: ['Served as contract monitor for mRelief, the text campaign vendor.', 'Moved the launch from May, a poor time to reach school families, to the date SUN Bucks benefits were issued.'],
    outcome: 'The campaign ran September 9 to 17, 2025. It texted 170,700 households and enrolled 2,700+ in SNAP, about $5.5 million in benefits over six months.',
    source: { label: 'Maryland DHS, March 19, 2026', href: 'https://dhs.maryland.gov/targeted-outreach-narrows-snap-enrollment-gap-for-maryland-sun-bucks-families/' },
  },
  {
    id: 'navigators', accent: 'green', topics: ['benefits', 'tax'], kicker: 'Maryland Department of Human Services · 2025',
    title: 'Benefit navigators at free tax sites', figure: { num: '15', label: 'navigators in 4 jurisdictions in the first cohort' },
    context: 'Free tax sites and benefits offices served the same families, but separately.',
    did: ['Designed the model that places benefit navigators at Volunteer Income Tax Assistance sites, and led the build.', 'Wrote the application through which the state approved up to $400,000 in cash-match funding.', 'Wrote the navigators’ training material.'],
    outcome: '15 navigators served in Baltimore City, Baltimore County, Prince George’s County and Washington County in the 2025 cohort.',
    source: { label: 'Maryland DHS, Benefit Navigator Corps, September 11, 2026', href: 'https://dhs.maryland.gov/six-new-counties-join-maryland-department-of-human-services-benefit-navigator-corps-under-maryland-service-year-program/' },
  },
  {
    id: 'yei', accent: 'ochre', topics: ['tax'], kicker: 'City of Philadelphia, Department of Revenue · Tax year 2017',
    title: 'You Earned It Philly', figure: { num: '$36M', label: 'in federal refunds from 26,000+ returns at 20 City sites' },
    context: 'Many Philadelphians eligible for the Earned Income Tax Credit were not claiming it.',
    did: ['Ran the campaign’s second and third seasons.', 'Ran the awareness contract from start to finish: wrote the request for proposals, vetted bidders, selected the vendor and monitored the work.', 'Wrote and edited the City’s EITC reports.'],
    outcome: 'In tax year 2017: 26,000+ returns, $36 million in federal refunds, including $10.6 million in EITC, and $7.2 million in preparation fees avoided. Mailings reached 27,615 residents likely to be eligible.',
    source: { label: 'City of Philadelphia, 2018 EITC implementation report, PDF', href: 'https://www.phila.gov/media/20181128100255/2018-EITC-implementation-report.pdf' },
  },
  {
    id: 'virtual', accent: 'plum', topics: ['tax', 'digital'], kicker: 'Campaign for Working Families, Philadelphia · 2020',
    title: 'Free tax filing online in two weeks', figure: { num: 'About 6,000', label: 'virtual returns over two filing seasons' },
    context: 'COVID-19 closed the in-person free tax sites in March 2020, in the middle of filing season.',
    did: ['Brought Campaign for Working Families into Code for America’s GetYourRefund pilot as an early partner.', 'Built the virtual filing workflow with the site managers and had it running in two weeks.'],
    outcome: 'The workflow was live within two weeks of site closures and handled about 6,000 virtual returns over two filing seasons.',
    source: { label: 'GetYourRefund archived partner list (partnership only; timing and count are author-reported)', href: 'https://web.archive.org/web/20201202182908/https://www.getyourrefund.org/about-us' },
  },
  {
    id: 'chop', accent: 'rust', topics: ['tax'], kicker: 'Campaign for Working Families with Children’s Hospital of Philadelphia · Published 2021',
    title: 'Tax credits through a children’s hospital', figure: { num: 'Almost $700,000', label: 'in refunds from 337 returns over 2 years' },
    context: 'Families at a children’s hospital were missing tax credits they qualified for.',
    did: ['Ran Campaign for Working Families’ side of the Medical Financial Partnership.', 'Co-wrote the NEJM Catalyst article on the results, third of five authors.'],
    outcome: '337 returns over 2 years, bringing families almost $700,000 in refunds.',
    source: { label: 'NEJM Catalyst, March 17, 2021', href: 'https://doi.org/10.1056/CAT.20.0594' },
  },
];
const moreWork = [
  { lead: 'Taxpayer Opportunity Network, Prosperity Now.', body: 'I ran the network, which reached 10,000+ free tax practitioners, with learning events, weekly tax-season dispatches and an annual survey.' },
  { lead: 'Innovation Briefs, August 2023.', body: 'I conceived the series, interviewed the authors and published six briefs with the Tax Equity Funders Network.', writingLink: true },
  { lead: 'Prison Prep, 2021.', body: 'I conceived it and wrote the process plan with the Philadelphia Department of Prisons, then ran it unfunded on GetYourRefund as drop-off free tax preparation with local low-income taxpayer clinics.' },
  { lead: 'IRS Direct File, at Prosperity Now.', body: 'I sat on both national stakeholder committees, subject matter experts and outreach, and brought together United Way, Code for America, ideas42 and others for the IRS Direct File briefing in June 2023.' },
];
const nav = [['Home', '/'], ['Work', '/work'], ['Writing', '/writing'], ['Resume', '/resume'], ['Contact', '/contact']];

function Mark({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>;
  const i = text.toLowerCase().indexOf(query.toLowerCase());
  return i < 0 ? <>{text}</> : <>{text.slice(0, i)}<mark>{text.slice(i, i + query.length)}</mark>{text.slice(i + query.length)}</>;
}

function CaseCard({ c, index, query, defaultOpen = false }: { c: CaseStudy; index: number; query: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = `portfolio-case-panel-${c.id}`;
  const topicLabels = c.topics.map((t) => topics.find((x) => x.value === t)?.label ?? t);
  const q = query.trim();
  return (
    <li className={`case accent-${c.accent}${open ? ' is-open' : ''}`} data-testid={`card-case-${c.id}`}>
      <article aria-labelledby={`case-${c.id}`}>
        <div className="case-top"><span className="case-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <div className="case-main">
            <p className="case-kicker"><Mark text={c.kicker} query={q} /></p>
            <h2 id={`case-${c.id}`}><Mark text={c.title} query={q} /></h2>
            <p className="case-figure"><span className="num">{c.figure.num}</span>{' '}<span className="figure-label"><Mark text={c.figure.label} query={q} /></span></p>
            <ul className="case-tags" aria-label="Topics">{topicLabels.map((label) => <li key={label}>{label}</li>)}</ul>
          </div>
        </div>
        <button type="button" className="case-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((v) => !v)} data-testid={`button-toggle-case-${c.id}`}>
          <Plus className="case-toggle-icon" aria-hidden="true" size={18} />{open ? 'Hide details' : 'Context, what I did and outcome'}<span className="sr-only"> for {c.title}</span>
        </button>
        <div id={panelId} className="case-details" hidden={!open}>
          <div className="case-cols">
            <section><h3>Context</h3><p><Mark text={c.context} query={q} /></p></section>
            <section><h3>What I did</h3><ul>{c.did.map((item) => <li key={item}><Mark text={item} query={q} /></li>)}</ul></section>
            <section className="case-outcome"><h3>Outcome</h3><p><Mark text={c.outcome} query={q} /></p></section>
          </div>
        </div>
        <p className="case-source">Source: <a href={c.source.href} data-testid={`link-source-${c.id}`}>{c.source.label}<ArrowUpRight size={15} aria-hidden="true" className="ext" /></a></p>
      </article>
    </li>
  );
}

function PortfolioChrome() {
  const [open, setOpen] = useState(false);
  return <>
    <a className="skip-link" href="#portfolio-main">Skip to main content</a>
    <header className="site-header"><div className="wrap header-row">
      <a href="/" className="site-name"><span className="mark" aria-hidden="true">GO</span>Graham O’Neill</a>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="portfolio-work-nav" onClick={() => setOpen((v) => !v)}>
        <span className="menu-bars" aria-hidden="true" data-open={open} />{open ? 'Close' : 'Menu'}
      </button>
      <nav id="portfolio-work-nav" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Main"><ul>{nav.map(([label, href]) => <li key={href}><a href={href} aria-current={href === '/work' ? 'page' : undefined}>{label}</a></li>)}</ul></nav>
    </div></header>
  </>;
}

export function CurrentPortfolioWork() {
  const [topic, setTopic] = useState<Topic | 'all'>('all');
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const results = useMemo(() => cases.filter((item) => {
    if (topic !== 'all' && !item.topics.includes(topic)) return false;
    if (!q) return true;
    return [item.kicker, item.title, item.figure.num, item.figure.label, item.context, ...item.did, item.outcome, item.source.label].join(' ').toLowerCase().includes(q);
  }), [topic, q]);
  const counts = useMemo(() => {
    const count: Record<string, number> = { all: cases.length };
    for (const item of cases) for (const t of item.topics) count[t] = (count[t] ?? 0) + 1;
    return count;
  }, []);
  const reset = () => { setTopic('all'); setQuery(''); };
  return (
    <div className="portfolio-preview">
      <PortfolioChrome />
      <main id="portfolio-main"><div className="wrap">
        <header className="page-head">
          <p className="eyebrow">Case studies</p><h1>Work</h1>
          <p className="lede">Public services should work in real life, not just on paper. These five case studies span tax filing and public benefits, including examples of how I connected them. Each shows what I did, what changed, and the public record behind it.</p>
        </header>
        <section className="case-browser" aria-labelledby="case-browser-title">
          <h2 id="case-browser-title" className="case-browser-title">Browse projects by topic</h2>
          <div className="browser-controls">
            <fieldset className="case-filters" aria-describedby="case-filter-hint">
              <legend>Show projects about</legend>
              <p className="case-filter-hint" id="case-filter-hint">Select a topic to show related case studies. Choose all projects to reset.</p>
              <div className="case-filter-buttons">{topics.map((t) => <label key={t.value} className="case-filter" data-checked={topic === t.value}>
                <input type="radio" name="case-filter" value={t.value} checked={topic === t.value} onChange={() => setTopic(t.value)} data-testid={`radio-filter-${t.value}`} />
                <span>{t.label}</span><span className="count" aria-label={`${counts[t.value] ?? 0} projects`}>{counts[t.value] ?? 0}</span>
              </label>)}</div>
            </fieldset>
            <div className="search">
              <label htmlFor="case-search">Search case studies</label>
              <div className="search-box"><Search size={18} aria-hidden="true" />
                <input id="case-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try SNAP, Philadelphia, mRelief" autoComplete="off" data-testid="input-search" />
                {query && <button type="button" className="search-clear" onClick={() => setQuery('')} aria-label="Clear search" data-testid="button-clear-search"><X size={16} aria-hidden="true" /></button>}
              </div>
            </div>
          </div>
          <p className="result-count" role="status" aria-live="polite" data-testid="text-result-count">Showing {results.length} of {cases.length} projects</p>
          {results.length > 0 ? <ol className="cases">{results.map((c, i) => <CaseCard key={c.id} c={c} index={cases.indexOf(c)} query={query} defaultOpen={i === 0 && !q && topic === 'all'} />)}</ol> : (
            <div className="empty" data-testid="state-empty"><p className="empty-title">No case study matches that.</p><p className="muted">Try a broader word, or look through all five projects.</p><button type="button" className="button secondary" onClick={reset} data-testid="button-reset-filters">Show all projects</button></div>
          )}
        </section>
        <section aria-labelledby="more-title" className="more">
          <h2 id="more-title">More work</h2>
          <ul className="more-list">{moreWork.map((m) => <li key={m.lead}><strong>{m.lead}</strong> {m.body}{' '}{'writingLink' in m && m.writingLink && <><a href="/writing" data-testid="link-more-writing">See Writing</a>.</>}</li>)}</ul>
        </section>
      </div></main>
      <footer className="site-footer"><div className="wrap footer-grid">
        <p className="footer-line">Graham O’Neill makes complex public programs easier to use—and easier to run.</p>
        <ul className="footer-links"><li><a href="mailto:contact@grahamoneill.com">contact@grahamoneill.com</a></li><li><a href="https://www.linkedin.com/in/grahamoneill1">LinkedIn</a></li></ul>
        <p className="footer-note">No tracking, no cookies.</p>
      </div></footer>
    </div>
  );
}
