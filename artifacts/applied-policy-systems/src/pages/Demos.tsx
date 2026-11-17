import { useState, type FormEvent } from 'react';
import { GridContainer } from '@trussworks/react-uswds';
import { Seo } from '../components/Seo';
import { Sandbox } from '../components/Sandbox';
import { PolicyManual } from '../components/PolicyManual';
import { ExtractionEngine } from '../components/ExtractionEngine';
import { AuditDispatchModal } from '../components/AuditDispatchModal';
import { CASE_FIELD_ID } from '../components/CaseNote';
import { useCase } from '../context/CaseContext';
import { IncomeVerificationDemo } from '../components/demos/IncomeVerificationDemo';
import { SnapQcDemo } from '../components/demos/SnapQcDemo';
import { AuditAnalysis } from '../components/demos/AuditAnalysis';
import { NeurosymbolicGuide } from '../components/demos/NeurosymbolicGuide';
import { useStrings } from '../content/strings';

/** A case ID needs at least this many characters after trimming. */
const MIN_CASE_ID_LENGTH = 5;
const SAMPLE_CASE_ID = 'SAMPLE-1001';

const SYSTEMS = [
  {
    id: 'income-verification',
    roles: 'Applicant, caseworker, supervisor',
    fixture: 'FY2026 SNAP calculation fixture, MD and PA only',
    title: 'Income verification, end to end',
    description:
      'Follow one fictional SNAP application from applicant to caseworker to supervisor. Every calculation step shows its rule and citation. Runs entirely in your browser with fixed synthetic data.',
    component: <IncomeVerificationDemo />,
  },
  {
    id: 'snap-qc-review',
    roles: 'Reviewer, supervisor, director',
    fixture: 'One fictional active case, condensed review stages',
    title: 'SNAP quality control review, end to end',
    description:
      'A separate quality control journey on a fictional active case: reviewer, supervisor and director, each with their own allowed actions. Runs entirely in your browser; nothing is transmitted.',
    component: <SnapQcDemo />,
  },
];

const DEMOS = [
  {
    id: 'document-check',
    title: 'Document analysis',
    description:
      'Upload a sample document and choose a verification topic. The model extracts facts and drafts evidence notes for review beside the source; it does not verify compliance.',
    component: <Sandbox />,
  },
  {
    id: 'policy-questions',
    title: 'Policy questions',
    description:
      'Ask a plain-language question about a program rule. The demo suggests a rule from a limited set and shows its source for review. It sends the question to Google’s Gemini API to make that suggestion.',
    component: <PolicyManual />,
  },
  {
    id: 'rule-to-logic',
    title: 'Rule to logic',
    description:
      'Paste rule text for an AI draft in formal logic and a structured definition. The selected statute is a reference label only; it does not change the draft.',
    component: <ExtractionEngine />,
  },
  {
    id: 'audit-analysis',
    title: 'Session log review',
    description:
      'Ask an AI model to draft possible conflicts across your recorded session events. It is a starting point for human review, not an audit.',
    component: <AuditAnalysis />,
  },
];

/** Warns visitors before they enter anything into the demos. */
function DemoNotice() {
  return (
    <section className="usa-alert usa-alert--warning usa-alert--slim margin-y-3" aria-label="Before you use the AI experiments">
      <div className="usa-alert__body">
        <p className="usa-alert__text">
          These are prototypes. Use fictional data only. When you submit a document, question or rule text, that content
          and the selected document-review options are sent to Google’s Gemini model for processing. Your sample case ID
          and session log are not included in those document, question or rule-text requests. The log is created in this
          browser and saved to your device only if you download it. If you choose Session log review, its recorded
          event contents are sent to Gemini for that separate analysis. AI results may be wrong. They are not tax or eligibility decisions or legal advice.
          {' '}These experiments are not connected to the integrated eligibility engine and do not cover its complete rule set.
        </p>
      </div>
    </section>
  );
}

/** One labelled case ID field for the focused AI experiments only. */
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
    <form className="usa-form margin-y-0" onSubmit={onSubmit} noValidate>
      <div className={`usa-form-group${showError ? ' usa-form-group--error' : ''}`}>
        <label className={`usa-label${showError ? ' usa-label--error' : ''}`} htmlFor={CASE_FIELD_ID}>
          {t('simulators.caseField.label')}
        </label>
        <span className="usa-hint" id={hintId}>
          {t('simulators.caseField.hint')} Use the fictional sample ID if you are exploring. Changing the active ID clears the previous session log; download it first if you want to keep it.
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
      <Seo
        title="Demos: sample workflows and AI experiments"
        description="We show dated, synthetic simulations of SNAP income verification and quality-control workflows. Our separate AI experiments are limited and non-decisional."
        path="/demos"
      />
      <div className="site-page-head demos-head" id="demos-overview">
        <GridContainer>
          <h1 className="font-heading-2xl margin-y-0">Demos</h1>
          <p className="usa-intro measure-5 margin-y-1">
            Follow a rule from policy to calculation to a person&apos;s recorded decision.
          </p>
          <p className="demos-limits" aria-label="Limits that apply to every demo">
            <strong>Fictional data only.</strong> No real household data, no official decisions, no live systems.
            A person decides every outcome.
          </p>

          <nav aria-label="Demos on this page" className="demos-chooser">
            <div className="demos-chooser__group">
              <h2 className="font-heading-md margin-y-0">Start a system simulation</h2>
              <p className="demos-chooser__note">Dated synthetic fixtures. Runs in your browser; nothing is sent.</p>
              <ul className="demos-chooser__list">
                {SYSTEMS.map((demo) => (
                  <li key={demo.id}>
                    <a className="demos-chooser__link" href={`#${demo.id}`}>
                      <span className="demos-chooser__title">{demo.title}</span>
                      <span className="demos-chooser__meta">{demo.roles}</span>
                      <span className="demos-chooser__go" aria-hidden="true">Start</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="demos-chooser__group demos-chooser__group--ai">
              <h2 className="font-heading-md margin-y-0">Focused AI experiments</h2>
              <p className="demos-chooser__note">Isolated and non-decisional. Submissions go to Gemini.</p>
              <ul className="demos-chooser__list demos-chooser__list--compact">
                {DEMOS.map((demo) => (
                  <li key={demo.id}>
                    <a className="demos-chooser__link" href={`#${demo.id}`}>
                      <span className="demos-chooser__title">{demo.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <a className="usa-link demos-chooser__more" href="#neurosymbolic-title">Where AI fits, and where it does not</a>
            </div>
          </nav>
        </GridContainer>
      </div>

      {SYSTEMS.map((demo) => (
        <section key={demo.id} id={demo.id} className="padding-y-6 border-top-1px border-base-lighter" aria-labelledby={`${demo.id}-title`}>
          <GridContainer>
            <p className="site-eyebrow site-eyebrow--dark">System simulation</p>
            <h2 id={`${demo.id}-title`} className="font-heading-xl margin-top-1 margin-bottom-2">
              {demo.title}
            </h2>
            <p className="measure-5 margin-top-0">{demo.description}</p>
            <dl className="demos-facts">
              <div><dt>Roles</dt><dd>{demo.roles}</dd></div>
              <div><dt>Data</dt><dd>{demo.fixture}</dd></div>
              <div><dt>Network</dt><dd>None; reset and download stay on this device</dd></div>
            </dl>
            <div className="demo-panel margin-top-3">{demo.component}</div>
            <p className="margin-bottom-0"><a className="usa-link" href="#demos-overview">Back to all demos</a></p>
          </GridContainer>
        </section>
      ))}

      <div className="border-top-1px border-base-lighter padding-y-6 demos-bridge">
        <GridContainer>
          <NeurosymbolicGuide />
        </GridContainer>
      </div>

      <section className="padding-y-6 border-top-1px border-base-lighter" aria-labelledby="ai-experiments-title">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark">Isolated, limited, non-decisional</p>
          <h2 id="ai-experiments-title" className="font-heading-xl margin-top-1">Focused AI experiments</h2>
          <p className="measure-5">
            Narrow experiments, not systems. Try document analysis, a limited rule suggestion, a draft that turns policy
            text into logic, or a review of your session log. Each is an AI-supported starting point for review, not an
            eligibility or tax decision. The examples use simplified content from free tax filing, tax credits, SNAP,
            Medicaid and LIHEAP.
          </p>
          <DemoNotice />
          <div className="demos-setup">
            <section className="demo-guide" aria-labelledby="demo-guide-title">
              <div>
                <h3 className="font-heading-md margin-top-0" id="demo-guide-title">Explore with sample data</h3>
                <p className="margin-bottom-0">
                  Set a fictional case ID, try an example question or rule, then download the session log. The case ID only
                  groups local activity; submitted documents, questions and rule text go to Gemini.
                </p>
              </div>
              <ol className="usa-list demo-guide__steps">
                <li><a className="usa-link" href={`#${CASE_FIELD_ID}`}>Set a sample case ID</a></li>
                <li><a className="usa-link" href="#policy-questions">Try an example question</a></li>
                <li>{sessionLog.length > 0
                  ? <a className="usa-link" href="#download-session-log">Download your session log</a>
                  : 'After a demo records activity, download the session log.'}</li>
              </ol>
              <p aria-live="polite" className="demo-guide__status">
                {activeCaseId ? 'A case ID is set.' : 'Start by setting a case ID.'}
                {sessionLog.length > 0 ? ' Demo activity is ready to download.' : ' Run a demo to add activity.'}
              </p>
            </section>
            <div>
              <CaseIdField />
              {activeCaseId && sessionLog.length > 0 && (
                <p>
                  <button id="download-session-log" type="button" className="usa-button usa-button--outline" onClick={() => { setIsModalOpen(true); }}>
                    Download the session log
                  </button>
                </p>
              )}
            </div>
          </div>
        </GridContainer>
      </section>

      {DEMOS.map((demo) => (
        <section key={demo.id} id={demo.id} className="padding-y-6 border-top-1px border-base-lighter" aria-labelledby={`${demo.id}-title`}>
          <GridContainer>
            <p className="site-eyebrow site-eyebrow--dark">AI experiment</p>
            <h2 id={`${demo.id}-title`} className="font-heading-xl margin-top-1">
              {demo.title}
            </h2>
            <p className="measure-5">{demo.description}</p>
            <div key={activeCaseId ?? 'no-case'} className="demo-panel margin-top-3">{demo.component}</div>
            <p className="margin-bottom-0"><a className="usa-link" href="#demos-overview">Back to all demos</a></p>
          </GridContainer>
        </section>
      ))}

      <AuditDispatchModal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); }} />
    </>
  );
}
