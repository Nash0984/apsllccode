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
          {t('simulators.caseField.hint')}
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
          description="Three working prototypes that show how program rules can be checked, looked up and turned into logic."
          path="/demos"
        />
        <h1 className="font-heading-2xl margin-top-0">Demos</h1>
        <p className="usa-intro measure-5">
          Three working prototypes that show how program rules can be checked, looked up and turned into logic.
        </p>

        <DemoNotice />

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
