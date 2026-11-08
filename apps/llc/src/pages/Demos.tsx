import { useState } from 'react';
import { GridContainer } from '@trussworks/react-uswds';
import { Seo } from '../components/Seo';
import { Sandbox } from '../components/Sandbox';
import { PolicyManual } from '../components/PolicyManual';
import { ExtractionEngine } from '../components/ExtractionEngine';
import { AuditDispatchModal } from '../components/AuditDispatchModal';
import { useCase } from '../context/CaseContext';

const DEMOS = [
  {
    id: 'document-check',
    title: 'Document check',
    description:
      'Upload a sample document, such as a pay stub, and pick a verification rule. The demo reports which facts it found and whether they meet the rule.',
    component: <Sandbox />,
  },
  {
    id: 'policy-questions',
    title: 'Policy questions',
    description:
      'Ask a plain-language question about a program rule. The demo matches it to the rule that applies and shows that rule’s source.',
    component: <PolicyManual />,
  },
  {
    id: 'rule-to-logic',
    title: 'Rule to logic',
    description:
      'Paste the text of a rule. The demo drafts it as formal logic and as a structured rule definition that engineers can review.',
    component: <ExtractionEngine />,
  },
];

/** Warns visitors before they enter anything into the demos. */
function DemoNotice() {
  return (
    <section className="usa-alert usa-alert--warning usa-alert--slim margin-y-4" aria-label="Before you use the demos">
      <div className="usa-alert__body">
        <p className="usa-alert__text">
          These are prototypes. Use sample data only: anything you enter or upload is sent to Google’s Gemini model for
          processing. The results are not eligibility decisions and are not legal advice.
        </p>
      </div>
    </section>
  );
}

export default function Demos() {
  const { activeCaseId, sessionLog } = useCase();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <GridContainer className="padding-top-6">
        <Seo
          title="Demos"
          description="Three working prototypes that show how program rules can be checked, looked up and turned into logic."
          path="/demos"
        />
        <h1 className="font-heading-2xl margin-top-0">Demos</h1>
        <p className="usa-intro measure-5">
          Three working prototypes that show how program rules can be checked, looked up and turned into logic.
        </p>

        <DemoNotice />

        <nav aria-label="Demos on this page">
          <ul className="usa-list">
            {DEMOS.map((demo) => (
              <li key={demo.id}>
                <a className="usa-link" href={`#${demo.id}`}>
                  {demo.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {activeCaseId && sessionLog.length > 0 && (
          <p>
            <button type="button" className="usa-button usa-button--outline" onClick={() => { setIsModalOpen(true); }}>
              Download the session log
            </button>
          </p>
        )}
      </GridContainer>

      {DEMOS.map((demo) => (
        <section key={demo.id} id={demo.id} className="padding-y-6 border-top-1px border-base-lighter" aria-labelledby={`${demo.id}-title`}>
          <GridContainer>
            <h2 id={`${demo.id}-title`} className="font-heading-xl margin-top-0">
              {demo.title}
            </h2>
            <p className="measure-5">{demo.description}</p>
            <div className="demo-panel margin-top-3">{demo.component}</div>
          </GridContainer>
        </section>
      ))}

      <AuditDispatchModal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); }} />
    </>
  );
}
