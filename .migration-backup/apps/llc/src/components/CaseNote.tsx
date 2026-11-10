import { useCase } from '../context/CaseContext';
import { useStrings } from '../content/strings';

/** The id of the shared case ID field on the Demos page. Each demo links to it. */
export const CASE_FIELD_ID = 'demo-case-id';

/** Tells the visitor to set a sample case ID first. Renders nothing once a case is set. */
export function CaseNote() {
  const { t } = useStrings();
  const { activeCaseId } = useCase();
  if (activeCaseId) return null;
  return (
    <div className="usa-alert usa-alert--info usa-alert--slim margin-bottom-3">
      <div className="usa-alert__body">
        <p className="usa-alert__text">
          {t('simulators.caseNote.before')}{' '}
          <a className="usa-link" href={`#${CASE_FIELD_ID}`}>
            {t('simulators.caseNote.link')}
          </a>{' '}
          {t('simulators.caseNote.after')}
        </p>
      </div>
    </div>
  );
}
