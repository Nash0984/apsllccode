import { Link } from 'react-router-dom';
import type { DemoRecord } from '../../demos/workflows';

/** Saves sample demo data to the visitor's device. Nothing is sent over the network. */
export function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export interface SourceLink { id: string; label: string; href: string }

/** The source repositories are private. While false, demos list the reviewed files without linking to them. */
export const CODE_IS_PUBLIC = false;

export const INCOME_REV = '0e00bf4b95c84a1f46c39fe9ca4471e2c8f2ed7b';
export const QC_REV = 'd605b31cdedf801409908c7721b84c933fe98e2f';
const income = (path: string) => `https://github.com/Nash0984/income-verification-screens/blob/${INCOME_REV}/${path}`;
const qc = (path: string) => `https://github.com/Nash0984/qc_platform/blob/${QC_REV}/${path}`;

export const INCOME_SOURCES: SourceLink[] = [
  { id: 'S11', label: 'Transparent SNAP calculation and input validation (calculateSnapBenefit.js)', href: income('src/calculation/calculateSnapBenefit.js#L1-L287') },
  { id: 'S12', label: 'Calculation, boundary, effective-date and fixture assertions (calculation.test.js)', href: income('tests/calculation.test.js#L1-L145') },
  { id: 'S13', label: 'Rule-shape validation and effective-date selection (snapRules.js)', href: income('src/calculation/snapRules.js#L1-L82') },
  { id: 'Income workflow', label: 'Worker confirmation, decisions, escalation and reopening', href: income('src/cases/caseService.js') },
  { id: 'Applicant workflow', label: 'Employer records and pay statement submission', href: income('src/applications/applicationService.js') },
  { id: 'Rule fixture', label: 'Dated FY2026 federal tables (not independently validated)', href: income('rules/snap-fy2026.json') },
];

export const QC_SOURCES: SourceLink[] = [
  { id: 'S14', label: 'Review suggestions, unavailable states and comparison worklist (second_look_service.ts)', href: qc('server/domain/second_look_service.ts#L1-L545') },
  { id: 'S15', label: 'Readable learned rules, later-period confirmation and model cards (second_look_train.ts)', href: qc('server/domain/second_look_train.ts#L1-L401') },
  { id: 'S16', label: 'Newer source-check record and sample-data-only restrictions (REAL_DATA_READINESS.md)', href: qc('docs/REAL_DATA_READINESS.md#L1-L116') },
  { id: 'S17', label: 'Reviewer, supervisor and director workflow assertions (workflow.test.ts)', href: qc('test/workflow.test.ts#L1') },
];

export function SourceList({ title, sources, revision }: { title: string; sources: SourceLink[]; revision: string }) {
  return (
    <div className="sys-sources">
      <h4 className="margin-top-0 margin-bottom-1">{title}</h4>
      <p className="margin-top-0">Pinned to revision <code className="sys-code">{revision}</code>. Evidence IDs match docs/software-capability-review/sources.md.</p>
      {!CODE_IS_PUBLIC && <p className="margin-top-0">The code is in a private repository. It’s available on request through our <Link className="usa-link" to="/contact">contact page</Link>.</p>}
      <ul className="usa-list">
        {sources.map((s) => (
          <li key={s.id}>
            <strong>{s.id}:</strong>{' '}
            {CODE_IS_PUBLIC
              ? <a className="usa-link" href={s.href} target="_blank" rel="noreferrer">{s.label}<span className="usa-sr-only"> (opens in a new tab)</span></a>
              : s.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RecordList({ id, records }: { id: string; records: DemoRecord[] }) {
  return (
    <section aria-labelledby={id} className="margin-top-3">
      <h4 id={id} className="margin-y-1">Case record ({records.length} actions)</h4>
      <ol className="sys-records">
        {records.map((r, i) => (
          <li key={i}><span className="sys-records__role">{r.role}</span> {r.action}</li>
        ))}
      </ol>
    </section>
  );
}

export function RoleSelector<T extends string>({ name, legend, roles, value, onChange }: {
  name: string; legend: string; roles: { value: T; label: string }[]; value: T; onChange: (v: T) => void;
}) {
  return (
    <fieldset className="usa-fieldset sys-roles">
      <legend className="usa-legend margin-top-0">{legend}</legend>
      <div className="sys-roles__options">
        {roles.map((r) => (
          <div className="usa-radio" key={r.value}>
            <input className="usa-radio__input usa-radio__input--tile" id={`${name}-${r.value}`} type="radio" name={name}
              value={r.value} checked={value === r.value} onChange={() => { onChange(r.value); }} />
            <label className="usa-radio__label" htmlFor={`${name}-${r.value}`}>{r.label}</label>
          </div>
        ))}
      </div>
    </fieldset>
  );
}

export function ErrorAlert({ message, id }: { message: string | null; id?: string }) {
  if (!message) return null;
  return (
    <div id={id} className="usa-alert usa-alert--error usa-alert--slim margin-y-2" role="alert">
      <div className="usa-alert__body"><p className="usa-alert__text">{message}</p></div>
    </div>
  );
}
