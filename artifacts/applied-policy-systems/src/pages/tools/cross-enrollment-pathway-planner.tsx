import '../../styles/tool-shell';
import '../../styles/uswds-tools.css';
import './cross-enrollment-pathway-planner.css';
import { Link } from 'react-router';
import { Sources, ToolAbout, ToolBar, ToolFacts } from '../../components/tool-parts';
import { ALL_SOURCES } from '../../tools/cross-enrollment-pathway-planner/sources.ts';
import { PathwayChecker } from './cross-enrollment-pathway-planner-checker';

const TOOL_NAME = 'Cross-Enrollment Pathway and Privacy Planner';

export default function CrossEnrollmentPathwayPlanner() {
  return (
    <div className="planner-tool tool-page uswds-tool">
      <ToolBar name={TOOL_NAME} links={[{ href: '#tool-about-title', label: 'How it works' }, { href: '/tools', label: 'All tools' }]} />
      <header className="page-head">
        <p className="eyebrow"><Link to="/tools">Tools</Link></p>
        <h1>{TOOL_NAME}</h1>
        <p className="lede">
          Check federal tax privacy boundaries and consent rules for cross-enrollment pathways between tax sites,
          human services agencies, revenue offices, and IRS accounts.
        </p>
        <p>Runs in your browser. Nothing you choose is sent. It is a planning aid, not legal advice.</p>
      </header>

      <PathwayChecker />

      <ToolAbout>
        <ToolFacts
          facts={[
            { term: 'Checked against', detail: <Sources sources={ALL_SOURCES} /> },
            { term: 'Covers', detail: 'Federal tax privacy boundaries (26 U.S.C. 6103, 7216, 6713, 6409), IRS Publication 1075 safeguards, SNAP disclosure rules (7 CFR 272.1(c)), Medicaid data reuse (42 CFR 435.948 and 435.952), and community engagement exclusions (42 CFR 435.554(c))' },
            { term: 'Leaves out', detail: 'State-specific data-sharing statutes, agency legal opinions, signed agreements, and renewal-volume modeling' },
          ]}
        />
        <p>
          The checker covers only the combinations whose rules were read, and says when a combination needs legal review.
          Each result shows the official federal and court sources it rests on.
        </p>
        <p>
          For related guidance, see{' '}
          <Link to="/guides/prwora-final-rule-operational-readiness">Agency Readiness for the PRWORA Refundable Credit Rule</Link>,{' '}
          <Link to="/guides/medicaid-community-engagement-operational-readiness">Agency Readiness for Medicaid Community Engagement Rules</Link>,
          and <Link to="/tools/tax-credits-and-benefits-screening">Tax Help and Benefits in One Visit</Link>.
        </p>
      </ToolAbout>
    </div>
  );
}
