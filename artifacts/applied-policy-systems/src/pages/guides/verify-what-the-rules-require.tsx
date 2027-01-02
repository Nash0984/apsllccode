import { Link } from 'react-router';
import { Cite, GuidePage, GuideTable, Rule, SOURCES, cfr7, cfr42 } from './guide-parts';

export default function VerifyWhatTheRulesRequire() {
  return (
    <GuidePage
      slug="verify-what-the-rules-require"
      checked="Federal regulations were checked on January 1, 2027; the December 23, 2026 SNAP integrity executive order was checked on December 26, 2026."
      lede="Ask a person for proof only after checking the data you already have, and only for what the rules require."
      sources={[
        <><Cite href={cfr7('272.8')}>7 CFR 272.8</Cite>, <Cite href={cfr7('273.2')}>7 CFR 273.2</Cite> and <Cite href={cfr7('273.12')}>7 CFR 273.12</Cite>, SNAP verification, IEVS and simplified reporting</>,
        <><Cite href={cfr42('435.557')}>42 CFR 435.557</Cite>, <Cite href={cfr42('435.916')}>435.916</Cite>, <Cite href={cfr42('435.948')}>435.948</Cite>, <Cite href={cfr42('435.952')}>435.952</Cite> and <Cite href={cfr42('435.956')}>435.956</Cite>, Medicaid verification</>,
        <Cite href={SOURCES.taylorVKennedy}>Taylor v. Kennedy, No. 1:26-cv-03705-GLR (D. Md. Dec. 28, 2026)</Cite>,
        <Cite href={SOURCES.cmsSmd26006}>CMS State Medicaid Director Letter #26-006 (November 13, 2026)</Cite>,
        <Cite href={SOURCES.snapIntegrityOrder}>Executive order, Protecting the Integrity of the Supplemental Nutrition Assistance Program (December 23, 2026)</Cite>,
      ]}
    >
      <p>
        This guide sets out what SNAP and Medicaid require an agency to verify, the order to verify it in, and how to
        handle data matches without causing wrongful denials or closures.
      </p>

      <h2 id="what-the-rules-require">What the rules require</h2>
      <p>
        <strong>SNAP</strong> sorts verification into three groups (<Cite href={cfr7('273.2', '(f)')}>7 CFR 273.2(f)</Cite>):
      </p>
      <ul>
        <li>
          <strong>Required for every household</strong> under <Cite href={cfr7('273.2', '(f)(1)')}>(f)(1)</Cite>,
          including gross nonexempt income, immigration status, Social Security numbers, residency (
          <Cite href={cfr7('273.2', '(f)(1)(vi)')}>(f)(1)(vi)</Cite>), identity (
          <Cite href={cfr7('273.2', '(f)(1)(vii)')}>(f)(1)(vii)</Cite>), disability and some expenses.
        </li>
        <li>
          <strong>Questionable items</strong> under <Cite href={cfr7('273.2', '(f)(2)')}>(f)(2)</Cite>. The agency sets
          written guidelines for what counts as questionable.
        </li>
        <li>
          <strong>Optional items</strong> under <Cite href={cfr7('273.2', '(f)(3)')}>(f)(3)</Cite>. An agency may require
          proof of other factors, but only "Statewide or throughout a project area," never "on a selective, case-by-case
          basis on particular households," and its standards must not allow for inadvertent discrimination.
        </li>
      </ul>
      <p>
        The household has primary responsibility for proof, and the agency "must assist the household in obtaining this
        verification provided the household is cooperating" (<Cite href={cfr7('273.2', '(f)(5)(i)')}>7 CFR 273.2(f)(5)(i)</Cite>).
      </p>
      <p>
        A December 23, 2026 executive order directs USDA to propose new SNAP rules: one within 90 days that would stop
        agencies from accepting a person's own statement as proof unless federal law requires it, and another within 180
        days applying federal digital identity guidelines to SNAP decisions and EBT cards (
        <Cite href={SOURCES.snapIntegrityOrder}>executive order, sec. 5</Cite>). The order doesn't change what a person
        must prove today under <Cite href={cfr7('273.2', '(f)')}>7 CFR 273.2(f)</Cite>.
      </p>
      <p>
        <strong>Medicaid</strong> puts electronic data first. Agencies must request financial information from
        available electronic sources (<Cite href={cfr42('435.948')}>42 CFR 435.948</Cite>), follow separate rules for
        citizenship, immigration status and other non-financial factors (
        <Cite href={cfr42('435.956')}>42 CFR 435.956</Cite>), and must not ask a person for extra documentation when
        reliable electronic data already covers the fact (<Cite href={cfr42('435.952', '(c)')}>42 CFR 435.952(c)</Cite>).
        If data doesn't match what the person reported, the agency "may not deny or terminate eligibility or reduce
        benefits" without seeking additional information from the individual (
        <Cite href={cfr42('435.952', '(d)')}>42 CFR 435.952(d)</Cite>). Renewals start from information already on file (
        <Cite href={cfr42('435.916', '(a)(2)')}>42 CFR 435.916(a)(2)</Cite>).
      </p>
      <p>
        For the community engagement work requirement, agencies must also check reliable data first before asking for
        paper (<Cite href={cfr42('435.557')}>42 CFR 435.557</Cite>; <Cite href={SOURCES.cmsSmd26006}>CMS SMD #26-006</Cite>).
        Note that on December 28, 2026, <Cite href={SOURCES.taylorVKennedy}><em>Taylor v. Kennedy</em></Cite> vacated
        both the 12-month cap on claims and encounter look-backs and the January 1, 2028 limit on medical-frailty
        self-attestation.
      </p>

      <h2 id="the-order-to-verify-in">The order to verify in</h2>
      <ol>
        <li>Check the case record and proof already on file (<Cite href={cfr7('273.2', '(f)(5)(i)')}>7 CFR 273.2(f)(5)(i)</Cite>; <Cite href={cfr42('435.916', '(a)(2)')}>42 CFR 435.916(a)(2)</Cite>).</li>
        <li>Run the electronic data matches the program uses (<Cite href={cfr7('272.8')}>7 CFR 272.8</Cite>; <Cite href={cfr42('435.948')}>42 CFR 435.948</Cite>).</li>
        <li>When reliable data confirms a fact, accept it and move on (<Cite href={cfr42('435.952', '(c)')}>42 CFR 435.952(c)</Cite>).</li>
        <li>
          When a match conflicts with what the person said and is unverified on receipt, confirm it independently
          before any denial, cut or closure (<Cite href={cfr7('273.2', '(f)(9)(iv)')}>7 CFR 273.2(f)(9)(iv)</Cite>;{' '}
          <Cite href={cfr42('435.952', '(d)')}>42 CFR 435.952(d)</Cite>).
        </li>
        <li>Ask the person only for what is still missing, and help them get it (<Cite href={cfr7('273.2', '(f)(5)(i)')}>7 CFR 273.2(f)(5)(i)</Cite>).</li>
        <li>Treat a silent data source as unknown, never as zero or proof of ineligibility. Deny for missing mandatory SNAP proof only after notice and assistance (<Cite href={cfr7('273.2', '(g)(3)')}>7 CFR 273.2(g)(3)</Cite>).</li>
      </ol>

      <p>
        To choose which verification changes to make first in fiscal year 2027, see our{' '}
        <Link className="usa-link" to="/guides/snap-fy2027-admin-match-and-error-rate-triage">SNAP FY 2027 triage guide</Link>.
      </p>

      <h2 id="how-snap-treats-data-matches">How SNAP treats data matches</h2>
      <p>
        Each SNAP agency runs an Income and Eligibility Verification System (IEVS) under{' '}
        <Cite href={cfr7('272.8')}>7 CFR 272.8</Cite>. How staff act depends on whether the match is verified upon
        receipt and whether the household is under simplified reporting:
      </p>
      <GuideTable
        caption="SNAP data matches before an adverse action"
        headers={['Source', 'Status when received', 'What to do before an adverse action']}
        rows={[
          ['Social Security and SSI benefits, TANF and unemployment insurance benefits', 'Verified upon receipt', 'Check simplified-reporting rules (7 CFR 273.12(a)(5)(vi)) and questionable data; then act with notice'],
          ['Other IEVS matches, such as wage data and IRS unearned income', 'Unverified upon receipt', 'Verify independently first before denying, cutting or closing'],
        ]}
      />
      <Rule>
        "Prior to taking action to terminate, deny, or reduce benefits based on information obtained through the IEVS
        which is considered unverified upon receipt, State agencies shall independently verify the information" (
        <Cite href={cfr7('273.2', '(f)(9)(iv)')}>7 CFR 273.2(f)(9)(iii) and (iv)</Cite>). For mid-certification changes
        under simplified reporting, check <Cite href={cfr7('273.12', '(a)(5)(vi)')}>7 CFR 273.12(a)(5)(vi)</Cite> before
        acting on unverified decreases reported to another program.
      </Rule>

      <h2 id="where-automation-and-ai-fit">Where automation and AI fit</h2>
      <p>
        Automation works best when it runs electronic matches, extracts dates and figures from uploads for staff review,
        and lists which required items remain open. Never let a score decide who sends extra proof or close a case on a
        silent match. For full rules, FNS approval requirements, seven access measures and vendor contract terms, see{' '}
        <Link className="usa-link" to="/guides/guardrails-that-protect-access">AI Guardrails, Access Measures, and Contracts</Link>.
      </p>
    </GuidePage>
  );
}
