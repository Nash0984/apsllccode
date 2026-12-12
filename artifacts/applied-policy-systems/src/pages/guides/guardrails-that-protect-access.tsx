import { CheckList, Cite, GuidePage, GuideTable, Rule, SOURCES, cfr7, cfr29, cfr42 } from './guide-parts';

export default function GuardrailsThatProtectAccess() {
  return (
    <GuidePage
      slug="guardrails-that-protect-access"
      lede="An AI tool in SNAP or Medicaid is safe to use when it fails toward the person: when it is unsure, the case goes to a caseworker, never to a denial."
      sources={[
        <Cite href={SOURCES.fnsAutomation}>FNS, Use of Advanced Automation in SNAP (revised February 24, 2025)</Cite>,
        <Cite href={SOURCES.cmsSmd26006}>CMS State Medicaid Director Letter #26-006 (November 13, 2026)</Cite>,
        <Cite href={SOURCES.ombM2521}>OMB Memorandum M-25-21 (April 3, 2025)</Cite>,
        <><Cite href={cfr7('272.4')}>7 CFR 272.4</Cite>, <Cite href={cfr7('273.2')}>7 CFR 273.2</Cite>, <Cite href={cfr7('273.13')}>7 CFR 273.13</Cite> and <Cite href={cfr7('273.15')}>7 CFR 273.15</Cite></>,
        <><Cite href={cfr42('435.916')}>42 CFR 435.916</Cite>, <Cite href={cfr42('435.952')}>42 CFR 435.952</Cite>, <Cite href={cfr42('431.210')}>42 CFR 431.210</Cite>, <Cite href={cfr42('431.211')}>42 CFR 431.211</Cite> and <Cite href={cfr42('431.230')}>42 CFR 431.230</Cite></>,
        <Cite href={cfr29('1607.4')}>29 CFR 1607.4</Cite>,
        <><Cite href={SOURCES.nistAiRmf}>NIST AI 100-1</Cite> and <Cite href={SOURCES.nistGenAiProfile}>NIST AI 600-1</Cite></>,
        <>Past guidance only: the <Cite href={SOURCES.hhsPublicBenefitsAi}>HHS plan on public benefits and AI (April 2024)</Cite>, issued under Executive Order 14110, which <Cite href={SOURCES.eo14148}>Executive Order 14148 revoked on January 20, 2025</Cite></>,
      ]}
    >
      <p>
        This guide covers when AI is the right tool, seven guardrails that keep eligible people enrolled, and the federal
        rules behind each one.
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
          ['Sorting mail and matching documents to required items', 'Fraud scores that trigger action without review'],
          ['Finding renewals that data on file can complete', 'Any answer that cannot be traced to a rule'],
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
        work that merit system staff did before, or a change in how applicants interact with SNAP, is a major change under
        7 CFR 272.15, unless the State documents that it affects under 5% of applicants and participants.
      </Rule>
      <p>
        For Medicaid, CMS encourages automation for verification. Its November 2026 letter on the community engagement
        requirement says states should "use available reliable data and, wherever possible, automated processes to
        verify qualifying activities" (<Cite href={SOURCES.cmsSmd26006}>CMS SMD #26-006</Cite>). Check your own
        jurisdiction's AI and procurement laws as well.
      </p>

      <h2 id="seven-guardrails">Seven guardrails</h2>
      <ol className="guide-steps">
        <li>
          <p><strong>A person decides.</strong> AI can prepare the work. A merit system agency employee makes the eligibility decision.</p>
          <Rule>
            "Volunteers and other non-State agency employees shall not conduct certification interviews or certify SNAP
            applicants" (<Cite href={cfr7('272.4', '(a)(2)')}>7 CFR 272.4(a)(2)</Cite>).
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
            Before acting on data match information that is unverified on receipt, agencies "shall independently verify
            the information" (<Cite href={cfr7('273.2', '(f)(9)(iv)')}>7 CFR 273.2(f)(9)(iv)</Cite>).
          </Rule>
        </li>
        <li>
          <p><strong>Unsure means hand off.</strong> No answer, no cited source or a missing fact sends the case to a person. The tool never fills a gap with a guess.</p>
        </li>
        <li>
          <p><strong>No targeted extra proof.</strong> A risk score cannot decide which households send more documents.</p>
          <Rule>
            Extra verification "may be required Statewide or throughout a project area, but shall not be imposed on a
            selective, case-by-case basis on particular households" (<Cite href={cfr7('273.2', '(f)(3)')}>7 CFR 273.2(f)(3)</Cite>).
          </Rule>
        </li>
        <li>
          <p>
            <strong>Explain the decision and keep the record.</strong> The notice gives the reason in plain words. The
            agency can show every step the tool took at a hearing, and benefits continue while a timely appeal is pending.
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
            one group fares worse. A common screen is the four-fifths rule.
          </p>
          <Rule>
            A rate for one group under "four-fifths (4/5) (or eighty percent)" of the highest group's rate is generally
            treated as evidence of adverse impact (<Cite href={cfr29('1607.4')}>29 CFR 1607.4(D)</Cite>).
          </Rule>
        </li>
      </ol>

      <h2 id="treat-it-as-high-impact">Treat it as high impact</h2>
      <p>
        A tool that shapes who gets help deserves the strongest controls, even with a person reviewing its output. The
        federal standard for its own agencies says a high-impact determination "is possible whether there is or is not
        human oversight," and presumes AI that serves as a principal basis for continued eligibility or fraud detection
        decisions is high impact (<Cite href={SOURCES.ombM2521}>OMB M-25-21</Cite>). M-25-21 binds federal agencies
        only. Its minimum practices still make a good checklist for a jurisdiction:
      </p>
      <CheckList
        items={[
          'Test before launch, on your own caseload',
          'Write an impact assessment and have someone outside the project review it',
          'Monitor results after launch',
          'Train the staff who use it',
          'Keep human oversight, with a safe fallback when the tool fails',
          'Offer timely human review and a way to appeal',
        ]}
      />
      <p>
        M-25-21 also says a high-impact use that does not meet these practices must stop. The{' '}
        <Cite href={SOURCES.nistAiRmf}>NIST AI Risk Management Framework</Cite> and its{' '}
        <Cite href={SOURCES.nistGenAiProfile}>Generative AI Profile</Cite> give more detail on each step.
      </p>
    </GuidePage>
  );
}
