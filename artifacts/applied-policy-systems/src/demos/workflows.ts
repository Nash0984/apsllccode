import { calculateSnap, DEFAULT_FACTS, type HouseholdFacts } from './snapCalculation.ts';

export interface DemoRecord { role: string; action: string; details?: unknown }
export type IncomeRole = 'applicant' | 'caseworker' | 'supervisor';
export type IncomeStatus = 'awaiting_applicant' | 'needs_confirmation' | 'ready' | 'with_supervisor' | 'decided';
export interface IncomeState {
  status: IncomeStatus;
  facts: HouseholdFacts;
  date: string;
  jurisdiction: string;
  source: 'employer_record' | 'pay_stub' | null;
  reportedMonthly: number | null;
  evidenceMonthly: number | null;
  confirmed: boolean;
  decision: 'approve' | 'deny' | null;
  previousStatus?: IncomeStatus;
  records: DemoRecord[];
}
export function newIncome(): IncomeState {
  return { status: 'awaiting_applicant', facts: { ...DEFAULT_FACTS }, date: '2026-01-15',
    jurisdiction: 'MD', source: null, reportedMonthly: null, evidenceMonthly: null, confirmed: false,
    decision: null, records: [{ role: 'system', action: 'Created fictional case SYN-INCOME-001.' }] };
}
export type IncomeAction =
  | { type: 'submit'; source: 'employer_record' | 'pay_stub'; facts: HouseholdFacts; date: string; jurisdiction: string }
  | { type: 'confirm'; amount: number }
  | { type: 'approve' | 'deny' | 'escalate' | 'return' | 'reopen' };
export function incomeTransition(state: IncomeState, role: IncomeRole, action: IncomeAction): IncomeState {
  const next = { ...state, records: [...state.records] };
  const require = (allowed: boolean) => { if (!allowed) throw new Error('This role or case stage cannot perform that action.'); };
  if (!['submit', 'confirm', 'approve', 'deny', 'escalate', 'return', 'reopen'].includes(action.type)) throw new Error('Unsupported income action.');
  if (action.type === 'submit') {
    require(role === 'applicant' && state.status === 'awaiting_applicant');
    if (!['employer_record', 'pay_stub'].includes(action.source)) throw new Error('Unsupported evidence source.');
    // Fixture employer lookup is fixed at $1,200, not a live connection.
    next.facts = { ...action.facts, earnedIncome: action.source === 'employer_record' ? 1200 : action.facts.earnedIncome };
    calculateSnap(next.facts, action.date, action.jurisdiction);
    next.date = action.date; next.jurisdiction = action.jurisdiction; next.source = action.source;
    next.reportedMonthly = action.facts.earnedIncome;
    next.evidenceMonthly = next.facts.earnedIncome;
    next.confirmed = action.source === 'employer_record';
    next.status = action.source === 'employer_record' ? 'ready' : 'needs_confirmation';
  } else if (action.type === 'confirm') {
    require(role === 'caseworker' && state.status === 'needs_confirmation');
    if (action.amount !== state.evidenceMonthly) {
      throw new Error(`Confirm the submitted pay stub amount of $${state.evidenceMonthly}. This fixed demo does not support correcting evidence.`);
    }
    next.facts = { ...state.facts, earnedIncome: action.amount };
    calculateSnap(next.facts, state.date, state.jurisdiction); next.status = 'ready'; next.confirmed = true;
  } else if (action.type === 'escalate') {
    require(role === 'caseworker' && ['ready', 'needs_confirmation'].includes(state.status));
    next.previousStatus = state.status; next.status = 'with_supervisor';
  } else if (action.type === 'return') {
    require(role === 'supervisor' && state.status === 'with_supervisor');
    next.status = state.previousStatus!;
  } else if (action.type === 'reopen') {
    require(role === 'caseworker' && state.status === 'decided');
    next.status = 'ready'; next.decision = null;
  } else {
    require(role === 'caseworker' && state.status === 'ready');
    if (!state.confirmed || state.facts.earnedIncome !== state.evidenceMonthly) {
      throw new Error('A decision requires confirmed income that matches the submitted evidence.');
    }
    const result = calculateSnap(state.facts, state.date, state.jurisdiction);
    if ((action.type === 'approve') !== result.eligible) throw new Error('The decision must agree with this fixture calculation.');
    next.status = 'decided'; next.decision = action.type;
  }
  const reason = action.type === 'escalate' ? 'Worker requests a second look at the synthetic evidence before deciding.' :
    action.type === 'reopen' ? 'Worker reopens the fictional case for another review of the recorded decision.' :
    action.type === 'return' ? 'Supervisor reviewed the synthetic evidence; return to caseworker.' : '';
  next.records.push({ role, action: `${action.type}: ${next.status}${next.source ? ` (${next.source})` : ''}.${reason ? ` ${reason}` : ''}`,
    details: { caseId: 'SYN-INCOME-001', source: next.source, facts: { ...next.facts }, date: next.date, jurisdiction: next.jurisdiction,
      reportedMonthly: next.reportedMonthly, evidenceMonthly: next.evidenceMonthly, confirmed: next.confirmed,
      ...(next.status === 'decided' ? { decision: next.decision, calculation: calculateSnap(next.facts, next.date, next.jurisdiction) } : {}) } });
  return next;
}

export type QcRole = 'reviewer' | 'supervisor' | 'director';
export const QC_STAGES = ['Open', 'Field investigation', 'Determination', 'File assembly', 'Supervisory review', 'Cleared', 'Transmitted'] as const;
export interface QcState {
  stage: number;
  evidence: boolean;
  comparison: boolean;
  assembly: boolean;
  finding: 'no_error' | 'error' | null;
  comment: string;
  draft: boolean;
  records: DemoRecord[];
}
export function newQc(): QcState {
  return { stage: 0, evidence: false, comparison: false, assembly: false, finding: null, comment: '', draft: false,
    records: [{ role: 'system', action: 'Imported fictional active SNAP case SYN-QC-001; assigned to reviewer.' }] };
}
export type QcAction =
  | { type: 'evidence' | 'compare' | 'assemble' | 'advance' | 'clear' | 'draft' | 'release' }
  | { type: 'finding'; value: 'no_error' | 'error' }
  | { type: 'return'; comment: string };
export function qcTransition(state: QcState, role: QcRole, action: QcAction, fresh = false): QcState {
  const next = { ...state, records: [...state.records] };
  const require = (allowed: boolean, message = 'This role or review stage cannot perform that action.') => { if (!allowed) throw new Error(message); };
  switch (action.type) {
    case 'evidence': require(role === 'reviewer' && state.stage === 1); next.evidence = true; break;
    case 'compare': require(role === 'reviewer' && state.stage === 2 && state.evidence); next.comparison = true; break;
    case 'finding': require(role === 'reviewer' && state.stage === 2 && state.comparison);
      if (action.value !== 'no_error') throw new Error('This equal-amount fixture supports only a no-error finding. No other findings are modeled.');
      next.finding = action.value; break;
    case 'assemble': require(role === 'reviewer' && state.stage === 3 && state.finding !== null);
      next.assembly = true; break;
    case 'advance':
      require(role === 'reviewer' && state.stage < 4);
      require(state.stage === 0 || (state.stage === 1 && state.evidence) || (state.stage === 2 && state.comparison && state.finding !== null) ||
        (state.stage === 3 && state.assembly), 'Complete the evidence, comparison, finding or file assembly for this stage first.');
      next.stage++; break;
    case 'return':
      require(role === 'supervisor' && state.stage === 4);
      require(fresh, 'Fresh authentication is required in the source system. Simulate it before continuing.');
      require(action.comment.trim().length > 0, 'A supervisor return requires a comment.');
      next.stage = 2; next.comparison = false; next.finding = null; next.assembly = false; next.comment = action.comment.trim(); break;
    case 'clear':
      require(role === 'supervisor' && state.stage === 4 && state.finding !== null);
      require(fresh, 'Fresh authentication is required in the source system. Simulate it before continuing.');
      next.stage = 5; break;
    case 'draft':
      require(role === 'director' && state.stage === 5 && !state.draft); next.draft = true; break;
    case 'release':
      require(role === 'director' && state.stage === 5 && state.draft);
      require(fresh, 'Fresh authentication is required in the source system. Simulate it before continuing.');
      next.stage = 6; break;
    default: throw new Error('Unsupported QC action.');
  }
  next.records.push({ role, action: `${action.type}${action.type === 'finding' ? ` (${action.value})` : ''}: ${QC_STAGES[next.stage]}${action.type === 'return' ? ` — ${next.comment}` : ''}.`,
    details: { caseId: 'SYN-QC-001', certifiedAmount: 144, reviewedAmount: 144, finding: next.finding,
      evidence: next.evidence, comparison: next.comparison, assembly: next.assembly, simulated: true } });
  return next;
}
