// Types for household.js, so the site's pages type-check against the household rules.
import type { FilingStatus, Source } from './run-screening.js';

export type NumberTypeId = 'ssn_work' | 'ssn_no_work' | 'itin' | 'none';
export type RelationshipId = 'child' | 'descendant' | 'sibling' | 'sibling_descendant' | 'parent' | 'other_relative' | 'not_related';
export interface PersonInput {
  label?: string;
  relationship: RelationshipId;
  age: number;
  monthsInHome: number;
  /** Born or died during the year: the home counts for more than half the months the person was alive. */
  bornOrDied?: boolean;
  monthsAlive?: number;
  number: NumberTypeId;
  /** Whether the child met Publication 596 Rule 8's U.S. residency test, including its stated exceptions, for EITC only. */
  eitcRule8Met?: StatusAnswer | null;
  citizenOrResident: boolean;
  student: boolean;
  disabled: boolean;
  paysOwnSupport: boolean;
  filesJoint: boolean;
  marriedAtYearEnd: boolean;
  /** Pregnant now, for Medicaid, CHIP and WIC. */
  pregnant?: boolean;
  /** Breastfeeding a baby, with the pregnancy ended under a year ago, for WIC. */
  breastfeeding?: boolean;
  /** A pregnancy ended in the last 6 months, for Medicaid, CHIP and WIC. */
  postpartum?: boolean;
  /** That pregnancy ended on or after the day in POSTPARTUM_PERIOD_FROM, so the 60-day postpartum period reaches the screening month, for Medicaid and CHIP. */
  inPostpartumPeriod?: boolean;
  /** Buys food and makes meals with the filer, for SNAP. Left out, yes. */
  buysFoodTogether?: boolean;
  /** Goes to a school that serves school lunch or breakfast, for school meals and Summer EBT. */
  inSchoolWithMeals?: boolean;
  /** A foster, homeless, migrant or runaway child, or one in Head Start: free school meals and Summer EBT with no income test. */
  fosterChild?: boolean;
  homelessChild?: boolean;
  migrantChild?: boolean;
  runawayChild?: boolean;
  headStart?: boolean;
}
/** A yes/no answer that can preserve uncertainty instead of treating it as yes or no. */
export type StatusAnswer = 'yes' | 'no' | 'not_sure';
export interface AdultInput { age: number; number: NumberTypeId; pregnant?: boolean; breastfeeding?: boolean; postpartum?: boolean; inPostpartumPeriod?: boolean }
export interface HouseholdInput {
  maritalStatus: 'single' | 'married';
  /** Whether Publication 596 Rule 4 is met, including any applicable joint-return exception. */
  eitcRule4Met?: StatusAnswer | null;
  /** Whether Publication 596 Rule 5 is met: the return does not include Form 2555. */
  eitcRule5Met?: StatusAnswer | null;
  /** Whether Publication 596 Rule 6 is met: investment income is within the limit. */
  eitcRule6Met?: StatusAnswer | null;
  /** Whether Publication 596 Rule 14's U.S. home test is met, including its stated exceptions. */
  eitcRule14Met?: StatusAnswer | null;
  taxpayer: AdultInput;
  spouse?: AdultInput;
  keepsUpHome: boolean;
  /** Left out or null when the return has no credit the question is about. */
  statusAtFiling?: StatusAnswer | null;
  people: PersonInput[];
}
export interface RuleTest { id: string; label: string; pass: boolean | null; detail: string; source: Source }
export interface PersonResult {
  index: number;
  label: string;
  tests: Record<'relationship' | 'home' | 'age' | 'support' | 'jointReturn', RuleTest>;
  qualifyingChild: boolean;
  eicChildTests: RuleTest[];
  eicStatutoryChild: boolean;
  /** Meets the child relationship, age and home tests and has a work-valid SSN, before U.S. residence is confirmed. */
  eicChildCandidate: boolean;
  eicChild: boolean;
  ctcTests: RuleTest[];
  ctcChild: boolean;
  dependentChild: boolean;
  otherDependent: boolean;
  outcome: string;
}
export interface FilingStatusResult { id: FilingStatus; label: string; allowed: boolean; reason: string; source: Source }
export type EarnedCreditStatus = 'included' | 'not_eligible' | 'not_determined';
export interface HouseholdEvaluation {
  people: PersonResult[];
  filingStatuses: FilingStatusResult[];
  eicChildren: number;
  ctcChildren: number;
  otherDependents: number;
  householdChildren: number;
  earnedCreditOpen: boolean;
  /** Whether the remaining non-residence tests leave any EITC path open. */
  earnedCreditPotential: boolean;
  /** Whether the return estimate includes EITC, rules it out, or cannot determine it from confirmed residence answers. */
  earnedCreditStatus: EarnedCreditStatus;
  /** Why the Earned Income Tax Credit is closed or not determined, or empty when nothing is unusual. */
  earnedCreditReason: string;
  childCreditOpen: boolean;
  notes: string[];
}
export const RELATIONSHIPS: { id: RelationshipId; label: string; child: boolean }[];
/** Who else each relationship covers, for the hint over the menu. */
export const RELATIONSHIP_HINT: string;
export const NUMBER_TYPES: { id: NumberTypeId; label: string }[];
export const STATUS_ANSWERS: { id: StatusAnswer; label: string }[];
export function isStatusAnswer(value: unknown): value is StatusAnswer;
export function asksStatus(evaluation: Pick<HouseholdEvaluation, 'earnedCreditOpen' | 'ctcChildren'>): boolean;
export function filerOrSpouse65(input: Pick<HouseholdInput, 'taxpayer' | 'spouse'>): boolean;
export function statusLeftOpen(input: Pick<HouseholdInput, 'statusAtFiling'>): boolean;
export const LIMITS: { maximumPeople: number; maximumMonths: number };
export function checkHouseholdPeople(input: HouseholdInput): HouseholdInput;
export function evaluateHousehold(input: HouseholdInput): HouseholdEvaluation;
