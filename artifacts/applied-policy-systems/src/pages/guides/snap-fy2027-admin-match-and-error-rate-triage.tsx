import { Link } from 'react-router';
import { CheckList, Cite, GuidePage, GuideTable, SOURCES, cfr7 } from './guide-parts';

export default function SnapFy2027Triage() {
  return (
    <GuidePage
      slug="snap-fy2027-admin-match-and-error-rate-triage"
      checked="Sources checked date: December 31, 2026."
      lede="Bottom line: H.R. 11270 moved SNAP benefit cost sharing to fiscal year 2030, but two pressures are live in fiscal year 2027, which began October 1, 2026. The fiscal year 2027 payment error rate sets the first bill, and the federal share of administrative costs fell from 50 percent to 25 percent."
      sources={[
        <Cite href={SOURCES.pl11921}>Public Law 119-21 (H.R. 1), sections 10105, 10106 and 71107</Cite>,
        <Cite href={SOURCES.hr11270}>H.R. 11270, section 4102 (signed December 23, 2026)</Cite>,
        <Cite href={cfr7('273.2')}>7 CFR 273.2, application processing and verification</Cite>,
        <Cite href={cfr7('273.10', '(f)')}>7 CFR 273.10(f), certification periods</Cite>,
        <Cite href={cfr7('273.12', '(a)(5)')}>7 CFR 273.12(a)(5), simplified reporting</Cite>,
        <Cite href={cfr7('273.13')}>7 CFR 273.13, notice of adverse action</Cite>,
      ]}
    >
      <h2 id="two-pressures">Two pressures now</h2>
      <p>
        <strong>The first bill.</strong> The State share of benefit costs in fiscal year 2030 is 0 percent if the payment
        error rate is under 6 percent. It is 5 percent from 6 to under 8, 10 percent from 8 to under 10, and 15 percent
        at 10 or higher (<Cite href={SOURCES.pl11921}>P.L. 119-21, sec. 10105</Cite>). Fiscal year 2030 uses the rate for
        fiscal year 2027 (<Cite href={SOURCES.hr11270}>H.R. 11270, sec. 4102</Cite>).
      </p>
      <p>
        <strong>Operating costs.</strong> The federal share of SNAP administrative costs is 25 percent for fiscal year
        2027 and each later year, down from 50 percent (<Cite href={SOURCES.pl11921}>P.L. 119-21, sec. 10106</Cite>).
        States cover the other 75 percent. In county-administered systems, check how State law splits it with counties.
      </p>
      <p>
        The same staff also face new Medicaid work. Adults in the expansion group now renew every 6 months,
        for renewals scheduled on or after January 1, 2027 (<Cite href={SOURCES.pl11921}>P.L. 119-21, sec. 71107</Cite>). The work
        requirement also began January 1, 2027, with exceptions for some States. See our{' '}
        <Link className="usa-link" to="/guides/medicaid-community-engagement-operational-readiness">Medicaid work requirement guide</Link>.
      </p>

      <h2 id="triage-table">Triage table</h2>
      <p>
        We ranked these with payment error rate first and caseworker hours second. The ratings are our judgment, not measured results, and they will differ by
        caseload. Check your own quality control findings before choosing.
      </p>
      <GuideTable
        caption="Low-cost changes, ranked by effect on caseworker hours and payment error rate"
        headers={['Change', 'Caseworker hours saved', 'Payment error rate effect', 'What to verify before deploying']}
        rows={[
          ['1. Simplified reporting', 'High', 'High', 'Which households your State plan includes and whether you elect not to act on unverified decreases reported to another program (7 CFR 273.12(a)(5)(vi)). Households are certified for at least 4 months, those certified over 6 months file a periodic report unless exempt, and income over the gross limit must still be reported.'],
          ['2. Automated matching and prefilled (ex parte) workflows', 'High', 'High', 'Which sources are verified upon receipt. Unverified matches need independent checks before a cut or closure. SNAP still requires recertification, so do not copy the Medicaid ex parte renewal into SNAP.'],
          ['3. Targeted missing-wage checks', 'Medium', 'High', 'A blank wage is treated as unknown, never as zero. Selection rules do not single out households for extra proof in a way 7 CFR 273.2(f) bars.'],
          ['4. 12-month certification periods', 'High', 'Medium', 'Pair 12-month periods with simplified reporting so non-reportable interim changes do not drive avoidable payment errors. Households whose adults are all elderly or disabled may get 24 months.'],
          ['5. Online self-service case management', 'Medium', 'Low to medium', 'Identity checks, phone and paper paths, language and disability access, and that a submitted change reaches the case on the date received.'],
          ['6. Plain-language notice fixes', 'Low to medium', 'Low', 'Each notice explains, in easily understandable language, the action, the reason, the right to a fair hearing, the SNAP office phone number, whether benefits can continue, and that the household owes any overissuance received while waiting if it loses the hearing. Where free legal representation is available, the notice says so.'],
        ]}
      />
      <p>
        Rules behind the table: simplified reporting is in <Cite href={cfr7('273.12', '(a)(5)')}>7 CFR 273.12(a)(5)</Cite>,
        certification periods in <Cite href={cfr7('273.10', '(f)')}>273.10(f)</Cite>, data matches in{' '}
        <Cite href={cfr7('273.2', '(f)(9)')}>273.2(f)(9)</Cite> and notices in{' '}
        <Cite href={cfr7('273.13', '(a)(2)')}>273.13(a)(2)</Cite>. For wage cases to test, use our{' '}
        <Link className="usa-link" to="/guides/sample-test-cases-for-missing-wages">missing wage test cases</Link>.
      </p>

      <h2 id="ask-your-vendor">Ask your vendor before buying an AI tool to lower the payment error rate</h2>
      <CheckList
        items={[
          'Which error causes in our own quality control findings does it address, and what share of error dollars are they?',
          'Does it change the calculation, or only add a screen on top of the system that makes the error?',
          'What does it do when a fact is missing or a match is unverified?',
          'Can we test it on our cases before we accept it, and at what price?',
          'How will it report procedural denials and requests for proof, so a lower error rate does not hide lost eligible households?',
          'What does it cost each year at a 25 percent federal administrative share?',
          'Has FNS approved this use, or does it need approval first?',
        ]}
      />
      <p>
        Put the answers into the contract with our{' '}
        <Link className="usa-link" to="/guides/checks-to-write-into-a-vendor-contract">vendor contract checks</Link>, and
        track the results with our{' '}
        <Link className="usa-link" to="/guides/guardrails-that-protect-access#seven-measures">access measures</Link> and{' '}
        <Link className="usa-link" to="/guides/guardrails-that-protect-access#vendor-questions">vendor contract terms</Link>.
      </p>
    </GuidePage>
  );
}
