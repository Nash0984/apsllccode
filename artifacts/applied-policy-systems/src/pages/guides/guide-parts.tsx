import '../../styles/uswds-table.scss';
import './guides.css';
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { PageWithIndex, type PageIndexItem } from '../../components/on-this-page';
import { BackToTop } from '../../components/back-to-top';
import { Link } from 'react-router';
import { GridContainer } from '@trussworks/react-uswds';
import { GUIDES, GUIDES_CHECKED_ON, guide, guidePath, guideTopicLabel, type GuideSlug } from '../../content/guides';

/** The official pages the guides cite, one address each, so every guide links a rule the same way. */
export const SOURCES = {
  fnsAutomation: 'https://www.usda.gov/sites/default/files/guidance-documents/fns.snap-automation-revised-022425.pdf',
  cmsSmd26006: 'https://www.medicaid.gov/federal-policy-guidance/downloads/smd26006.pdf',
  cmsCeIfr: 'https://www.govinfo.gov/content/pkg/FR-2026-06-03/pdf/2026-11094.pdf',
  cmsCeIfrCorrection: 'https://www.govinfo.gov/content/pkg/FR-2026-06-29/pdf/C1-2026-11094.pdf',
  taylorVKennedy: 'https://www.govinfo.gov/content/pkg/USCOURTS-mdd-1_26-cv-03705/pdf/USCOURTS-mdd-1_26-cv-03705-0.pdf',
  massachusettsVOz: 'https://www.govinfo.gov/content/pkg/USCOURTS-mad-1_26-cv-12962/pdf/USCOURTS-mad-1_26-cv-12962-1.pdf',
  cmsCeMacproGuide: 'https://www.medicaid.gov/resources-for-states/downloads/macpro-ig-community-engagement-certain-adults.pdf',
  cmsCeVerificationSupplement: 'https://www.medicaid.gov/resources-for-states/downloads/magi-verification-plan-supplement-ce.pdf',
  ombM2521: 'https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf',
  ombM2522: 'https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-22-Driving-Efficient-Acquisition-of-Artificial-Intelligence-in-Government.pdf',
  nistAiRmf: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf',
  nistGenAiProfile: 'https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf',
  hhsPublicBenefitsAi: 'https://www.hhs.gov/sites/default/files/public-benefits-and-ai.pdf',
  eo14148: 'https://www.federalregister.gov/d/2025-01901',
  snapIntegrityOrder: 'https://www.whitehouse.gov/presidential-actions/2026/12/protecting-the-integrity-of-the-supplemental-nutrition-assistance-program/',
  fnsMeasures: 'https://www.fns.usda.gov/snap/qc/efficiency-effectiveness-measures',
  fnsCaperFy2025: 'https://www.fns.usda.gov/sites/default/files/resource-files/snap-qcfy25-caper.pdf',
  irsEitcParticipation2021: 'https://www.irs.gov/pub/irs-soi/24rpeitcunderclaimsty2021census.pdf',
  pl11921: 'https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm',
  hr11270: 'https://www.govinfo.gov/content/pkg/BILLS-119hr11270enr/xhtml/BILLS-119hr11270enr.html',
  fnsTolerance: 'https://www.fns.usda.gov/snap/qc/ett',
  fnsCola: 'https://www.fns.usda.gov/snap/allotment/cola',
  fnsColaMemo2026: 'https://www.usda.gov/sites/default/files/guidance-documents/fns.snap-cola-fy26memo.pdf',
  fnsColaMemo2027: 'https://www.usda.gov/sites/default/files/guidance-documents/fna.snap-cola2027.pdf',
  povertyGuidelines2026: 'https://www.federalregister.gov/documents/2026/01/15/2026-00755/annual-update-of-the-hhs-poverty-guidelines',
  fnsEbtProposedRule: 'https://www.federalregister.gov/documents/2026/10/23/2026-21658/supplemental-nutrition-assistance-program-electronic-benefits-transfer-card-security-measures',
  fnsEbtRia: 'https://downloads.regulations.gov/FNA-2026-0496-0002/content.pdf',
  kansasRelease: 'https://www.governor.ks.gov/Home/Components/News/News/1192/56',
  kansasOrder: 'https://content.govdelivery.com/attachments/KSOG/2026/12/21/file_attachments/3905562/EO%2026-08%20KDOL%20Cyberattack%20Response%20Executed.pdf',
  kansasDeclaration: 'https://www.kansastag.gov/DocumentCenter/View/4432/December-2026-Kansas-Department-of-Labor-Unemployment-Insurance-Cyberattack-Disaster-Declaration',
  dolCyberStatement: 'https://www.dol.gov/newsroom/releases/osec/osec20261211-0',
  apSsaCutoff: 'https://apnews.com/article/90ae60c2ee614593815484c1bacf6930',
  nistIdentity: 'https://pages.nist.gov/800-63-4/sp800-63.html',
  nistIdentityProofing: 'https://pages.nist.gov/800-63-4/sp800-63a.html',
  nistAal: 'https://pages.nist.gov/800-63-4/sp800-63b/aal/',
  nistAuthenticators: 'https://pages.nist.gov/800-63-4/sp800-63b/authenticators/',
  nistSyncable: 'https://pages.nist.gov/800-63-4/sp800-63b/syncable/',
  ombudsmanMyGov: 'https://www.ombudsman.gov.au/__data/assets/pdf_file/0022/331825/Actions-Speak-Volume-14-Assessing-Services-Australias-response-to-our-Keeping-myGov-secure-report.pdf',
  masDigitalBanking: 'https://www.mas.gov.sg/news/media-releases/2022/mas-and-abs-announce-measures-to-bolster-the-security-of-digital-banking',
  moneyLock: 'https://www.moneysense.gov.sg/scams/moneylock',
  pair: 'https://pair.gov.sg/',
  xRoad: 'https://x-road.global/data-exchange',
  dataTracker: 'https://www.eesti.ee/static/privaatsus/Data_Tracker.pdf',
  diiaPrivacy: 'https://diia.gov.ua/app_policy',
  ontarioPlaybook: 'https://www.ontario.ca/page/ontarios-data-centre-playbook',
  carnegieLoadBearing: 'https://carnegieendowment.org/research/2026/12/load-bearing-a-resilience-agenda-for-ai-use-in-critical-infrastructure',
} as const;

/** The CFR titles the guides cite: SNAP rules, Medicaid rules and the federal employee selection guidelines. */
const CFR_TITLE = { agriculture: '7', publicHealth: '42', labor: '29' } as const;

/** An eCFR section, or a paragraph in it, so a link opens on the words it cites. */
function ecfr(title: string, section: string, paragraph: string) {
  const base = `https://www.ecfr.gov/current/title-${title}/section-${section}`;
  return paragraph ? `${base}#p-${section}${paragraph}` : base;
}

/** cfr7('273.2', '(f)(3)') links to 7 CFR 273.2(f)(3), the SNAP rules. */
export const cfr7 = (section: string, paragraph = '') => ecfr(CFR_TITLE.agriculture, section, paragraph);
/** cfr42('435.952', '(c)') links to 42 CFR 435.952(c), the Medicaid rules. */
export const cfr42 = (section: string, paragraph = '') => ecfr(CFR_TITLE.publicHealth, section, paragraph);
/** cfr29('1607.4') links to 29 CFR 1607.4, the four-fifths rule. */
export const cfr29 = (section: string, paragraph = '') => ecfr(CFR_TITLE.labor, section, paragraph);

export function Cite({ href, children }: { href: string; children: ReactNode }) {
  return <a className="usa-link" href={href}>{children}</a>;
}

/** The rule behind a point, with its source's own words. */
export function Rule({ children }: { children: ReactNode }) {
  return (
    <p className="guide-rule">
      <span className="guide-rule__label">The rule: </span>
      {children}
    </p>
  );
}

/** The part of a point that is the firm's advice, so no reader takes it for a requirement. */
export function GoodPractice({ children }: { children: ReactNode }) {
  return (
    <p className="guide-rule guide-rule--practice">
      <span className="guide-rule__label">Good practice: </span>
      {children}
    </p>
  );
}

/**
 * A table that stacks into labeled rows on a phone (USWDS stacked table), so no column scrolls off screen.
 * The first column is each row's header. On a wide screen the On this page list takes a column beside the
 * guide, so a table wider than what is left scrolls sideways inside its own box instead of running under
 * the list. The box takes keyboard focus so it can be scrolled without a mouse (WCAG 2.1.1).
 */
export function GuideTable({ caption, headers, rows }: { caption: string; headers: string[]; rows: ReactNode[][] }) {
  return (
    <div className="guide-table-scroll" role="region" aria-label={caption} tabIndex={0}>
      <table className="usa-table usa-table--stacked usa-table--borderless guide-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            {headers.map((header) => <th key={header} scope="col">{header}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                cellIndex === 0
                  ? <th key={cellIndex} scope="row" data-label={headers[0]}>{cell}</th>
                  : <td key={cellIndex} data-label={headers[cellIndex]}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const PRINT_CLASS = 'guide-print-one-page';

/** Prints a guide's one-page sheet on its own: the page hides everything else while this class is on the body. */
function usePrintOnePage() {
  useEffect(() => {
    const after = () => { document.body.classList.remove(PRINT_CLASS); };
    window.addEventListener('afterprint', after);
    return () => { window.removeEventListener('afterprint', after); after(); };
  }, []);
  return () => { document.body.classList.add(PRINT_CLASS); window.print(); };
}

interface PrintSheetProps {
  label: string;
  intro: string;
  button: string;
  testId: string;
  /** Leaves the sheet off the screen, for a page that already shows the same rows with their sources. */
  printOnly?: boolean;
  children: ReactNode;
}

/** A sheet a reader can print on its own, with the button that prints it. */
export function PrintSheet({ label, intro, button, testId, printOnly = false, children }: PrintSheetProps) {
  const print = usePrintOnePage();
  return (
    <>
      <p>{intro}</p>
      <p>
        <button type="button" className="usa-button" onClick={print} data-testid={`button-print-${testId}`}>{button}</button>
      </p>
      <section className={printOnly ? 'guide-one-page guide-one-page--print-only' : 'guide-one-page'} aria-label={label} data-testid={`section-printable-${testId}`}>
        {children}
      </section>
    </>
  );
}

/** Steps or terms to put in place, shown with the check mark the Services page uses for deliverables. */
export function CheckList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="usa-icon-list guide-checklist">
      {items.map((item, index) => (
        <li key={index} className="usa-icon-list__item">
          <div className="usa-icon-list__icon text-primary">
            <svg className="usa-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24">
              <path fill="currentColor" d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
            </svg>
          </div>
          <div className="usa-icon-list__content">{item}</div>
        </li>
      ))}
    </ul>
  );
}

/**
 * The guide's own section headings, read from the page as the USWDS in-page navigation reads them. Each heading
 * carries its own id in the guide's source. A guide that switches what it shows, such as the jurisdiction tables,
 * is read again when its headings change.
 */
function useGuideContents() {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<PageIndexItem[]>([]);
  useLayoutEffect(() => {
    const body = bodyRef.current;
    if (!body) return undefined;
    let last = '';
    const read = () => {
      const headings = Array.from(body.querySelectorAll<HTMLHeadingElement>('h2[id]'));
      const next = JSON.stringify(headings.map((heading) => [heading.id, heading.textContent]));
      if (next === last) return;
      last = next;
      setItems(headings.map((heading) => ({ id: heading.id, label: heading.textContent ?? '' })));
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
  return { bodyRef, items };
}

/** Every guide page: its head, its body, the full list of sources, and the other guides. */
export function GuidePage({ slug, lede, sources, checked, children }: {
  slug: GuideSlug;
  /** Replaces the sentence on how the rules were checked, for a guide whose values are not all quoted. */
  checked?: ReactNode;
  /** The answer, first: what the guide tells the reader to do. */
  lede: ReactNode;
  sources: ReactNode[];
  children: ReactNode;
}) {
  const current = guide(slug);
  const titleId = `${slug}-title`;
  const contents = useGuideContents();
  return (
    <>
      <section className="site-page-head" aria-labelledby={titleId}>
        <GridContainer>
          <div className="guide-head-meta">
            <p className="site-eyebrow site-eyebrow--dark">
              <Link className="usa-link" to="/guides">Guides</Link>
            </p>
            <span className="guides-topic-tag">{guideTopicLabel(current.topic)}</span>
          </div>
          <h1 id={titleId} className="font-heading-2xl margin-top-1">{current.title}</h1>
          <p className="usa-intro measure-5">{lede}</p>
          <p className="text-base-dark margin-bottom-0">
            <strong>For:</strong> {current.forWhom}. {checked ?? `Each rule was checked against its source on ${GUIDES_CHECKED_ON}.`}
          </p>
        </GridContainer>
      </section>
      <GridContainer className="padding-y-6">
        <PageWithIndex items={contents.items} testId="nav-guide-index">
          <div className="usa-prose guide-body" ref={contents.bodyRef}>
            {children}
            <h2 id="sources">Sources</h2>
            <ul>
              {sources.map((source, index) => <li key={index}>{source}</li>)}
            </ul>
          </div>
        </PageWithIndex>
        <section
          className="guide-next-steps"
          aria-labelledby="guide-next-steps-title"
          data-testid="section-guide-next-steps"
        >
          <h2 id="guide-next-steps-title" className="font-heading-md margin-top-0">Put this guide to work</h2>
          <div className="guide-next-steps__grid">
            <div className="guide-next-steps__panel">
              <h3>Related tools</h3>
              <ul className="usa-list margin-top-0 margin-bottom-0">
                {current.relatedTools.map((tool) => (
                  <li key={tool.href}>
                    <Link className="usa-link" to={tool.href} data-testid="link-guide-related-tool">
                      {tool.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="guide-next-steps__panel">
              <h3>Work with us</h3>
              <p>
                {current.contactTopic === 'requirements'
                  ? 'Need testable requirements, sample cases or contract checks tied to these rules before a vendor release?'
                  : 'Need help mapping this rule to your forms, notices, caseworker checklists or operational timeline?'}
              </p>
              <Link
                className="usa-button"
                to={`/contact?topic=${current.contactTopic}`}
                data-testid="link-guide-contact"
              >
                Talk about your project
              </Link>
            </div>
          </div>
        </section>
        <nav className="margin-top-6 border-top-1px border-base-lighter padding-top-3" aria-label="Other guides">
          <h2 className="font-heading-md margin-top-0">Other guides</h2>
          <ul className="guide-other-grid">
            {GUIDES.filter((item) => item.slug !== slug).map((item) => (
              <li key={item.slug}>
                <Link className="usa-link" to={guidePath(item.slug)}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <BackToTop />
      </GridContainer>
    </>
  );
}
