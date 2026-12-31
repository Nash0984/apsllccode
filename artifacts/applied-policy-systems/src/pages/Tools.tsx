import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router';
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
import './tools/tools.css';

// The same tools, in the same rows, as the Tools page on grahamoneill.com. Only the voice differs.

// The addresses of tools on their own sites are backend settings (server/toolLinks.ts), not code.

const IN_BROWSER = 'Runs in your browser. Nothing you type is sent.';
const OWN_SITE = 'Opens on its own site.';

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
  /** Our guides that go deeper on what the tool shows. */
  guides?: GuideSlug[];
  /** Its walkthrough video, the same one its own page shows. */
  video?: ToolVideo;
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
    guides: ['verify-what-the-rules-require'],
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
    video: TOOL_VIDEOS['tax-and-benefits-policy-navigator'],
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
    video: TOOL_VIDEOS['vita-tax-preparation'],
    guides: ['verify-what-the-rules-require'],
    more: (
      <details className="tools-tip">
        <summary>Before you open it</summary>
        <p id="tool-vita-tax-preparation-note">
          Use one of five practice roles: taxpayer, spouse, preparer, quality reviewer or site coordinator. All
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
    guides: ['guardrails-that-protect-access', 'access-metrics-for-ai-tools'],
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

/** The tools by name, in page order, for the list of sections beside the rows. */
const INDEX = TOOLS.map((tool) => ({ id: tool.id, label: tool.name, testId: `link-index-${tool.id}` }));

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
  return (
    <GridContainer>
      <div className="tool-page">
      <header className="page-head">
        <p className="eyebrow">Tools</p>
        <h1>Tools</h1>
        <p className="lede">
          Tools for people who use public programs and the people who help them. In the seven tools that run in your
          browser, each answer links to its source, with the day it was last checked. <Link to="/tools/source-changes"
          data-testid="link-source-changes">Source changes</Link> lists each change to those sources. Software can call
          the same rules through our <Link to="/tools/rules-api-guide" data-testid="link-rules-api-guide">rules API</Link>.
        </p>
      </header>

      <PageWithIndex items={INDEX} testId="nav-tools-index">
      <ul className="tools-list" aria-label="Tools">
        {TOOLS.map((tool) => (
          <li key={tool.id} className="tools-item" data-page-section>
            <h2 id={tool.id}><ToolLink tool={tool} links={links}>{tool.name}</ToolLink></h2>
            <p className="tools-purpose">{tool.purpose}</p>
            <details className="tools-details">
              <summary>{tool.video || tool.more ? 'What it covers, with video' : 'What it covers'}</summary>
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
      <BackToTop />
      </div>
    </GridContainer>
  );
}
