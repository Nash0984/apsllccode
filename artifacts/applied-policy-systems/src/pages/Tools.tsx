import { Fragment, useId, useMemo, useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router';
import { GridContainer, Icon } from '@trussworks/react-uswds';
import { ProgramCaseVideos } from './program-case-videos';
import { QcPlatformVideos } from './qc-platform-videos';
import { ToolWalkthrough } from '../components/tool-parts';
import { TOOL_VIDEOS, type ToolVideo } from '../content/tool-videos';
import { guide, guidePath, type GuideSlug } from '../content/guides';
import { PageWithIndex } from '../components/on-this-page';
import { BackToTop } from '../components/back-to-top';
import { useToolLinks } from '../content/useToolLinks.ts';
import type { ToolLinkId, ToolLinks } from '../../server/toolLinks.ts';
import '../styles/tool-shell';
import './tools/tools.css';

// The same tools, in the same rows, as the Tools page on grahamoneill.com. Only the voice differs.

// The addresses of tools on their own sites are backend settings (server/toolLinks.ts), not code.

const IN_BROWSER = 'Runs in your browser. Nothing you type is sent.';
const OWN_SITE = 'Opens on its own site.';

type RuntimeId = 'browser' | 'own-site' | 'walkthroughs';
type AudienceId = 'residents' | 'navigators' | 'agencies';

const RUNTIME_FILTERS: readonly { id: 'all' | RuntimeId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'browser', label: 'In your browser' },
  { id: 'own-site', label: 'Opens on its own site' },
  { id: 'walkthroughs', label: 'Walkthrough recordings' },
];

const AUDIENCE_FILTERS: readonly { id: 'all' | AudienceId; label: string }[] = [
  { id: 'all', label: 'All audiences' },
  { id: 'residents', label: 'Residents and workers' },
  { id: 'navigators', label: 'Navigators and tax sites' },
  { id: 'agencies', label: 'Agency teams' },
];

type Tool = {
  id: string;
  name: string;
  /** A page on this site. A tool on its own address has a `linkId` and no `href`. */
  href?: string;
  /** The setting that holds the address of a tool that opens on its own site. */
  linkId?: ToolLinkId;
  /** True when the tool opens on its own address instead of a page on this site. */
  external?: boolean;
  action: string;
  testId: string;
  answers: string;
  /** The problem the tool solves and the burden it takes off the person or the agency. */
  purpose: string;
  forWhom: string;
  where: string;
  runtime: RuntimeId;
  audiences: readonly AudienceId[];
  /** Our guides that go deeper on what the tool shows. */
  guides?: GuideSlug[];
  /** Its walkthrough video, the same one its own page shows. */
  video?: ToolVideo;
  /** Set when `more` holds recordings, so the row says it has video. */
  recordings?: true;
  /** Closed notes and media under the row: what to know before opening it, or its recordings. */
  more?: ReactNode;
};

/** Every tool, one row each in the same order of parts: name, what it answers, why it helps, who it is for, where it runs, the action and its walkthrough video. */
const TOOLS: Tool[] = [
  {
    id: 'tool-screening',
    name: 'Tax Help and Benefits in One Visit',
    href: '/tools/tax-credits-and-benefits-screening',
    action: 'Open the intake',
    testId: 'link-tool-tax-credits-run',
    answers: 'A family\'s federal refund and any earned income tax credit their jurisdiction offers where the rules support it, then a check of selected food, health, energy, school meal and cash help programs from the same intake, plus the 12-month federal tax refund asset exclusion check (26 U.S.C. 6409). SNAP estimates include standard utility allowances where the shared rules hold them.',
    purpose: 'Tax help and benefits help often mean two visits and the same questions twice. This shows the next steps and where one program opens another, and the taxpayer chooses which checks may use their tax answers and what a referral may share. It adds up the year after the visit and gives the family a plan to take home.',
    forWhom: 'Free tax site teams and benefits outreach partners',
    where: IN_BROWSER,
    runtime: 'browser',
    audiences: ['navigators', 'residents'],
    video: TOOL_VIDEOS['tax-credits-and-benefits-screening'],
    guides: ['verify-what-the-rules-require'],
  },
  {
    id: 'tool-benefit-cliff-explorer',
    name: 'Pay Raise and Benefit Change Calculator',
    href: '/tools/benefit-cliff-explorer',
    action: 'Compare a pay change',
    testId: 'link-tool-benefit-cliff-explorer-run',
    answers: 'SNAP and tax credits only (excludes Medicaid and child care). Quick hourly wage and shift check without a full tax intake. Compares a current wage and schedule against a proposed raise or extra shift using pinned SNAP, federal tax credit, jurisdiction EITC and 7.65% payroll tax rules across 50 States and DC.',
    purpose: 'Replaces guesswork about losing SNAP or tax credits with exact dollar changes, marginal retention per $100 earned and the wage where SNAP stops.',
    forWhom: 'Workers weighing extra shifts, benefits navigators, workforce coaches and policy staff',
    where: IN_BROWSER,
    runtime: 'browser',
    audiences: ['residents', 'navigators', 'agencies'],
  },
  {
    id: 'tool-immigration-status',
    name: 'Benefits by Immigration Status',
    href: '/tools/benefits-by-immigration-status',
    action: 'Look up a card',
    testId: 'link-tool-immigration-status-run',
    answers: 'Which of 19 federal programs a person may qualify for since H.R. 1 and T.D. 10064, based on the code on their card. The answer starts with food, health and cash help, and a green card\'s date shows when the five-year wait ends. Seven jurisdictions add their own rules for Medicaid and CHIP, SNAP and TANF; New York City follows New York rules, and Philadelphia follows Pennsylvania rules. In 33 more, it says which green card holders get Medicaid or CHIP with no five-year wait.',
    purpose: 'One card can mean a different answer for each program, and staff often read each rule by hand. This gives one answer for each program with its source, so a person is not turned away from help they can get.',
    forWhom: 'Caseworkers, benefits navigators, legal aid and community partners',
    where: IN_BROWSER,
    runtime: 'browser',
    audiences: ['navigators', 'agencies'],
    video: TOOL_VIDEOS['benefits-by-immigration-status'],
  },
  {
    id: 'tool-form-checker',
    name: 'Medical Exemption Form Checker',
    href: '/tools/medical-exemption-form-checker',
    action: 'Check a form',
    testId: 'link-tool-form-checker-run',
    answers: 'Whether a person needs a SNAP or Medicaid medical exemption form at all, and whether a form asks for more than the federal rules. It can read the form from a PDF or a photo.',
    purpose: 'H.R. 1 puts more people under SNAP and Medicaid work rules, so more people are asked for a medical exemption form. This shows the least paperwork the federal rules require, with a model form and a short letter, so no one fills in more than that.',
    forWhom: 'People asked for the form, the providers who sign it, caseworkers and the agencies that write it',
    where: 'Runs in your browser. Nothing you type or upload is sent.',
    runtime: 'browser',
    audiences: ['residents', 'navigators', 'agencies'],
    video: TOOL_VIDEOS['medical-exemption-form-checker'],
    guides: ['medicaid-community-engagement-operational-readiness', 'verify-what-the-rules-require'],
  },
  {
    id: 'tool-pathway-planner',
    name: 'Cross-Enrollment Pathway and Privacy Planner',
    href: '/tools/cross-enrollment-pathway-planner',
    action: 'Plan a pathway',
    testId: 'link-tool-pathway-planner-run',
    answers: 'Check federal tax privacy boundaries across cross-enrollment channels, model Medicaid ex parte renewal gains, compare conversion tiers, and track 2027 operational deadlines.',
    purpose: 'Shows which handoffs the rules allow before anyone builds one.',
    forWhom: 'Agency program staff, free tax-site coordinators and policy teams',
    where: IN_BROWSER,
    runtime: 'browser',
    audiences: ['agencies', 'navigators'],
  },
  {
    id: 'tool-denial-cure-hearing',
    name: 'SNAP and Medicaid Denial and Hearing Deadlines',
    href: '/tools/denial-cure-and-fair-hearing-calculator',
    action: 'Check deadlines',
    testId: 'link-tool-denial-cure-hearing-run',
    answers: 'Federal SNAP and Medicaid aid-paid-pending, reopening and 90-day fair hearing windows, acceptable alternative proof for 8 denial reasons and a printable hearing request.',
    purpose: 'Gives residents and navigators the exact federal deadline and immediate cure steps before benefits stop over missing paperwork.',
    forWhom: 'Residents facing a denial or termination, navigators, legal aid and caseworkers',
    where: IN_BROWSER,
    runtime: 'browser',
    audiences: ['residents', 'navigators', 'agencies'],
    guides: ['verify-what-the-rules-require', 'snap-fy2027-admin-match-and-error-rate-triage'],
  },
  {
    id: 'tool-plain-language-glossary',
    name: 'Plain Language Benefits Glossary',
    href: '/tools/plain-language-public-benefits-glossary',
    action: 'Look up a term',
    testId: 'link-tool-plain-language-glossary-run',
    answers: 'What a benefits word means in plain words and the rule behind it, whether a notice reads plainly, and whether a text message is short enough and free of scam patterns. It also prints a checklist for answering an IRS letter or fixing a rejected e-file.',
    purpose: 'Hard words in notices lead people to stop reading, miss a deadline and lose help. This gives each term plain words with its rule, so a writer can change the words without changing the rule.',
    forWhom: 'Residents, benefits navigators and agency staff who write notices and screens',
    where: IN_BROWSER,
    runtime: 'browser',
    audiences: ['residents', 'navigators', 'agencies'],
    video: TOOL_VIDEOS['plain-language-public-benefits-glossary'],
  },
  {
    id: 'tool-policy-navigator',
    name: 'Tax and Benefits Policy Navigator',
    linkId: 'policyNavigator',
    external: true,
    action: 'Open the policy navigator',
    testId: 'link-tool-policy-navigator-run',
    answers: 'What a household may qualify for, exact income cliffs and the smallest set of reasons behind a denial, plain-language bilingual notices, what a rule says in its sources\' own words, and how a rule changed between two years, for federal rules and the jurisdictions it covers.',
    purpose: 'Tax and benefit rules sit in different manuals and change on different dates. This keeps them in one place, dated and quoted, so staff check one source instead of several.',
    forWhom: 'Benefits navigators, outreach groups and policy staff',
    where: OWN_SITE,
    runtime: 'own-site',
    audiences: ['navigators', 'agencies'],
    guides: ['guardrails-that-protect-access'],
    more: (
      <details className="tools-tip">
        <summary>Before you open it</summary>
        <p id="tool-policy-navigator-note">
          Its REST API and MCP server let other software and AI assistants ask the same questions, with signed
          verification records for partner tools. Its chat sends a question to an outside AI provider only when
          you choose that option and agree. Results are estimates, and the agency that runs each program decides. The
          first load may take a moment.
        </p>
      </details>
    ),
  },
  {
    id: 'tool-tax-roundtable',
    name: 'Free Tax Prep Roundtable',
    linkId: 'taxRoundtable',
    external: true,
    action: 'Open the tax reference',
    testId: 'link-tool-tax-roundtable-run',
    answers: 'IRS-cited how-to guides, publication corrections, effective-dated tax numbers, IRS notice and e-file reject checklists, a browser-only refundable credits check, six desk calculators, printable handouts, coordinator operations and a cited tax law assistant for VITA and TCE sites.',
    purpose: 'Volunteers often search separate IRS publications during a live tax-site visit. This keeps the answers, numbers and source citations in one place, while blocking Social Security numbers, emails and phone numbers in the browser before search or feedback is sent.',
    forWhom: 'VITA and TCE volunteers, quality reviewers and site coordinators',
    where: OWN_SITE,
    runtime: 'own-site',
    audiences: ['navigators'],
    guides: ['verify-what-the-rules-require'],
    more: (
      <details className="tools-tip">
        <summary>Before you open it</summary>
        <p id="tool-tax-roundtable-note">
          This is an independent volunteer reference, not an official IRS website, and it does not prepare returns or
          book appointments. Never enter a client&apos;s name, Social Security number or other personal details.
        </p>
      </details>
    ),
  },
  {
    id: 'tool-vita-tax-preparation',
    name: 'VITA Tax Preparation Practice Site',
    linkId: 'vitaTaxPreparation',
    external: true,
    action: 'Open the practice site',
    testId: 'link-tool-vita-tax-preparation-run',
    answers: 'One practice site for volunteer tax preparation, from intake and Form 1040 calculations through quality review, Form 8879 practice signing, returning-client lookup and Pennsylvania PA-40 drafts. Supports 2025 and 2026 rules; 2026 stays marked as draft where IRS or Pennsylvania forms are not final.',
    purpose: 'Free tax sites coordinate taxpayers, spouses, preparers, quality reviewers and site coordinators on the same return while enforcing separation of duties and dated rule checks. This keeps each role, checklist and practice signature in one workflow.',
    forWhom: 'VITA site coordinators, volunteer preparers, quality reviewers and tax-site partners',
    where: OWN_SITE,
    runtime: 'own-site',
    audiences: ['navigators'],
    guides: ['verify-what-the-rules-require'],
    more: (
      <details className="tools-tip">
        <summary>Before you open it</summary>
        <p id="tool-vita-tax-preparation-note">
          Includes pre-seeded practice roles for taxpayer, spouse, preparer, quality reviewer and site coordinator. All
          households use made-up numbers starting with 900-70. Do not enter real personal or taxpayer information, and
          nothing is sent to the IRS or any tax agency. The site sleeps after 5 to 10 idle minutes, so the first load
          can take a moment (reload once if needed), and practice data resets on wake and every 6 hours awake.
        </p>
      </details>
    ),
  },
  {
    id: 'tool-partner-change-reporting',
    name: 'Community Partner Reporting System',
    linkId: 'partnerReporting',
    external: true,
    action: 'Open the partner reporting system',
    testId: 'link-tool-partner-change-reporting-run',
    answers: 'A household answers one short screening and can apply for six programs at once, including SNAP, Medicaid, WIC and heating help, answering each question once. It also sees whether SNAP can come within 7 days. Community organizations send signed reports of a person\'s SNAP or Medicaid work hours or exemption, and agency staff review them and see each month\'s result. Staff can also run a volunteer tax help (VITA) workflow, from preparing a return through quality review to previews of the federal return and the jurisdiction return. The previews are not ready to file.',
    purpose: 'Work rules under H.R. 1 ask more people to show their hours each month, and the proof often sits with a job program or food pantry. This lets that organization send it to the agency only with the person\'s yes, so the person does not carry papers between them. The application asks each question once for every program, so a household does not repeat the same facts for each benefit.',
    forWhom: 'Households applying for benefits, community organizations, agency caseworkers and the people whose hours they report',
    where: OWN_SITE,
    runtime: 'own-site',
    audiences: ['residents', 'navigators', 'agencies'],
    guides: ['verify-what-the-rules-require'],
    more: (
      <details className="tools-tip">
        <summary>Before you open it</summary>
        <p id="tool-partner-change-reporting-note">
          The link opens Apply, and the top bar reaches Your case, Community partners and Staff sign in. Anyone can try the application with a made-up agency, and nothing typed there is saved. The API directory is
          open to anyone too. Organizations send reports through the signed API that the directory describes, so the site
          has no form for sending one, and a person gives consent with a one-time code. The staff screens need a staff
          account, and staff can review Medicaid records before asking for more.
          The organizations, cases and keys are sample records, and the tax return fields are real fields, so do not
          enter personal information anywhere on the public copy.
        </p>
      </details>
    ),
  },
  {
    id: 'tool-program-cases',
    name: 'Benefits Program Case System',
    linkId: 'programCases',
    external: true,
    action: 'Open the case system',
    testId: 'link-tool-program-cases-run',
    answers: 'One program case, from the facts a resident files to a staff decision, with a rule check and a practice receipt.',
    purpose: 'Each program keeps its own case, so the facts for one program do not spill into another. Every figure ties to its source, and every decision stays with a person on staff.',
    forWhom: 'Caseworkers, residents and community partners',
    where: 'The recordings show practice records in a test version. It has no public address yet.',
    runtime: 'walkthroughs',
    audiences: ['residents', 'navigators', 'agencies'],
    recordings: true,
    more: (
      <>
        <details className="tools-tip">
          <summary>Before you watch</summary>
          <p id="tool-program-cases-note">
            Medicaid is the example program, and each program keeps its own case. A rule check supports the review, and
            staff make the decision. The practice receipt is not a filing, and no agency receives it.
          </p>
        </details>
        <ProgramCaseVideos />
      </>
    ),
  },
  {
    id: 'tool-quality-control',
    name: 'Benefits Quality Control System',
    linkId: 'qcPlatform',
    external: true,
    action: 'Open the quality control system',
    testId: 'link-tool-quality-control-run',
    answers: 'A SNAP quality control review from the case record to supervisor clearance, with policy guidance, quality checks, reporting and audit history.',
    purpose: 'Starting in fiscal year 2030, a jurisdiction\'s SNAP payment error rate sets its share of benefit costs. The first year uses the rate for fiscal year 2027, which began October 1, 2026. This keeps each review, its rules and its sign-offs in one place, so reviewers spend their time on the case instead of tracking papers.',
    forWhom: 'Agency quality control reviewers, supervisors and payment accuracy teams',
    where: OWN_SITE,
    runtime: 'own-site',
    audiences: ['agencies'],
    guides: ['snap-fy2027-admin-match-and-error-rate-triage', 'guardrails-that-protect-access', 'access-metrics-for-ai-tools'],
    recordings: true,
    more: (
      <>
        <details className="tools-tip">
          <summary>Before you open it</summary>
          <p id="tool-quality-control-note">
            The walkthroughs show the system with practice cases. You can create a practice account or sign in with
            an authorized staff account.
          </p>
        </details>
        <QcPlatformVideos />
      </>
    ),
  },
];

function runtimeFilterCount(id: 'all' | RuntimeId) {
  return id === 'all' ? TOOLS.length : TOOLS.filter((tool) => tool.runtime === id).length;
}

function parseRuntime(value: string | null): 'all' | RuntimeId {
  return value === 'browser' || value === 'own-site' || value === 'walkthroughs' ? value : 'all';
}

function parseAudience(value: string | null): 'all' | AudienceId {
  return value === 'residents' || value === 'navigators' || value === 'agencies' ? value : 'all';
}

const RUNTIME_BADGE_LABELS: Record<RuntimeId, string> = {
  browser: 'In your browser',
  'own-site': 'Opens on its own site',
  walkthroughs: 'Walkthrough recordings',
};

function ToolLink({ tool, links, className, testId, children }: { tool: Tool; links: ToolLinks; className?: string; testId?: string; children: ReactNode }) {
  if (tool.linkId) {
    const address = links[tool.linkId];
    // No address in the settings: say so in plain words instead of linking to a page that does not load.
    if (address === '') return className ? <span className="tools-unavailable" data-testid={testId}>Not available right now</span> : <>{children}</>;
    return <a className={className} href={address} data-testid={testId}>{children}</a>;
  }
  return <Link className={className} to={tool.href ?? '/tools'} data-testid={testId}>{children}</Link>;
}

export default function Tools() {
  const links = useToolLinks();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const searchId = useId();
  const runsLabelId = useId();
  const audienceLabelId = useId();
  const filtersPanelId = useId();

  const activeRuns = parseRuntime(searchParams.get('runs'));
  const activeAudience = parseAudience(searchParams.get('audience'));
  const searchQuery = searchParams.get('q') ?? '';
  const trimmedQuery = searchQuery.trim().toLowerCase();
  const hasActiveFilter = activeRuns !== 'all' || activeAudience !== 'all' || trimmedQuery !== '';

  function updateFilters(nextRuns: 'all' | RuntimeId, nextAudience: 'all' | AudienceId, nextQuery: string) {
    const nextParams = new URLSearchParams();
    if (nextRuns !== 'all') nextParams.set('runs', nextRuns);
    if (nextAudience !== 'all') nextParams.set('audience', nextAudience);
    if (nextQuery.trim() !== '') nextParams.set('q', nextQuery);
    setSearchParams(nextParams, { replace: true });
  }

  const visibleTools = useMemo(() => TOOLS.filter((tool) => {
    if (activeRuns !== 'all' && tool.runtime !== activeRuns) return false;
    if (activeAudience !== 'all' && !tool.audiences.includes(activeAudience)) return false;
    if (trimmedQuery !== '') {
      const haystack = `${tool.name} ${tool.purpose} ${tool.answers} ${tool.forWhom}`.toLowerCase();
      if (!haystack.includes(trimmedQuery)) return false;
    }
    return true;
  }), [activeRuns, activeAudience, trimmedQuery]);

  const visibleIndex = useMemo(
    () => visibleTools.map((tool) => ({ id: tool.id, label: tool.name, testId: `link-index-${tool.id}` })),
    [visibleTools],
  );

  return (
    <GridContainer>
      <div className="tool-page">
      <header className="page-head">
        <p className="eyebrow">Tools</p>
        <h1>Tools</h1>
        <p className="lede">
          Tools for people who use public programs and the people who help them. In every tool that runs in your
          browser, nothing you enter leaves your device, and each answer links to its source with the day it was last
          checked. <Link to="/tools/source-changes" data-testid="link-source-changes">Source changes</Link> lists each
          change to those sources. Software can call the same rules through our{' '}
          <Link to="/tools/rules-api-guide" data-testid="link-rules-api-guide">rules API</Link>.
        </p>
      </header>

      <search aria-label="Filter tools" className="tools-filter-bar" data-testid="tools-filter-bar">
        <button
          type="button"
          className="tools-filter-toggle"
          aria-expanded={mobileFiltersOpen}
          aria-controls={filtersPanelId}
          onClick={() => { setMobileFiltersOpen((open) => !open); }}
          data-testid="button-toggle-tool-filters"
        >
          <span>Filter and search tools</span>
          <span className="tools-filter-toggle-hint" aria-hidden="true">
            {hasActiveFilter ? 'Filters active' : 'Choose filters'}
          </span>
        </button>
        <div
          id={filtersPanelId}
          className={`tools-filter-controls${mobileFiltersOpen ? ' tools-filter-controls--open' : ''}`}
          data-testid="tools-filter-controls"
        >
          <div className="tools-filter-row" role="group" aria-labelledby={runsLabelId}>
            <p id={runsLabelId} className="tools-filter-label">Where it runs</p>
            {RUNTIME_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className="tools-filter-chip"
                aria-pressed={activeRuns === filter.id}
                onClick={() => { updateFilters(filter.id, activeAudience, searchQuery); }}
                data-testid={`button-filter-runs-${filter.id}`}
              >
                {filter.label} ({runtimeFilterCount(filter.id)})
              </button>
            ))}
          </div>
          <div className="tools-filter-row" role="group" aria-labelledby={audienceLabelId}>
            <p id={audienceLabelId} className="tools-filter-label">Who it is for</p>
            {AUDIENCE_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className="tools-filter-chip"
                aria-pressed={activeAudience === filter.id}
                onClick={() => { updateFilters(activeRuns, filter.id, searchQuery); }}
                data-testid={`button-filter-audience-${filter.id}`}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div className="tools-filter-search">
            <label className="usa-label" htmlFor={searchId}>Search tools</label>
            <input
              id={searchId}
              type="search"
              className="usa-input"
              value={searchQuery}
              onChange={(event) => { updateFilters(activeRuns, activeAudience, event.target.value); }}
              data-testid="input-tools-search"
            />
          </div>
        </div>
        <div className="tools-filter-meta">
          <p role="status" aria-live="polite" data-testid="text-tools-count">
            Showing {visibleTools.length} of {TOOLS.length} tools
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              className="usa-button usa-button--outline"
              onClick={() => { updateFilters('all', 'all', ''); }}
              data-testid="button-tools-reset-filters"
            >
              Show all tools
            </button>
          )}
        </div>
      </search>

      {visibleTools.length === 0 ? (
        <div className="tools-empty" data-testid="tools-empty">
          <p>No tools match those filters.</p>
          <button
            type="button"
            className="usa-button usa-button--outline"
            onClick={() => { updateFilters('all', 'all', ''); }}
          >
            Show all tools
          </button>
        </div>
      ) : (
      <PageWithIndex items={visibleIndex} testId="nav-tools-index">
      <ul className="tools-list" aria-label="Tools">
        {visibleTools.map((tool) => (
          <li key={tool.id} className="tools-item" data-page-section>
            <p className="tools-card-badges">
              <span className={`tools-badge tools-badge--${tool.runtime}`}>
                {RUNTIME_BADGE_LABELS[tool.runtime]}
              </span>
            </p>
            <h2 id={tool.id}><ToolLink tool={tool} links={links}>{tool.name}</ToolLink></h2>
            <p className="tools-purpose">{tool.purpose}</p>
            <details className="tools-details">
              <summary>{tool.video || tool.recordings ? 'What it covers, with video' : 'What it covers'}</summary>
              <p>{tool.answers}</p>
              <p className="tools-for"><span>For</span> {tool.forWhom}</p>
              <p className="tools-for"><span>Where</span> {tool.where}</p>
              {tool.guides && (
                <p className="tools-for">
                  <span>{tool.guides.length > 1 ? 'Guides' : 'Guide'}</span>{' '}
                  {tool.guides.map((slug, index) => (
                    <Fragment key={slug}>
                      {index > 0 && ', '}
                      <Link to={guidePath(slug)}>{guide(slug).title}</Link>
                    </Fragment>
                  ))}
                </p>
              )}
              {(tool.video || tool.more) && (
                <div className="tools-more">
                  {tool.more}
                  {tool.video && <ToolWalkthrough video={tool.video} />}
                </div>
              )}
            </details>
            <p className="tools-action">
              <ToolLink tool={tool} links={links} className="button" testId={tool.testId}>
                {tool.action}
                {tool.external && <Icon.Launch aria-hidden={true} focusable={false} className="btn-arrow" />}
              </ToolLink>
            </p>
          </li>
        ))}
      </ul>
      </PageWithIndex>
      )}
      <section className="tools-next-step" aria-labelledby="tools-next-step-title">
        <h2 id="tools-next-step-title">Need help bringing this into your office?</h2>
        <p>
          Talk with us about using our public API or setting up a short operations or vendor review for your agency.
        </p>
        <div className="tools-next-step__actions">
          <Link className="button" to="/contact?topic=rules-api&option=rules-api-evaluation">
            Ask about the API
          </Link>
          <Link className="button secondary" to="/services#starting-options">
            See starting options
          </Link>
        </div>
      </section>
      <BackToTop />
      </div>
    </GridContainer>
  );
}
