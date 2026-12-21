import { Link } from 'react-router-dom';
import { guidePath } from '../../content/guides';
import { CheckList, Cite, GuidePage, GuideTable, SOURCES, cfr7, cfr29, cfr42 } from './guide-parts';

export default function QuestionsToAskAnAiVendor() {
  return (
    <GuidePage
      slug="questions-to-ask-an-ai-vendor"
      lede="Before an agency buys an AI tool for SNAP, Medicaid or another benefits program, the vendor should answer these 14 questions in writing. A vague answer to any of them is a reason to wait."
      sources={[
        <Cite href={SOURCES.ombM2522}>OMB Memorandum M-25-22 (April 3, 2025)</Cite>,
        <Cite href={SOURCES.fnsAutomation}>FNS, Use of Advanced Automation in SNAP (revised February 24, 2025)</Cite>,
        <><Cite href={cfr7('272.4')}>7 CFR 272.4</Cite> and <Cite href={cfr7('273.2')}>7 CFR 273.2</Cite></>,
        <Cite href={cfr42('435.952')}>42 CFR 435.952</Cite>,
        <Cite href={cfr29('1607.4')}>29 CFR 1607.4</Cite>,
      ]}
    >
      <p>
        The contract terms at the end follow the federal government's own rules for buying AI (
        <Cite href={SOURCES.ombM2522}>OMB M-25-22</Cite>). They bind federal agencies and make a sound model for any
        jurisdiction.
      </p>

      <h2 id="the-questions">The questions</h2>
      <GuideTable
        caption="14 questions for an AI vendor, by topic"
        headers={['Question', 'Topic', 'A good answer']}
        rows={[
          ['Which step in the case does the tool touch, and who makes the decision?', 'Decisions', <>A named step; a merit system agency employee decides (<Cite href={cfr7('272.4', '(a)(2)')}>7 CFR 272.4(a)(2)</Cite>)</>],
          ['Will you supply what we need for the FNS approval request?', 'Decisions', <>Yes, including effects on program access and on merit staff duties (<Cite href={SOURCES.fnsAutomation}>FNS automation guidance</Cite>)</>],
          ['What does the tool do when it is unsure or a fact is missing?', 'Decisions', 'It stops and hands the case to a person; it never denies or closes'],
          ['Can we show every step the tool took on one case at a hearing?', 'Appeals', 'Yes, from a log we own, with the rule and data behind each step'],
          ['Does every policy answer cite the rule it came from?', 'Appeals', 'Yes; with no source, the tool gives no answer'],
          ['Do you check our data before asking people for documents?', 'Data', <>Yes, and the tool never adds a request the rules do not require (<Cite href={cfr42('435.952', '(c)')}>42 CFR 435.952(c)</Cite>)</>],
          ['Will our data or the tool\'s outputs train any model?', 'Data', 'No, in the contract, permanently'],
          ['Where is our data stored, who can see it, and how is it deleted at the end?', 'Data', 'Named locations, named roles, and a deletion date with proof'],
          ['How did you test the tool, and on whose cases?', 'Testing', 'Tests on our own caseload before launch, with results we can share'],
          ['Will you give us what we need for an impact assessment?', 'Testing', 'Yes, including known limits and failure cases'],
          ['How will we see results by language, age, disability, household type and county?', 'Fairness', <>Monthly reports split by group, with the four-fifths screen (<Cite href={cfr29('1607.4')}>29 CFR 1607.4(D)</Cite>)</>],
          ['Does the tool pick which households must send extra proof?', 'Fairness', <>No; extra proof applies to the whole caseload or not at all (<Cite href={cfr7('273.2', '(f)(3)')}>7 CFR 273.2(f)(3)</Cite>)</>],
          ['How will you tell us when the model or its rules change?', 'Change', 'Written notice before any change, with retest results'],
          ['If we leave, what do we keep?', 'Exit', 'Our data, logs, rules and configuration, in standard formats'],
        ]}
      />

      <h2 id="contract-terms-to-require">Contract terms to require</h2>
      <CheckList
        items={[
          'A permanent ban on using non-public agency inputs and outputs to train publicly or commercially available models',
          'Data and model portability, knowledge transfer, and rights to code and models made under the contract',
          'No clause that stops the agency from disclosing inside the agency how the vendor tests or what the tests found',
          'Enough information from the vendor to complete an AI impact assessment',
          'A statement in the solicitation of whether the planned use is high impact',
          'The right to pause or stop the tool when an access measure shows harm',
        ]}
      />
      <p>
        The first five terms come from <Cite href={SOURCES.ombM2522}>OMB M-25-22</Cite>. It requires contracts that
        "permanently prohibit the use of non-public inputted agency data and outputted results to further train publicly
        or commercially available AI algorithms," unless the agency explicitly consents. The sixth is ours: it ties the
        contract to the <Link className="usa-link" to={guidePath('access-metrics-for-ai-tools')}>access measures</Link> an
        agency tracks.
      </p>
    </GuidePage>
  );
}
