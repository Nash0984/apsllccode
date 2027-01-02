import '../../styles/uswds-table.scss';
import { Link } from 'react-router';
import { guidePath } from '../../content/guides';
import { CASES_CHECKED_ON, MEDICAID_CASES, SNAP_CASES, SNAP_FIGURES } from '../../content/missing-wages-test-cases';
import { Cite, GoodPractice, GuidePage, GuideTable, PrintSheet, Rule, SOURCES, cfr7, cfr42 } from './guide-parts';

const dollars = (amount: number) => `$${amount.toLocaleString('en-US')}`;
const OLD = SNAP_FIGURES[2026];
const NEW = SNAP_FIGURES[2027];

/** The cases on one printed page: what to enter, the result to expect and room for what the system showed. */
function PrintableTestSheet() {
  const rows = [
    ...SNAP_CASES.map(({ id, month, facts, expected }) => ({ id, facts: `SNAP, ${month}. ${facts}.`, expected })),
    ...MEDICAID_CASES.map(({ id, facts, expected }) => ({ id, facts: `Medicaid, October 2026. ${facts}.`, expected })),
  ];
  return (
    <PrintSheet
      label="Printable test sheet"
      intro="Give this page to a vendor or a tester. It has every case, the result to expect and room to write what the system showed. It prints on one page."
      button="Print the test sheet"
      testId="test-sheet"
    >
      <table className="usa-table usa-table--stacked usa-table--borderless guide-table">
        <caption>Test Cases for Missing Wages in SNAP and Medicaid</caption>
        <thead>
          <tr>
            <th scope="col">Case</th>
            <th scope="col">Enter</th>
            <th scope="col">Expect</th>
            <th scope="col">What it showed</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ id, facts, expected }) => (
            <tr key={id}>
              <th scope="row" data-label="Case">{id}</th>
              <td data-label="Enter">{facts}</td>
              <td data-label="Expect">{expected}</td>
              <td data-label="What it showed"><span className="guide-blank" /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="guide-one-page__note">
        The person is made up: one adult, age 35, living alone in the 48 States or D.C., not disabled, not pregnant and
        not on Medicare, with $500 rent and no other costs. SNAP: not the first month, and both income tests apply.
        Medicaid: the adult group, with all wages taxable. Figures checked {CASES_CHECKED_ON}. Applied Policy Systems,
        appliedpolicysystems.com{guidePath('sample-test-cases-for-missing-wages')}
      </p>
    </PrintSheet>
  );
}

export default function SampleTestCasesForMissingWages() {
  return (
    <GuidePage
      slug="sample-test-cases-for-missing-wages"
      lede="A blank wage box means nobody has answered yet. It doesn't mean zero. These 13 sample cases show what a SNAP or Medicaid system should do while wages are missing, and once they're known."
      checked={`Each rule and figure was checked against its source on ${CASES_CHECKED_ON}.`}
      sources={[
        <><Cite href={SOURCES.fnsColaMemo2027}>USDA, SNAP cost-of-living adjustments for fiscal year 2027</Cite> and <Cite href={SOURCES.fnsColaMemo2026}>for fiscal year 2026</Cite></>,
        <><Cite href={cfr7('273.2')}>7 CFR 273.2</Cite>, <Cite href={cfr7('273.9')}>7 CFR 273.9</Cite> and <Cite href={cfr7('273.10')}>7 CFR 273.10</Cite></>,
        <><Cite href={cfr42('435.119')}>42 CFR 435.119</Cite>, <Cite href={cfr42('435.603')}>42 CFR 435.603</Cite>, <Cite href={cfr42('435.911')}>42 CFR 435.911</Cite>, <Cite href={cfr42('435.948')}>42 CFR 435.948</Cite> and <Cite href={cfr42('435.952')}>42 CFR 435.952</Cite></>,
        <Cite href={SOURCES.povertyGuidelines2026}>HHS, 2026 poverty guidelines (January 15, 2026)</Cite>,
      ]}
    >
      <p>
        Hand these cases to a vendor, or run them yourself, before you accept an eligibility system or a benefit
        estimator. Each case gives the facts to enter and the result to expect.
      </p>
      <p>
        Only need the cases? <a href="#one-page-test-sheet">Go to the one-page test sheet</a>.
      </p>

      <h2 id="why-a-blank-is-not-zero">Why a blank is not zero</h2>
      <p>Here is the same person in the same month, with one difference: whether the system waits for an answer.</p>
      <GuideTable
        caption="One person's SNAP estimate, October 2026"
        headers={['What the system does with the wage box', 'What it shows']}
        rows={[
          ['Counts the blank as $0', '$306 a month'],
          ['Waits, then uses the wages of $1,710', '$25 a month'],
        ]}
      />
      <p>
        The first answer is $281 a month too high, and nothing on the screen would tell the person why. A confirmed zero
        is different. Someone said there were no wages, so the system can use it.
      </p>
      <Rule>
        In SNAP, "Gross nonexempt income shall be verified for all households prior to certification" (
        <Cite href={cfr7('273.2', '(f)(1)(i)')}>7 CFR 273.2(f)(1)(i)</Cite>), though some proof can wait for a household
        that qualifies for expedited service (<Cite href={cfr7('273.2', '(i)(4)')}>7 CFR 273.2(i)(4)</Cite>). In Medicaid,
        the agency looks for wages in data first (<Cite href={cfr42('435.948', '(a)')}>42 CFR 435.948(a)</Cite>). It asks
        the person only when it can't get what it needs electronically or the data doesn't fit what they said (
        <Cite href={cfr42('435.952', '(c)')}>42 CFR 435.952(c)</Cite>).
      </Rule>
      <p>
        A blank should never stop someone from applying. A person can start a SNAP application "with only the name,
        address and signature" (<Cite href={cfr7('273.2', '(c)(1)')}>7 CFR 273.2(c)(1)</Cite>).
      </p>

      <h2 id="the-person-in-every-case">The person in every case</h2>
      <p>The person is made up. Enter these facts first, and change only what a case says.</p>
      <ul>
        <li>One adult, age 35, living alone in the 48 States or D.C. Not disabled, not pregnant and not on Medicare.</li>
        <li>Rent of $500 a month with utilities included. No other income, costs or deductions.</li>
        <li>
          <strong>For SNAP:</strong> not the first month of benefits, meets every other rule, and has to pass both income
          tests because no other program makes them categorically eligible.
        </li>
        <li>
          <strong>For Medicaid:</strong> lives where Medicaid covers adults up to 133% of the poverty level, meets every
          other rule, and all wages are taxable.
        </li>
      </ul>

      <h2 id="snap-cases">SNAP cases</h2>
      <GuideTable
        caption="Seven SNAP cases with expected results"
        headers={['Case', 'Month', 'Enter', 'Expect']}
        rows={SNAP_CASES.map(({ id, month, facts, expected }) => [id, month, facts, expected])}
      />
      <p>
        S3 and S4 have the same wages. Only the month changes, because the income limit rose on October 1. If both months
        give the same answer, the system isn't using the right year's figures.
      </p>

      <h2 id="medicaid-cases">Medicaid cases</h2>
      <GuideTable
        caption="Six Medicaid cases with expected results, October 2026"
        headers={['Case', 'Enter', 'Expect']}
        rows={MEDICAID_CASES.map(({ id, facts, expected }) => [id, facts, expected])}
      />
      <p>
        M2 is the one to watch. The agency "may not deny or terminate eligibility or reduce benefits" on data like this
        unless it "has sought additional information from the individual" and given notice and hearing rights (
        <Cite href={cfr42('435.952', '(d)')}>42 CFR 435.952(d)</Cite>). M4 shows why each program needs its own math: $1,735
        is too much for SNAP and within the limit for Medicaid. These six Medicaid cases use October 2026 and the 2026
        federal poverty guideline ($15,960), before community engagement screening took effect on January 1, 2027 (
        <Cite href={cfr42('435.550')}>42 CFR 435.550</Cite>). When HHS publishes new poverty guidelines each January,
        add a date-boundary test case for Medicaid just like SNAP case S7.
      </p>

      <h2 id="check-the-math-by-hand">Check the math by hand</h2>
      <p>These three show each step, so a reviewer can follow the result without the system.</p>
      <GuideTable
        caption="S3: SNAP with $1,710 in wages"
        headers={['Step', 'Amount']}
        rows={[
          [<>Gross income. It is under the {dollars(NEW.grossLimit)} limit (<Cite href={cfr7('273.9', '(a)(1)')}>7 CFR 273.9(a)(1)</Cite>)</>, '$1,710'],
          [<>Take off 20% of wages (<Cite href={cfr7('273.9', '(d)(2)')}>7 CFR 273.9(d)(2)</Cite>)</>, '$342'],
          [<>Take off the standard deduction (<Cite href={cfr7('273.9', '(d)(1)')}>7 CFR 273.9(d)(1)</Cite>)</>, '$217'],
          [<>Income left. Half of it is $575.50, which is more than the $500 rent, so there is no shelter deduction (<Cite href={cfr7('273.9', '(d)(6)(ii)')}>7 CFR 273.9(d)(6)(ii)</Cite>)</>, '$1,151'],
          [<>Net income. It is under the {dollars(NEW.netLimit)} limit (<Cite href={cfr7('273.9', '(a)(2)')}>7 CFR 273.9(a)(2)</Cite>)</>, '$1,151'],
          [<>30% of net income, rounded up (<Cite href={cfr7('273.10', '(e)(2)(ii)(A)')}>7 CFR 273.10(e)(2)(ii)(A)</Cite>)</>, '$346'],
          [<>That is more than the $306 maximum, so the person gets the minimum benefit (<Cite href={cfr7('273.10', '(e)(2)(ii)(C)')}>7 CFR 273.10(e)(2)(ii)(C)</Cite>)</>, '$25'],
        ]}
      />
      <GuideTable
        caption="S6: SNAP with $1,100 in unemployment benefits and no wages"
        headers={['Step', 'Right', 'If counted as wages']}
        rows={[
          ['Gross income', '$1,100', '$1,100'],
          ['Take off 20% of wages', '$0', '$220'],
          ['Take off the standard deduction', '$217', '$217'],
          ['Income left', '$883', '$663'],
          ['Rent above half of that income', '$58.50', '$168.50'],
          ['Net income', '$824.50', '$494.50'],
          ['30% of net income, rounded up', '$248', '$149'],
          ['Benefit: $306 less that amount', '$58', '$157'],
        ]}
      />
      <p>
        An agency may also round to whole dollars at each step (
        <Cite href={cfr7('273.10', '(e)(1)(ii)')}>7 CFR 273.10(e)(1)(ii)</Cite>). These results come out the same either way.
      </p>
      <GuideTable
        caption="M5: Medicaid with $1,800 in wages"
        headers={['Step', 'Amount']}
        rows={[
          [<>Poverty level for one person, $15,960 a year, divided by 12 (<Cite href={SOURCES.povertyGuidelines2026}>HHS guidelines</Cite>)</>, '$1,330'],
          [<>The limit: 133% of that (<Cite href={cfr42('435.119', '(b)(5)')}>42 CFR 435.119(b)(5)</Cite>)</>, '$1,768.90'],
          ['Monthly wages, which are over the limit so far', '$1,800'],
          [<>Take off 5 points of the poverty level (<Cite href={cfr42('435.603', '(d)(4)')}>42 CFR 435.603(d)(4)</Cite>)</>, '$66.50'],
          ['Income to compare, which is now within the limit', '$1,733.50'],
        ]}
      />
      <p>
        M6 starts at $1,850 and ends at $1,783.50, which is still over. The agency then looks at whether the person may
        qualify another way, such as by disability (
        <Cite href={cfr42('435.911', '(c)(2)')}>42 CFR 435.911(c)(2) and (d)</Cite>).
      </p>

      <h2 id="what-the-person-should-see">What the person should see</h2>
      <p>For S1, put the missing answer and the next step first. Here is wording to start from:</p>
      <div className="usa-summary-box" role="region" aria-labelledby="sample-message-title">
        <h3 className="usa-summary-box__heading" id="sample-message-title">We can't estimate your SNAP yet</h3>
        <div className="usa-summary-box__text">
          <p>
            We don't know if anyone in your home was paid wages this month. Enter the amount, or tell us no one was paid.
            Not sure? You can still apply today, and the SNAP office can help you.
          </p>
        </div>
      </div>
      <GoodPractice>
        No rule sets these words. Give "no wages" and "I don't know" their own choices, so a person never has to leave
        the box blank.
      </GoodPractice>

      <h2 id="figures-in-these-cases">Figures in these cases</h2>
      <p>
        SNAP figures are for one person in the 48 States and D.C., in dollars a month. Update the cases when new figures
        come out: SNAP changes every October 1, and the poverty guidelines usually change in January.
      </p>
      <GuideTable
        caption="SNAP figures by federal fiscal year"
        headers={['Figure', `${OLD.from} to ${OLD.through}`, `${NEW.from} to ${NEW.through}`]}
        rows={[
          ['Gross income limit', dollars(OLD.grossLimit), dollars(NEW.grossLimit)],
          ['Net income limit', dollars(OLD.netLimit), dollars(NEW.netLimit)],
          ['Standard deduction', dollars(OLD.standardDeduction), dollars(NEW.standardDeduction)],
          ['Most a household can deduct for shelter', dollars(OLD.shelterCap), dollars(NEW.shelterCap)],
          ['Maximum benefit', dollars(OLD.maximumBenefit), dollars(NEW.maximumBenefit)],
          ['Minimum benefit', dollars(OLD.minimumBenefit), dollars(NEW.minimumBenefit)],
          ['Source', <Cite href={SOURCES.fnsColaMemo2026}>USDA 2026 memo</Cite>, <Cite href={SOURCES.fnsColaMemo2027}>USDA 2027 memo</Cite>],
        ]}
      />

      <h2 id="one-page-test-sheet">One-page test sheet</h2>
      <PrintableTestSheet />

      <h2 id="use-them-in-a-contract">Use them in a contract</h2>
      <p>
        These cases test two of the eight checks in{' '}
        <Link className="usa-link" to={guidePath('checks-to-write-into-a-vendor-contract')}>Vendor Contract Checks for SNAP and Medicaid Systems</Link>:
        that every rate carries its dates, and that each program follows its own rules. Add cases for your own
        jurisdiction's options, such as its utility allowances and categorical eligibility.
      </p>
    </GuidePage>
  );
}
