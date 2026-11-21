import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useStrings } from '../content/strings';
import { routePolicyQuery } from '../services/gemini';
import { STATE_RULES_ONTOLOGY } from '../config/ontology';
import { useCase } from '../context/CaseContext';
import { CaseNote } from './CaseNote';

/** What the route endpoint returns: a rule ID from STATE_RULES_ONTOLOGY, "UNKNOWN", or free text. */
interface RouteResult {
  message: string;
  error?: boolean;
}

type ChatEntry = { role: 'user'; content: string } | { role: 'system'; content: RouteResult };

/** Delays, in milliseconds, before each progress message changes. */
const PHASE_QUERYING_MS = 600;
const PHASE_VERIFYING_MS = 1200;
const SAMPLE_POLICY_QUESTION = 'How do I count overtime pay that changes each week?';

export function PolicyManual() {
  const { t } = useStrings();
  const { activeCaseId, addEvent } = useCase();
  const [input, setInput] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatEntry[]>([]);
  const [processingPhase, setProcessingPhase] = useState('');
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatScrollRef.current?.scrollTo({ top: chatScrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [chatHistory, processingPhase]);

  const handleSubmit = async () => {
    if (!input.trim() || processingPhase || !activeCaseId) return;

    const userMessage = input.trim();
    setInput('');

    setChatHistory((prev) => [...prev, { role: 'user', content: userMessage }]);
    setProcessingPhase(t('simulators.policyManual.processing.analyzing'));

    // The phase labels only advance while the request runs; a fast reply or an error clears them.
    const timers = [
      setTimeout(() => { setProcessingPhase(t('simulators.policyManual.processing.querying')); }, PHASE_QUERYING_MS),
      setTimeout(() => { setProcessingPhase(t('simulators.policyManual.processing.verifying')); }, PHASE_VERIFYING_MS),
    ];

    let result: RouteResult = { message: 'UNKNOWN' };
    try {
      result = (await routePolicyQuery(userMessage)) as RouteResult;
    } catch (error) {
      result = { message: error instanceof Error ? error.message : 'Policy routing is unavailable. Try again.', error: true };
    } finally {
      timers.forEach(clearTimeout);
      setProcessingPhase('');
    }

    const node = result.message !== 'UNKNOWN' ? STATE_RULES_ONTOLOGY[result.message] : null;
    addEvent(result.error ? 'Policy Query Failed' : 'Policy Query', result.error ? 'Policy routing request failed; no match was determined.' : `Policy query routed to ${result.message}.`, node?.statute);
    setChatHistory((prev) => [...prev, { role: 'system', content: result }]);
  };

  const onFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void handleSubmit();
  };

  const renderSystemResponse = (content: RouteResult) => {
    if (content.error) return <p role="alert">{content.message} No match was returned.</p>;
    if (!content || content.message === 'UNKNOWN') {
      return (
        <div className="usa-alert usa-alert--warning usa-alert--slim margin-0">
          <div className="usa-alert__body">
            <p className="usa-alert__text">{t('simulators.policyManual.chat.unknownResponse')}</p>
          </div>
        </div>
      );
    }

    const node = STATE_RULES_ONTOLOGY[content.message];
    if (!node) {
      return <p className="margin-0">{content.message}</p>;
    }

    return (
      <div className="usa-card margin-0">
        <div className="usa-card__container margin-0">
          <div className="usa-card__header">
            <h4 className="usa-card__heading">
              {t('simulators.policyManual.chat.authoritativeRetrieval')}: <span className="usa-tag">{node.ruleId}</span>
            </h4>
          </div>
          <div className="usa-card__body">
            <p className="text-bold">Suggested match. Check the source before applying it.</p>
            <p className="sys-note">
              <strong>How the match was picked:</strong> Gemini suggested <code>{node.ruleId}</code>.
              The server checked its response structure and allowed ID. The explanation below is a preset lookup,
              not generated reasoning or solver verification. A person must check whether this rule actually applies.
            </p>
            <h5 className="font-heading-xs margin-bottom-05">{t('simulators.policyManual.chat.statutoryAuthority')}</h5>
            <p className="margin-top-0">{node.statute}</p>
            <h5 className="font-heading-xs margin-bottom-05">{t('simulators.policyManual.chat.policyParameters')}</h5>
            <p className="margin-top-0">{node.explanation}</p>
            <h5 className="font-heading-xs margin-bottom-05">{t('simulators.policyManual.chat.systemLogic')}</h5>
            <ol className="usa-list margin-top-0">
              {node.procedure.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="demo-widget">
      <CaseNote />

      <h3 className="font-heading-md margin-top-0 margin-bottom-05">{t('simulators.policyManual.header.title')}</h3>
      <p className="margin-top-0">{t('simulators.policyManual.header.subtitle')}</p>

      {activeCaseId && (
        <p className="text-base-dark">
          {t('simulators.policyManual.chat.activeCase')}: <strong>{activeCaseId}</strong>. Gemini suggests a match from
          three curated rules (overtime, students and utilities); the explanation and source shown below are preset content.
        </p>
      )}

      <div ref={chatScrollRef} className="demo-chat" aria-live="polite">
        {chatHistory.map((msg, idx) => (
          <div key={idx} className={`demo-chat__entry demo-chat__entry--${msg.role}`}>
            <p className="demo-chat__role">
              {msg.role === 'user' ? t('simulators.policyManual.chat.userRole') : t('simulators.policyManual.chat.systemRole')}
            </p>
            {msg.role === 'user' ? <p className="demo-chat__question">{msg.content}</p> : renderSystemResponse(msg.content)}
          </div>
        ))}
        {processingPhase && <p className="margin-y-1">{processingPhase}</p>}
      </div>

      <form className="usa-form maxw-full" onSubmit={onFormSubmit}>
        <label className="usa-label" htmlFor="policy-question">
          Your question
        </label>
        <span className="usa-hint" id="policy-question-hint">
          This experiment covers only overtime income, student exemptions and utility deductions. Other questions may have no match.
        </span>
        <button
          className="usa-button usa-button--outline margin-y-2"
          type="button"
          onClick={() => {
            setInput(SAMPLE_POLICY_QUESTION);
            document.getElementById('policy-question')?.focus();
          }}
        >
          Use example question
        </button>
        <textarea
          className="usa-textarea maxw-full"
          id="policy-question"
          aria-describedby="policy-question-hint"
          rows={3}
          value={input}
          onChange={(e) => { setInput(e.target.value); }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              void handleSubmit();
            }
          }}
          disabled={!activeCaseId || processingPhase !== ''}
        />
        <button className="usa-button margin-top-2" type="submit" disabled={!input.trim() || processingPhase !== '' || !activeCaseId}>
          Ask the question
        </button>
      </form>
    </div>
  );
}
