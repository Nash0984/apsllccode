/** Formatting shared by the tool pages. Every amount the tools pass around is in whole cents. */

const CENTS_PER_DOLLAR = 100;
const CENT_DIGITS = 2;
const FULL_WIDTH = 100;

/** "$587", or "$58.50" when there are cents. */
export const money = (cents: number) =>
  (cents / CENTS_PER_DOLLAR).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: cents % CENTS_PER_DOLLAR === 0 ? 0 : CENT_DIGITS,
  });

/**
 * A bracketed note and the space before it. Matches " (FY 2027 COLA)" in "7 CFR 273.10 (FY 2027 COLA)";
 * leaves "26 U.S.C. 6409" alone. Tester: https://regex101.com/?regex=%5Cs*%5C(%5B%5E)%5D*%5C)&testString=7%20CFR%20273.10%20(FY%202027%20COLA)
 */
const BRACKETED_NOTE = /\s*\([^)]*\)/g;
/** A dollar sign, comma or space typed into a money box. Matches "$" and "," in "$2,300"; leaves "2300" alone.
 * Tester: https://regex101.com/?regex=%5B%24%2C%5Cs%5D&testString=%242%2C300 */
const MONEY_PUNCTUATION = /[$,\s]/g;
/** Digits only. Matches "2300"; rejects "23.4" and "two". Tester: https://regex101.com/?regex=%5E%5Cd%2B%24&testString=2300 */
const DIGITS = /^\d+$/;
const MAX_CENT_DIGITS = 2;

/** A rule's citation without the notes in brackets after it: "7 CFR 273.10 (FY 2027 COLA)" becomes "7 CFR 273.10". */
export const plainCitation = (citation: string | null) => (citation ?? '').replace(BRACKETED_NOTE, '').trim();

/** A part of a whole as a CSS width, held between 0% and 100%. */
export const percentOf = (part: number, whole: number) => `${Math.max(0, Math.min(FULL_WIDTH, (part / whole) * FULL_WIDTH))}%`;

/**
 * Reads a dollar amount typed into a box ("2,300", "$2300.50") as cents. Returns null for anything else,
 * so the page can say what to fix rather than guess.
 */
export function centsFromTyped(typed: string): number | null {
  const cleaned = typed.replace(MONEY_PUNCTUATION, '');
  const [dollars, cents = '', ...extra] = cleaned.split('.');
  const centsOk = cents === '' || (DIGITS.test(cents) && cents.length <= MAX_CENT_DIGITS);
  if (extra.length > 0 || !DIGITS.test(dollars) || !centsOk || (cleaned.endsWith('.') && cents === '')) return null;
  return Math.round(Number(cleaned) * CENTS_PER_DOLLAR);
}

/** Cents as the plain number a person would type back into a box: 230000 becomes "2,300". */
export const typedFromCents = (cents: number) =>
  (cents / CENTS_PER_DOLLAR).toLocaleString('en-US', { maximumFractionDigits: CENT_DIGITS });
