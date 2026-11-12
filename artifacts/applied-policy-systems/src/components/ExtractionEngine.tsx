import { useState, type FormEvent } from 'react';
import { LOGIC_PIPELINES } from '../config/ontology';
import { useCase } from '../context/CaseContext';
import { extractFormalLogic } from '../services/gemini';
import { useToast } from '../context/ToastContext';
import { CaseNote } from './CaseNote';
import { useStrings } from '../content/strings';

interface ExecutionResult {
  query: string;
  referenceLabel: string;
  status: 'success' | 'error';
  formalLogic: string;
  jsonSchema: string;
  executionTime: string;
}

const MS_PER_SECOND = 1000;
const JSON_INDENT = 2;
const SECONDS_DECIMALS = 2;

const EXAMPLE_RULE =
  'Participation in the SNAP program shall be limited to those households whose income is determined to be a substantial limiting factor. Gross income must not exceed 130 percent of the poverty line.';

export function ExtractionEngine() {
  const { t } = useStrings();
  const { showToast } = useToast();
  const { activeCaseId, addEvent } = useCase();
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activePipeline, setActivePipeline] = useState(LOGIC_PIPELINES[0]);
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);

  const handleExecute = async () => {
    if (!input.trim() || isProcessing || !activeCaseId) return;

    setIsProcessing(true);
    setExecutionResult(null);
    const startTime = performance.now();

    try {
      const result = await extractFormalLogic(input);
      const endTime = performance.now();

      setExecutionResult({
        query: input,
        referenceLabel: activePipeline.statute,
        status: 'success',
        formalLogic: result.formalLogic,
        jsonSchema: typeof result.jsonSchema === 'string' ? result.jsonSchema : JSON.stringify(result.jsonSchema, null, JSON_INDENT),
        executionTime: `${((endTime - startTime) / MS_PER_SECOND).toFixed(SECONDS_DECIMALS)} seconds`,
      });

      addEvent('Rule Logic Draft', `Drafted SMT-LIB2 rule logic for ${activePipeline.statute}`, activePipeline.id);
      setInput('');
    } catch (error: unknown) {
      console.error('Logic Extraction Error:', error);
      const message = error instanceof Error && error.message ? error.message : 'We could not draft the rule logic. Try again.';
      showToast(message, 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const onFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void handleExecute();
  };

  return (
    <div className="demo-widget">
      <CaseNote />

      <h3 className="font-heading-md margin-top-0 margin-bottom-05">Draft logic from a rule</h3>
      <p className="margin-top-0">An AI model writes the draft. A person must check it before anyone uses it.</p>

      <form className="usa-form maxw-full" onSubmit={onFormSubmit}>
        <label className="usa-label" htmlFor="logic-pipeline">
          Session-log reference
        </label>
        <span className="usa-hint" id="logic-pipeline-hint">
          This selection labels the session log and output only. The model receives the rule text you paste, not this selection.
        </span>
        <select
          className="usa-select maxw-full"
          id="logic-pipeline"
          aria-describedby="logic-pipeline-hint"
          value={activePipeline.id}
          disabled={isProcessing}
          onChange={(e) => {
            const next = LOGIC_PIPELINES.find((pipeline) => pipeline.id === e.target.value);
            if (next) { setActivePipeline(next); setExecutionResult(null); }
          }}
        >
          {LOGIC_PIPELINES.map((pipeline) => (
            <option key={pipeline.id} value={pipeline.id}>
              {pipeline.label}, {pipeline.statute}
            </option>
          ))}
        </select>

        <label className="usa-label" htmlFor="logic-input">
          Paste the rule text
        </label>
        <span className="usa-hint" id="logic-input-hint">
          The tool drafts the rule as SMT-LIB2 solver code and a JSON schema. AI writes the draft. No solver checks it.
        </span>
        <button
          className="usa-button usa-button--outline margin-y-2"
          type="button"
          onClick={() => {
            setInput(EXAMPLE_RULE);
            document.getElementById('logic-input')?.focus();
          }}
        >
          Use example rule
        </button>
        <textarea
          className="usa-textarea maxw-full"
          id="logic-input"
          aria-describedby="logic-input-hint logic-example"
          rows={4}
          value={input}
          onChange={(e) => { setInput(e.target.value); }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              void handleExecute();
            }
          }}
          disabled={isProcessing}
        />
        <p className="demo-example" id="logic-example">
          <strong>Example:</strong> “{EXAMPLE_RULE}”
        </p>
        <button className="usa-button" type="submit" disabled={!input.trim() || isProcessing || !activeCaseId}>
          Draft the logic
        </button>
      </form>

      <div aria-live="polite">
        {isProcessing && <p className="margin-top-3">Drafting rule logic from the text…</p>}

        {executionResult && (
          <section className="margin-top-4" aria-labelledby="logic-results-title">
            <h3 id="logic-results-title" className="font-heading-md margin-bottom-05">
              {t('simulators.aiDraft')}
            </h3>
            <p className="margin-top-0 text-base-dark">
              Reference label: {executionResult.referenceLabel} (not sent to the model). Took {executionResult.executionTime}.
            </p>
            <h4 className="font-heading-sm margin-bottom-05">Rule text you entered</h4>
            <blockquote className="demo-example margin-0">{executionResult.query}</blockquote>

            <div className="grid-row grid-gap">
              <div className="desktop:grid-col-6">
                <h4 className="font-heading-sm margin-bottom-05">Draft logic in SMT-LIB2 (no solver has checked it)</h4>
                <pre className="demo-code">{executionResult.formalLogic}</pre>
              </div>
              <div className="desktop:grid-col-6">
                <h4 className="font-heading-sm margin-bottom-05">Draft rule definition in JSON</h4>
                <pre className="demo-code">{executionResult.jsonSchema}</pre>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
