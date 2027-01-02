import { Link } from 'react-router';
import { CheckList, Cite, GoodPractice, GuidePage, GuideTable, Rule, SOURCES, cfr7, cfr29, cfr42 } from './guide-parts';

export default function GuardrailsThatProtectAccess() {
  return (
    <GuidePage
      slug="guardrails-that-protect-access"
      checked="Each rule was checked against its source on January 1, 2027."
      lede="An AI tool in SNAP or Medicaid is safe to use when it fails toward the person: when it isn't sure, the case goes to a caseworker, never to a denial."
      sources={[
        <Cite href={SOURCES.fnsAutomation}>FNS, Use of Advanced Automation in SNAP (revised February 24, 2025)</Cite>,
        <Cite href={SOURCES.cmsSmd26006}>CMS State Medicaid Director Letter #26-006 (November 13, 2026)</Cite>,
        <Cite href={SOURCES.ombM2521}>OMB Memorandum M-25-21 (April 3, 2025)</Cite>,
        <Cite href={SOURCES.ombM2522}>OMB Memorandum M-25-22 (April 3, 2025)</Cite>,
        <><Cite href={cfr7('272.1')}>7 CFR 272.1</Cite>, <Cite href={cfr7('272.4')}>272.4</Cite>, <Cite href={cfr7('272.15')}>272.15</Cite>, <Cite href={cfr7('273.2')}>273.2</Cite>, <Cite href={cfr7('273.13')}>273.13</Cite> and <Cite href={cfr7('273.15')}>273.15</Cite></>,
        <><Cite href={cfr42('431.10')}>42 CFR 431.10</Cite>, <Cite href={cfr42('431.210')}>431.210</Cite>, <Cite href={cfr42('431.211')}>431.211</Cite>, <Cite href={cfr42('431.230')}>431.230</Cite>, <Cite href={cfr42('431.300')}>431.300</Cite>, <Cite href={cfr42('435.912')}>435.912</Cite>, <Cite href={cfr42('435.916')}>435.916</Cite> and <Cite href={cfr42('435.952')}>435.952</Cite></>,
        <Cite href={cfr29('1607.4')}>29 CFR 1607.4</Cite>,
        <Cite href={SOURCES.fnsMeasures}>FNS, SNAP efficiency and effectiveness measures</Cite>,
        <Cite href={SOURCES.fnsCaperFy2025}>FNS, SNAP case and procedural error rates for fiscal year 2025 (dated June 24, 2026)</Cite>,
        <Cite href={SOURCES.pl11921}>Public Law 119-21, sections 10105 and 10106</Cite>,
        <Cite href={SOURCES.hr11270}>H.R. 11270, sections 4102 and 4112 (signed December 23, 2026)</Cite>,
        <Cite href={SOURCES.irsEitcParticipation2021}>IRS and Census Bureau, EITC Participation Results, Tax Year 2021 (December 2024)</Cite>,
        <><Cite href={SOURCES.nistAiRmf}>NIST AI 100-1</Cite> and <Cite href={SOURCES.nistGenAiProfile}>NIST AI 600-1</Cite></>,
      ]}
    >
      <p>
        This guide brings together three decisions agencies usually face at the same time: where AI fits in SNAP and
        Medicaid eligibility work, how to measure whether a tool keeps eligible people enrolled, and what to require in
        writing from a vendor before you buy.
      </p>

      <h2 id="when-ai-is-the-right-tool">When AI is the right tool</h2>
      <p>
        AI fits work where a person checks the output and a wrong answer costs time, not benefits. If a rule is written
        down, code the rule and skip the prediction.
      </p>
      <GuideTable
        caption="Where AI fits in eligibility work"
        headers={['Good fit', 'Poor fit']}
        rows={[
          ['Drafting plain-language notices for staff review', 'Deciding eligibility or the benefit amount'],
          ['Summarizing a case file for a caseworker', 'Choosing which households must send extra proof'],
          ['Answering policy questions with a citation to the manual', 'Closing a case because information is missing'],
          ['Sorting mail and matching uploads to required items', 'Fraud scores that trigger action without review'],
          ['Routing call-center messages and unstructured documents', 'Any answer that cannot be traced to a rule'],
        ]}
      />

      <h2 id="before-you-start">Before you start</h2>
      <p>
        SNAP agencies need FNS approval before using AI or other advanced automation that the major change rules do
        not already cover. The request must explain the effects on program access and on the duties of merit system
        staff, and how each action the tool takes can be audited for an appeal.
      </p>
      <Rule>
        <Cite href={SOURCES.fnsAutomation}>FNS, Use of Advanced Automation in SNAP</Cite>. Much more automation of
        work that merit system staff did before, or a change in how applicants interact with SNAP, is a major change
        under <Cite href={cfr7('272.15')}>7 CFR 272.15</Cite>, unless the State documents that it affects under 5% of
        applicants and participants.
      </Rule>
      <p>
        For Medicaid, the community engagement work requirement took effect January 1, 2027, unless CMS grants a
        jurisdiction more time. CMS encourages reliable data matching and automated verification for qualifying
        activities (<Cite href={SOURCES.cmsSmd26006}>CMS SMD #26-006</Cite>), and offers approved hold-harmless periods
        for applications and renewals started through June 30, 2027. Check your own jurisdiction's AI and procurement
        laws too.
      </p>

      <h2 id="seven-guardrails">Seven guardrails</h2>
      <ol className="guide-steps">
        <li>
          <p><strong>A person decides.</strong> AI can prepare the work. A merit system agency employee makes the eligibility decision.</p>
          <Rule>
            "Volunteers and other non-State agency employees shall not conduct certification interviews or certify SNAP
            applicants" (<Cite href={cfr7('272.4', '(a)(2)')}>7 CFR 272.4(a)(2)</Cite>). In Medicaid, eligibility
            determinations remain with the State agency or authorized public agency staff (
            <Cite href={cfr42('431.10', '(c)(2)')}>42 CFR 431.10(c)(2)</Cite>).{' '}
            <Cite href={SOURCES.hr11270}>H.R. 11270, sec. 4112</Cite> authorizes SNAP contractor pilots in up to 5
            States; outside an approved pilot, keep certification interviews and adverse decisions with merit staff.
          </Rule>
        </li>
        <li>
          <p><strong>Data first, then the person.</strong> Check records on hand before asking for paper. Ask only for what data cannot confirm.</p>
          <Rule>
            The SNAP agency "must assist the household in obtaining this verification" (
            <Cite href={cfr7('273.2', '(f)(5)(i)')}>7 CFR 273.2(f)(5)(i)</Cite>). In Medicaid, a person "must not be
            required to provide additional information or documentation" that the agency can get electronically (
            <Cite href={cfr42('435.952', '(c)')}>42 CFR 435.952(c)</Cite>), and renewals start from information the
            agency already has (<Cite href={cfr42('435.916', '(a)(2)')}>42 CFR 435.916(a)(2)</Cite>).
          </Rule>
        </li>
        <li>
          <p><strong>Check a match before acting on it.</strong> A data match that flags a problem is a lead. Confirm it before any denial, cut or closure.</p>
          <Rule>
            Before acting on data match information that is unverified on receipt, SNAP agencies "shall independently
            verify the information" (<Cite href={cfr7('273.2', '(f)(9)(iv)')}>7 CFR 273.2(f)(9)(iv)</Cite>).
          </Rule>
        </li>
        <li>
          <p><strong>Unsure means hand off.</strong> No answer, no cited source or a missing fact sends the case to a person. The tool never fills a gap with a guess.</p>
          <GoodPractice>
            Configure prompts, confidence thresholds and validation rules to return "needs staff review" whenever a
            required fact is blank, conflicting or lacks a verified rule citation.
          </GoodPractice>
        </li>
        <li>
          <p><strong>No targeted extra proof.</strong> A risk score can't decide which households send more documents.</p>
          <Rule>
            Extra SNAP verification "may be required Statewide or throughout a project area, but shall not be imposed on
            a selective, case-by-case basis on particular households" (
            <Cite href={cfr7('273.2', '(f)(3)')}>7 CFR 273.2(f)(3)</Cite>).
          </Rule>
        </li>
        <li>
          <p>
            <strong>Explain the decision and keep the record.</strong> The notice gives the reason in plain words. The
            agency can show every step the tool took at a hearing, and benefits continue while a timely appeal is
            pending.
          </p>
          <Rule>
            SNAP notice at least 10 days ahead, with the reason and hearing rights (
            <Cite href={cfr7('273.13', '(a)')}>7 CFR 273.13(a)</Cite>); Medicaid notice 10 days ahead (
            <Cite href={cfr42('431.211')}>42 CFR 431.211</Cite>) with the reasons and hearing rights (
            <Cite href={cfr42('431.210')}>42 CFR 431.210</Cite>); benefits continue pending a hearing (
            <Cite href={cfr7('273.15', '(k)(1)')}>7 CFR 273.15(k)(1)</Cite>,{' '}
            <Cite href={cfr42('431.230', '(a)')}>42 CFR 431.230(a)</Cite>).
          </Rule>
        </li>
        <li>
          <p>
            <strong>Measure who it misses.</strong> Track closures, overrides and appeal results by group, and act when
            one group fares worse.
          </p>
          <GoodPractice>
            Federal employment-testing guidelines flag a selection rate under "four-fifths (4/5) (or eighty percent)" of
            the highest group's rate as evidence of adverse impact (
            <Cite href={cfr29('1607.4')}>29 CFR 1607.4(D)</Cite>). That rule governs hiring, not SNAP or Medicaid,
            but its ratio makes a practical disparity screen when adapted correctly as shown below.
          </GoodPractice>
        </li>
      </ol>

      <h2 id="seven-measures">Seven access measures</h2>
      <p>
        Judge an AI tool first by whether eligible people stay enrolled, and only then by the time it saves. Count each
        measure for six months before launch, then monthly after, and break results out by language, age, disability,
        household type and county where data quality and cell sizes support it. Name a leader with authority to pause
        the tool when a warning sign appears, and publish an annual summary.
      </p>
      <GuideTable
        caption="Seven access measures for an AI tool"
        headers={['Measure', 'What it shows', 'How to count', 'Warning sign']}
        rows={[
          ['Procedural denials and closures', 'People lost to paperwork or no response', 'Procedural denials and closures divided by all applications and renewals decided (not all denials)', 'The rate rises after launch'],
          ['Requests for proof per case', 'Paperwork the tool adds or removes', 'Verification requests divided by cases worked', 'The average rises'],
          ['Hand-off rate', 'How often the tool admits it is unsure', 'Cases the tool passed to a person, as a share of cases it touched', 'Falls toward zero'],
          ['Override rate', 'Whether staff trust and check the tool', 'Tool outputs staff changed, as a share of outputs, with a reason for each', 'Near zero (rubber stamping) or very high (wrong outputs)'],
          ['Appeal reversals', 'Decisions that did not hold up', 'Appealed decisions reversed or settled for the person, comparing cases the tool touched against cases it did not', 'Higher on cases the tool touched'],
          ['Flag rate by group', 'Whether one group gets flagged more', 'Share of each group the tool flags (divide higher flag rate by lowest group flag rate)', 'Any group is flagged at more than 1.25 times the lowest group\'s rate'],
          ['Timeliness', 'Whether people get help on time', 'SNAP: 30 days regular, 7 days expedited. Medicaid: 45 days regular, 90 days disability', 'Falls after launch'],
        ]}
      />
      <p>
        Comparing the share of people <em>not</em> flagged hides disparities in rare flags: if one group is flagged 5
        percent of the time and another 20 percent (a fourfold difference), 80 percent divided by 95 percent is 84.2
        percent and falsely passes an 80 percent screen. Divide flag rates directly instead and review any ratio above
        1.25 (the reciprocal of 4/5). The timeliness rules sit in{' '}
        <Cite href={cfr7('273.2', '(g)(1)')}>7 CFR 273.2(g)(1)</Cite> (30-day SNAP),{' '}
        <Cite href={cfr7('273.2', '(i)(3)')}>7 CFR 273.2(i)(3)</Cite> (7-day expedited SNAP) and{' '}
        <Cite href={cfr42('435.912')}>42 CFR 435.912</Cite> (45- and 90-day Medicaid).
      </p>
      <p>
        FNS already measures procedural errors in SNAP. The case and procedural error rate (CAPER) "measures a state's
        compliance with federal procedural requirements, including the timeliness and accuracy of notifications" (
        <Cite href={SOURCES.fnsMeasures}>FNS</Cite>). The national CAPER was 38.34% for fiscal year 2025 (
        <Cite href={SOURCES.fnsCaperFy2025}>FNS, fiscal year 2025 CAPER</Cite>).
      </p>
      <p>
        Starting in fiscal year 2030, each State's share of SNAP benefit costs depends only on its payment error rate (
        <Cite href={SOURCES.pl11921}>P.L. 119-21, sec. 10105</Cite>). A law signed December 23, 2026 moved the start
        from fiscal year 2028 and ended the later start for States with the highest error rates. Each year uses the
        rate from three years before, so fiscal year 2030 uses the rate for fiscal year 2027 (
        <Cite href={SOURCES.hr11270}>H.R. 11270, sec. 4102</Cite>). That puts pressure on payment accuracy alone. A
        tool tuned only to lower the payment error rate can push procedural denials up without anyone noticing, so track
        both.
      </p>
      <p>
        A take-up rate is only useful when it says who counts as eligible and what counts as taking part. The IRS and
        the Census Bureau, for example, put Earned Income Tax Credit participation for tax year 2021 at 78 percent of
        eligible taxpayers and 81 percent of eligible dollars (
        <Cite href={SOURCES.irsEitcParticipation2021}>IRS and Census Bureau, tax year 2021</Cite>).
      </p>
      <p>
        Fiscal year 2027, which began October 1, 2026, also lowered the federal share of SNAP administrative costs from
        50 percent to 25 percent (<Cite href={SOURCES.pl11921}>P.L. 119-21, sec. 10106</Cite>). Our{' '}
        <Link className="usa-link" to="/guides/snap-fy2027-admin-match-and-error-rate-triage">FY 2027 triage guide</Link>{' '}
        examines practical levers under that 75 percent agency share.
      </p>

      <h2 id="vendor-questions">Questions and contract terms for AI vendors</h2>
      <p>
        Before buying an AI tool, require written answers to each question below. A vague answer is a reason to wait.
        Also treat any tool shaping who gets help as high impact: the federal standard (<Cite href={SOURCES.ombM2521}>OMB M-25-21</Cite>)
        says a high-impact determination "is possible whether there is or is not human oversight," and its practices
        (pre-launch testing, independent impact assessment, ongoing monitoring, staff training, fallback plans and
        appeal rights) pair well with the <Cite href={SOURCES.nistAiRmf}>NIST AI Risk Management Framework</Cite> and{' '}
        <Cite href={SOURCES.nistGenAiProfile}>Generative AI Profile</Cite>.
      </p>
      <GuideTable
        caption="Written questions for an AI vendor before procurement"
        headers={['Question', 'Topic', 'A good answer']}
        rows={[
          ['Which step in the case does the tool touch, and who decides?', 'Decisions', <>A named step; merit staff decide (<Cite href={cfr7('272.4', '(a)(2)')}>7 CFR 272.4(a)(2)</Cite>; <Cite href={cfr42('431.10', '(c)(2)')}>42 CFR 431.10(c)(2)</Cite>)</>],
          ['Will you supply what we need for the FNS approval request?', 'Decisions', <>Yes, covering access, merit staff duties and auditability (<Cite href={SOURCES.fnsAutomation}>FNS automation guidance</Cite>)</>],
          ['Can we log every model version, prompt, rule and input for a hearing?', 'Appeals', 'Yes, in an agency-owned log separating deterministic rules from model output'],
          ['What does the tool do when it is unsure or a fact is missing?', 'Safety', 'Stops and hands off to staff; never guesses, denies or closes'],
          ['Does the tool meet SNAP and Medicaid confidentiality rules and HIPAA where applicable?', 'Privacy', <>Meets <Cite href={cfr7('272.1', '(c)')}>7 CFR 272.1(c)</Cite> and <Cite href={cfr42('431.300')}>42 CFR 431.300</Cite>, executes a HIPAA BAA and aligns with CMS MARS-E</>],
          ['What if the tool touches Federal Tax Information (FTI)?', 'Security', 'Strict isolation, encryption and audit controls meeting IRS Publication 1075, or zero FTI access'],
          ['Do you or any sub-processors retain or train models on our data?', 'Privacy', 'No, permanently, across the vendor and every third-party model API or sub-processor'],
          ['How will we test the tool on a sample of our own cases before launch?', 'Testing', 'Agreed pre-launch test plan on agency-selected cases, with full results shared internally'],
          ['How will we see monthly access and flag-rate ratios by group?', 'Fairness', 'Monthly exports across language, age, disability, household type and county'],
          ['What does it cost each year at a 25 percent federal SNAP admin share?', 'Cost', 'Itemized licensing, usage and exit fees with annual caps so the 75 percent agency share is clear'],
          ['How will you notify us when a model, prompt or rule changes?', 'Change', 'Advance written notice with regression test results before production rollout'],
          ['If we leave, what do we keep and how is vendor data deleted?', 'Exit', 'Our data, logs, rules and config in standard formats, plus written proof of deletion'],
        ]}
      />
      <p>
        Include these contract terms modeled on <Cite href={SOURCES.ombM2522}>OMB M-25-22</Cite> (binding on federal
        agencies and a sound template for any jurisdiction):
      </p>
      <CheckList
        items={[
          'A permanent ban on using non-public agency inputs and outputs to train publicly or commercially available models, covering all sub-processors',
          'Data and configuration portability, knowledge transfer, and explicit rights to custom code, prompts and fine-tuned models funded under the contract',
          'No clause stopping the agency from sharing test methods or test results internally or with oversight bodies',
          'Documentation sufficient to complete an AI impact assessment, including known limits and failure modes',
          'A written statement in the solicitation specifying whether the planned use is high impact',
          'The right to pause or shut off the tool without penalty when an access measure shows harm',
        ]}
      />
    </GuidePage>
  );
}
