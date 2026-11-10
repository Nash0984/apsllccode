import { useState, type FormEvent } from 'react';
import { GridContainer } from '@trussworks/react-uswds';
import { Seo } from '../components/Seo';
import { Sandbox } from '../components/Sandbox';
import { PolicyManual } from '../components/PolicyManual';
import { ExtractionEngine } from '../components/ExtractionEngine';
import { AuditDispatchModal } from '../components/AuditDispatchModal';
import { CASE_FIELD_ID } from '../components/CaseNote';
import { useCase } from '../context/CaseContext';
import { useStrings } from '../content/strings';

/** A case ID needs at least this many characters after trimming. */
const MIN_CASE_ID_LENGTH = 5;
const SAMPLE_CASE_ID = 'SAMPLE-1001';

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

/** One labelled case ID field shared by the 3 demos. The ID is stored in CaseContext. */
function CaseIdField() {
  const { t } = useStrings();
  const { activeCaseId, setActiveCaseId } = useCase();
  const [value, setValue] = useState(activeCaseId ?? '');
  const [showError, setShowError] = useState(false);
  const errorId = `${CASE_FIELD_ID}-error`;
  const hintId = `${CASE_FIELD_ID}-hint`;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const id = value.trim();
    if (id.length < MIN_CASE_ID_LENGTH) {
      setShowError(true);
      return;
    }
    setShowError(false);
    setActiveCaseId(id.toUpperCase());
  };

  return (
    <form className="usa-form margin-y-4" onSubmit={onSubmit} noValidate>
      <div className={`usa-form-group${showError ? ' usa-form-group--error' : ''}`}>
        <label className={`usa-label${showError ? ' usa-label--error' : ''}`} htmlFor={CASE_FIELD_ID}>
          {t('simulators.caseField.label')}
        </label>
        <span className="usa-hint" id={hintId}>
          {t('simulators.caseField.hint')} Use the fictional sample ID if you are exploring.
        </span>
        {showError && (
          <span className="usa-error-message" id={errorId} role="alert">
            {t('simulators.caseField.error')}
          </span>
        )}
        <input
          className={`usa-input${showError ? ' usa-input--error' : ''}`}
          id={CASE_FIELD_ID}
          name="caseId"
          type="text"
          autoComplete="off"
          value={value}
          aria-describedby={showError ? `${hintId} ${errorId}` : hintId}
          aria-invalid={showError}
          onChange={(e) => { setValue(e.target.value); }}
        />
      </div>
      <button className="usa-button" type="submit">
        {t('simulators.caseField.button')}
      </button>
      <button
        className="usa-button usa-button--outline"
        type="button"
        onClick={() => {
          setValue(SAMPLE_CASE_ID);
          setShowError(false);
        }}
      >
        Use sample case ID
      </button>
      <p aria-live="polite" className="margin-bottom-0">
        {activeCaseId && (
          <>
            {t('simulators.caseField.active')} <strong>{activeCaseId}</strong>.
          </>
        )}
      </p>
    </form>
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
          description="Three working prototypes for turning sample tax-filing and public-benefit rules into checks, cited answers and reviewable logic."
          path="/demos"
        />
        <h1 className="font-heading-2xl margin-top-0">Demos</h1>
        <p className="usa-intro measure-5">
          Three working prototypes that show how program rules can be checked, looked up and turned into logic.
        </p>
        <p className="measure-5">
          The same approach can support examples from free tax filing, tax credits, SNAP, Medicaid and LIHEAP. These
          demos use simplified sample content; they do not file taxes or make official eligibility decisions.
        </p>

        <DemoNotice />

        <section className="demo-guide margin-y-4" aria-labelledby="demo-guide-title">
          <div>
            <p className="site-eyebrow site-eyebrow--dark">Quick start</p>
            <h2 className="font-heading-lg margin-top-1" id="demo-guide-title">
              Explore with sample data
            </h2>
            <p className="margin-bottom-0">
              Set a fictional case ID, try an example question or rule, then review the session log. Example text is only
              sent to Gemini if you submit it.
            </p>
          </div>
          <ol className="usa-list demo-guide__steps">
            <li>
              <a className="usa-link" href={`#${CASE_FIELD_ID}`}>Set a sample case ID</a>
            </li>
            <li>
              <a className="usa-link" href="#policy-questions">Try an example question</a>
            </li>
            <li>
              {sessionLog.length > 0 ? (
                <a className="usa-link" href="#download-session-log">Review or download your session log</a>
              ) : (
                'After a demo records activity, your session log is ready to review.'
              )}
            </li>
          </ol>
          <p aria-live="polite" className="demo-guide__status">
            {activeCaseId ? 'A case ID is set.' : 'Start by setting a case ID.'}
            {sessionLog.length > 0 ? ' Demo activity is ready to review.' : ' Run a demo to add activity.'}
          </p>
        </section>

        <CaseIdField />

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
            <button id="download-session-log" type="button" className="usa-button usa-button--outline" onClick={() => { setIsModalOpen(true); }}>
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
