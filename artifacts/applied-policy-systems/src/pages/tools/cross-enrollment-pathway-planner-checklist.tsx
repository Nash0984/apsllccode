import { useEffect, useState } from 'react';
import {
  actionPlanText, CATEGORIES, loadDone, saveDone, TASKS, tasksFor, type CategoryId,
} from '../../tools/cross-enrollment-pathway-planner/readiness.ts';
import { Cite, CopyButton, Filters } from './cross-enrollment-pathway-planner-parts';

function downloadActionPlan(text: string) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = '2027-readiness-action-plan.txt';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => { URL.revokeObjectURL(url); }, 1000);
}

export function ReadinessChecklist() {
  const [category, setCategory] = useState<CategoryId>('all');
  const [done, setDone] = useState<string[]>(() => loadDone());
  const [printing, setPrinting] = useState(false);
  const [printStatus, setPrintStatus] = useState('');
  const update = (next: string[]) => { setDone(next); saveDone(next); };
  const toggle = (id: string) => { update(done.includes(id) ? done.filter((item) => item !== id) : [...done, id]); };

  useEffect(() => {
    document.body.classList.toggle('tool-print-sheet', printing);
    return () => { document.body.classList.remove('tool-print-sheet'); };
  }, [printing]);

  useEffect(() => {
    const clearPrint = () => { setPrinting(false); };
    window.addEventListener('afterprint', clearPrint);
    return () => { window.removeEventListener('afterprint', clearPrint); };
  }, []);

  const printChecklist = () => {
    setPrinting(true);
    window.requestAnimationFrame(() => {
      window.print();
    });
  };

  const downloadPlan = () => {
    downloadActionPlan(actionPlanText(done));
    setPrintStatus('Action plan downloaded.');
  };

  return (
    <div className="planner-checklist" data-print-target={printing ? 'true' : undefined}>
      <h2>2027 Readiness Checklist</h2>
      <p className="no-print">Ticks are saved in this browser only.</p>
      <label className="usa-label" htmlFor="planner-progress">{done.length} of {TASKS.length} done</label>
      <progress id="planner-progress" className="planner-progress" max={TASKS.length} value={done.length} data-testid="progress-planner" />
      <div className="no-print">
        <Filters<CategoryId> label="Categories" options={CATEGORIES} value={category} onChange={setCategory} />
      </div>
      <ul className="planner-tasks">
        {tasksFor(category).map((task) => (
          <li key={task.id}>
            <div className="usa-checkbox">
              <input id={`task-${task.id}`} type="checkbox" className="usa-checkbox__input" checked={done.includes(task.id)} onChange={() => { toggle(task.id); }} />
              <label className="usa-checkbox__label" htmlFor={`task-${task.id}`}><strong>{task.when}.</strong> {task.text}</label>
            </div>
            {task.source && <p className="planner-hint"><Cite source={task.source} /></p>}
          </li>
        ))}
      </ul>
      <div className="planner-actions no-print">
        <button type="button" className="usa-button" onClick={printChecklist} data-testid="button-planner-print">Print checklist</button>
        <button type="button" className="usa-button usa-button--outline" onClick={downloadPlan} data-testid="button-planner-download-plan">Download Action Plan (.txt)</button>
        <button type="button" className="usa-button usa-button--outline" onClick={() => { update([]); }} data-testid="button-planner-reset">Reset</button>
      </div>
      <div className="no-print">
        <CopyButton label="Copy Action Plan" text={actionPlanText(done)} testId="button-planner-copy-plan" />
        <p className="sr-only" role="status" aria-live="polite">{printStatus}</p>
      </div>
    </div>
  );
}
