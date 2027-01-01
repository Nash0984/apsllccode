import { Link } from 'react-router';
import { GUIDES_CHECKED_ON } from '../../content/guides';
import { CheckList, Cite, GuidePage, GuideTable, SOURCES, cfr7, cfr29 } from './guide-parts';

export default function AccessMetricsForAiTools() {
  return (
    <GuidePage
      slug="access-metrics-for-ai-tools"
      lede="Judge an AI tool in a benefits program first by whether eligible people stay enrolled, and only then by the time it saves."
      sources={[
        <Cite href={cfr29('1607.4')}>29 CFR 1607.4</Cite>,
        <Cite href={cfr7('273.2')}>7 CFR 273.2</Cite>,
        <Cite href={SOURCES.fnsMeasures}>FNS, SNAP efficiency and effectiveness measures</Cite>,
        <Cite href={SOURCES.fnsCaperFy2025}>FNS, SNAP case and procedural error rates for fiscal year 2025 (dated June 24, 2026)</Cite>,
        <Cite href={SOURCES.pl11921}>Public Law 119-21, section 10105</Cite>,
        <Cite href={SOURCES.hr11270}>H.R. 11270, section 4102 (signed December 23, 2026)</Cite>,
        <Cite href={SOURCES.irsEitcParticipation2021}>IRS and Census Bureau, EITC Participation Results, Tax Year 2021 (December 2024)</Cite>,
      ]}
      checked={`Each rule was checked against its source on ${GUIDES_CHECKED_ON}. The SNAP cost share dates were checked on December 25, 2026, and the EITC figures on December 26, 2026.`}
    >
      <p>
        These seven measures show whether a tool keeps eligible people enrolled. Count each one for six months before
        launch, then monthly after, and split every measure by language, age, disability, household type and county.
      </p>

      <h2 id="seven-measures">Seven measures</h2>
      <GuideTable
        caption="Seven access measures for an AI tool"
        headers={['Measure', 'What it shows', 'How to count', 'Warning sign']}
        rows={[
          ['Procedural denials and closures', 'People lost to paperwork or no response', 'Procedural denials and closures as a share of all denials and closures', 'The share rises after launch'],
          ['Requests for proof per case', 'Paperwork the tool adds or removes', 'Verification requests divided by cases worked', 'The average rises'],
          ['Hand-off rate', 'How often the tool admits it is unsure', 'Cases the tool passed to a person, as a share of cases it touched', 'Falls toward zero'],
          ['Override rate', 'Whether staff trust and check the tool', 'Tool outputs staff changed, as a share of outputs, with a reason for each', 'Near zero, which suggests rubber stamping, or high, which suggests the tool is wrong'],
          ['Appeal reversals', 'Decisions that did not hold up', 'Appealed decisions reversed or settled for the person, for cases the tool touched against cases it did not', 'Higher on cases the tool touched'],
          ['Flag rate by group', 'Whether one group gets flagged more', 'Share of each group the tool flags', 'One group\'s rate differs from another\'s by more than the four-fifths screen allows'],
          ['Timeliness', 'Whether people get help on time', 'Share of SNAP applications decided within 30 days, and expedited cases within 7', 'Falls after launch'],
        ]}
      />
      <p>
        The four-fifths screen compares each group's rate with the best group's rate. A rate below 80% of the best one
        is generally treated as evidence of adverse impact (<Cite href={cfr29('1607.4')}>29 CFR 1607.4(D)</Cite>). For
        flags, where being flagged is the bad outcome, compare the share of each group not flagged. The SNAP timeliness
        standards are in <Cite href={cfr7('273.2', '(g)(1)')}>7 CFR 273.2(g)</Cite> for 30 days and{' '}
        <Cite href={cfr7('273.2', '(i)(3)')}>273.2(i)</Cite> for expedited service.
      </p>

      <h2 id="use-the-federal-measure-as-an-outside-check">Use the federal measure as an outside check</h2>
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
        Fiscal year 2027 also brings a 25 percent federal share of SNAP administrative costs. Our{' '}
        <Link className="usa-link" to="/guides/snap-fy2027-admin-match-and-error-rate-triage">FY 2027 triage guide</Link> ranks low-cost changes by caseworker
        hours and payment error rate.
      </p>

      <h2 id="how-to-report">How to report</h2>
      <CheckList
        items={[
          'Set a baseline for every measure before launch',
          'Report monthly to program leadership, split by group',
          'Name a person who can pause the tool when a warning sign appears',
          'Publish the results each year',
        ]}
      />
    </GuidePage>
  );
}
