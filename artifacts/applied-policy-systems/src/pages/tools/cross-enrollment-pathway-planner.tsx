import '../../styles/tool-shell';
import '../../styles/uswds-tools.css';
import './cross-enrollment-pathway-planner.css';
import { useState, type KeyboardEvent } from 'react';
import { useSearchParams, Link } from 'react-router';
import { ToolAbout, ToolBar } from '../../components/tool-parts';
import { PathwayChecker } from './cross-enrollment-pathway-planner-checker';
import { ReadinessChecklist } from './cross-enrollment-pathway-planner-checklist';
import { ConversionLadder } from './cross-enrollment-pathway-planner-ladder';
import { ExParteSimulator } from './cross-enrollment-pathway-planner-simulator';

const TOOL_NAME = 'Cross-Enrollment Pathway and Privacy Planner';

const TABS = [
  { id: 'checker', label: 'Pathway Checker', Panel: PathwayChecker },
  { id: 'simulator', label: 'Ex Parte Simulator', Panel: ExParteSimulator },
  { id: 'ladder', label: 'Conversion Ladder', Panel: ConversionLadder },
  { id: 'readiness', label: '2027 Readiness Checklist', Panel: ReadinessChecklist },
] as const;

const STEP: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };

function readTabIndex(params: URLSearchParams): number {
  const value = params.get('tab');
  const index = TABS.findIndex((tab) => tab.id === value);
  return index >= 0 ? index : 0;
}

export default function CrossEnrollmentPathwayPlanner() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [active, setActive] = useState(() => readTabIndex(searchParams));

  const selectTab = (index: number, focus = false) => {
    setActive(index);
    const nextParams = new URLSearchParams(searchParams);
    if (index === 0) nextParams.delete('tab');
    else nextParams.set('tab', TABS[index].id);
    setSearchParams(nextParams, { replace: true });
    const button = document.getElementById(`planner-tab-${TABS[index].id}`);
    button?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (focus) button?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = TABS.length - 1;
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? last : event.key in STEP ? (active + STEP[event.key] + TABS.length) % TABS.length : null;
    if (next === null) return;
    event.preventDefault();
    selectTab(next, true);
  };

  return (
    <div className="planner-tool tool-page uswds-tool">
      <ToolBar name="Pathway Planner" links={[{ href: '#tool-about-title', label: 'How it works' }, { href: '/tools', label: 'All tools' }]} />
      <header className="page-head">
        <p className="eyebrow"><Link to="/tools">Tools</Link></p>
        <h1>{TOOL_NAME}</h1>
        <p className="lede">
          Check federal tax privacy boundaries across cross-enrollment channels, model Medicaid ex parte renewal gains,
          compare empirical conversion tiers, and track 2027 operational deadlines.
        </p>
        <p>Runs in your browser. Nothing you choose is sent. It is a planning aid, not legal advice.</p>
      </header>

      <div className="planner-tabs" role="tablist" aria-label="Planner sections" onKeyDown={onKeyDown}>
        {TABS.map((tab, index) => (
          <button
            key={tab.id}
            id={`planner-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls={`planner-panel-${tab.id}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => { selectTab(index); }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {TABS.map(({ id, Panel }, index) => (
        <div key={id} id={`planner-panel-${id}`} role="tabpanel" aria-labelledby={`planner-tab-${id}`} hidden={index !== active}>
          <Panel />
        </div>
      ))}

      <ToolAbout>
        <p>
          The checker covers only the combinations whose rules were read, and says when a combination needs legal review.
          Each result shows the sources it rests on.
        </p>
      </ToolAbout>
    </div>
  );
}
