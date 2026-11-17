import React, { useRef, useState } from 'react';
import { FileInput, type FileInputRef } from '@trussworks/react-uswds';
import { evaluateDocument, FileData } from '../services/gemini';
import { useToast } from '../context/ToastContext';
import { useCase } from '../context/CaseContext';
import { UNIFIED_VERIFICATION_ONTOLOGY, VERIFICATION_RULES, ExtractedField } from '../config/ontology';
import { trackInteraction } from '../services/analytics';
import { CaseNote } from './CaseNote';
import { useStrings } from '../content/strings';

type Persona = 'client' | 'worker';

const PERSONAS: { id: Persona; label: string }[] = [
  { id: 'client', label: 'Resident' },
  { id: 'worker', label: 'Caseworker' },
];

const ALL_PROTOCOLS = UNIFIED_VERIFICATION_ONTOLOGY.flatMap((domain) => domain.protocols);

const BYTES_PER_MB = 1_048_576;
const MAX_FILE_MB = 5;
/** Largest file the demo accepts. */
const MAX_FILE_BYTES = MAX_FILE_MB * BYTES_PER_MB;

export function Sandbox() {
  const { t } = useStrings();
  const { showToast } = useToast();
  const { activeCaseId, addEvent } = useCase();
  const [persona, setPersona] = useState<Persona>('worker');
  const [protocolId, setProtocolId] = useState(ALL_PROTOCOLS[0].id);
  const [file, setFile] = useState<File | null>(null);
  const [fileData, setFileData] = useState<FileData | null>(null);
  const [appState, setAppState] = useState<'idle' | 'processing' | 'results'>('idle');
  const [extractedVariables, setExtractedVariables] = useState<ExtractedField[]>([]);
  const fileInputRef = useRef<FileInputRef>(null);
  const fileReadVersion = useRef(0);

  const activeProtocol = ALL_PROTOCOLS.find((protocol) => protocol.id === protocolId) ?? ALL_PROTOCOLS[0];
  const label = (item: { workerLabel: string; clientLabel: string }) =>
    persona === 'worker' ? item.workerLabel : item.clientLabel;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    const version = ++fileReadVersion.current;
    setFileData(null);
    setExtractedVariables([]);
    setAppState('idle');
    setFile(null);
    if (!selectedFile) return;
    if (!['image/jpeg', 'image/png', 'application/pdf'].includes(selectedFile.type)) {
      showToast('Choose a JPG, PNG or PDF file.', 'error');
      return;
    }
    if (selectedFile.size > MAX_FILE_BYTES) {
      showToast(`Choose a file smaller than ${MAX_FILE_MB} MB.`, 'error');
      return;
    }
    setFile(selectedFile);
    const reader = new FileReader();
    reader.onloadend = () => {
      if (version !== fileReadVersion.current) return;
      if (reader.error || typeof reader.result !== 'string') {
        showToast('The file could not be read. Choose it again.', 'error');
        return;
      }
      const base64String = (reader.result as string).split(',')[1];
      setFileData({ mimeType: selectedFile.type, data: base64String });
      setAppState('idle');
      setExtractedVariables([]);
    };
    reader.readAsDataURL(selectedFile);
  };

  const clearFile = () => {
    fileReadVersion.current++;
    setFile(null);
    setFileData(null);
    setAppState('idle');
    setExtractedVariables([]);
    fileInputRef.current?.clearFiles();
  };

  const handleSubmit = async () => {
    if (!fileData || !activeCaseId || appState === 'processing' || !Object.hasOwn(VERIFICATION_RULES, protocolId)) return;

    trackInteraction('Sandbox', 'Analyze Document Clicked');
    setAppState('processing');

    try {
      const response = await evaluateDocument(fileData, activeProtocol.id, persona);

      if (response.extractedData && Array.isArray(response.extractedData)) {
        setExtractedVariables(response.extractedData);
        setAppState('results');
        addEvent('Document Evaluation', `Evaluated a document against ${activeProtocol.id} protocol.`, activeProtocol.id);
      } else {
        throw new Error('The check did not return results. Try again.');
      }
    } catch (error: unknown) {
      console.error('Evaluation Error:', error);
      setAppState('idle');
      const message = error instanceof Error && error.message ? error.message : 'We could not analyze the document. Try again.';
      showToast(message, 'error');
    }
  };

  return (
    <div className="demo-widget">
      <CaseNote />

      <fieldset className="usa-fieldset">
        <legend className="usa-legend margin-top-0">Show the wording for</legend>
        <ul className="usa-button-group usa-button-group--segmented margin-top-1">
          {PERSONAS.map((option) => (
            <li key={option.id} className="usa-button-group__item">
              <button
                type="button"
                className={`usa-button${persona === option.id ? '' : ' usa-button--outline'}`}
                aria-pressed={persona === option.id}
                disabled={appState === 'processing'}
                onClick={() => { setPersona(option.id); setAppState('idle'); setExtractedVariables([]); }}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      </fieldset>

      <label className="usa-label" htmlFor="sandbox-rule">
        Verification topic
      </label>
      <select
        className="usa-select maxw-full"
        id="sandbox-rule"
        value={protocolId}
        disabled={appState === 'processing'}
        aria-describedby="sandbox-coverage"
        onChange={(e) => { setProtocolId(e.target.value); setAppState('idle'); setExtractedVariables([]); }}
      >
        {UNIFIED_VERIFICATION_ONTOLOGY.map((domain) => (
          <optgroup key={domain.workerCategory} label={persona === 'worker' ? domain.workerCategory : domain.clientCategory}>
            {domain.protocols.map((protocol) => (
              <option key={protocol.id} value={protocol.id} disabled={!Object.hasOwn(VERIFICATION_RULES, protocol.id)}>
                {label(protocol)}{!Object.hasOwn(VERIFICATION_RULES, protocol.id) ? ' — not implemented' : ''}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      <p id="sandbox-coverage">Document analysis is available for five of the nine listed topics. Unearned income, medical exemption, shelter/utilities and dependent care are unavailable here. Upload a fictional sample only. Extracted information needs human review; this tool does not establish legal sufficiency or current program requirements.</p>

      <div className="usa-summary-box margin-top-3" role="region" aria-labelledby="sandbox-source-title">
        <div className="usa-summary-box__body">
          <h3 className="usa-summary-box__heading" id="sandbox-source-title">
            Topic background — check current program requirements
          </h3>
          <div className="usa-summary-box__text">
            <p className="margin-0">{activeProtocol.statutoryDetail}</p>
          </div>
        </div>
      </div>

      <div className="usa-form-group">
        <label className="usa-label" htmlFor="sandbox-file">
          Sample document
        </label>
        <span className="usa-hint" id="sandbox-file-hint">
          JPG, PNG or PDF, smaller than {MAX_FILE_MB} MB.
        </span>
        <FileInput
          ref={fileInputRef}
          id="sandbox-file"
          name="sandbox-file"
          aria-describedby="sandbox-file-hint"
          accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
          onChange={handleFileChange}
          disabled={appState === 'processing'}
        />
      </div>

      <ul className="usa-button-group margin-top-3">
        <li className="usa-button-group__item">
          <button
            type="button"
            className="usa-button"
            disabled={!fileData || !activeCaseId || appState === 'processing' || !Object.hasOwn(VERIFICATION_RULES, protocolId)}
            onClick={() => { void handleSubmit(); }}
          >
            Analyze sample document
          </button>
        </li>
        {file && (
          <li className="usa-button-group__item">
            <button type="button" className="usa-button usa-button--outline" disabled={appState === 'processing'} onClick={clearFile}>
              Remove the file
            </button>
          </li>
        )}
      </ul>

      <div aria-live="polite">
        {appState === 'processing' && (
          <p className="margin-top-3">Analyzing the document for {label(activeProtocol)}…</p>
        )}

        {appState === 'results' && (
          <section className="margin-top-4" aria-labelledby="sandbox-results-title">
            <h3 id="sandbox-results-title" className="font-heading-md margin-bottom-1">
              AI draft for {label(activeProtocol)}
            </h3>
            <p className="text-bold margin-top-0">{t('simulators.aiDraft')}</p>
            <ul className="usa-card-group">
              {extractedVariables.map((variable, idx) => {
                return (
                  <li key={idx} className="usa-card tablet:grid-col-6">
                    <div className="usa-card__container">
                      <div className="usa-card__header">
                        <h4 className="usa-card__heading">{variable.field}</h4>
                      </div>
                      <div className="usa-card__body">
                        <p>
                          <strong>Value found:</strong> {variable.value}
                        </p>
                        <p>
                          <strong>Model's evidence estimate:</strong> {variable.statutorySufficiency.toFixed(1)} out of 1.
                          {' '}This is an unvalidated model estimate, not legal sufficiency or document acceptance.
                        </p>
                        <p><strong>AI note:</strong> {variable.complianceNote}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
