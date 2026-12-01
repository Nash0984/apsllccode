import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MoneyInput, ToolFrame } from '../components/ToolFrame';
import { centsFromTyped, money, percentOf, plainCitation, typedFromCents } from '../components/toolFormat';
import { REVIEWER_PAY_CHOICES, SAMPLE_CASE } from '../tools/snap-payment-accuracy-review/sample-case.js';
import { agencyBill, reviewCase } from '../tools/snap-payment-accuracy-review/run-review.js';

const CENTS_PER_DOLLAR = 100;
const ONE_MILLION = 1_000_000;
const ONE_THOUSAND = 1_000;
/** Pay a reviewer can enter: $0 to $10,000 a month. */
const MAX_PAY_DOLLARS = 10_000;
const MAX_PAY_CENTS = MAX_PAY_DOLLARS * CENTS_PER_DOLLAR;
/** The cost-share estimate opens on a 9% error rate and $1 billion of yearly benefits, typed in millions. */
const STARTING_RATE = 9;
const STARTING_MILLIONS = 1_000;
const MAX_MILLIONS = 20_000;
const RATE_SCALE_TOP = 15;
const RATE_DIGITS = 1;
const YEAR_DIGITS = 4;
/** FNS-380-1 Item 8 codes and their names on the form. */
const ITEM8 = { correct: 1, overpaid: 2, underpaid: 3, notEligible: 4 } as const;
const ITEM8_NAMES: Record<number, string> = {
  [ITEM8.correct]: 'Amount correct',
  [ITEM8.overpaid]: 'Overissuance',
  [ITEM8.underpaid]: 'Underissuance',
  [ITEM8.notEligible]: 'Ineligible',
};
/** The worksheet line that holds the pay the reviewer verified, and the last line figured before the income test. */
const PAY_LINE = 1;
/** Lines whose rule is the worksheet itself show no source: the table's caption already names the form. */
const WORKSHEET_FORM = 'FNS-380';
const INCOME_TEST_LINE = 10;

/** Large dollar amounts in words: "$100 million", "$1.5 billion". */
const bigMoney = (cents: number) => {
  const inMillions = cents / CENTS_PER_DOLLAR / ONE_MILLION;
  const [value, unit] = inMillions >= ONE_THOUSAND ? [inMillions / ONE_THOUSAND, 'billion'] : [inMillions, 'million'];
  return `$${value.toLocaleString('en-US', { maximumFractionDigits: 1 })} ${unit}`;
};

/** "Under 6%", "6% to under 8%", "10% or more". */
function tierName(minPer: number, nextMinPer: number | undefined) {
  if (minPer === 0 && nextMinPer !== undefined) return `Under ${nextMinPer}%`;
  return nextMinPer === undefined ? `${minPer}% or more` : `${minPer}% to under ${nextMinPer}%`;
}

export default function SnapPaymentAccuracyReview() {
  const payId = useId();
  const rateId = useId();
  const rateSliderId = useId();
  const millionsId = useId();
  const [payTyped, setPayTyped] = useState(typedFromCents(SAMPLE_CASE.reviewerPayCents));
  const [payCents, setPayCents] = useState(SAMPLE_CASE.reviewerPayCents);
  const [rateTyped, setRateTyped] = useState(STARTING_RATE.toFixed(RATE_DIGITS));
  const [ratePercent, setRatePercent] = useState(STARTING_RATE);
  const [millionsTyped, setMillionsTyped] = useState(STARTING_MILLIONS.toLocaleString('en-US'));
  const [millions, setMillions] = useState(STARTING_MILLIONS);

  const typedPay = centsFromTyped(payTyped);
  const payError = typedPay === null || typedPay > MAX_PAY_CENTS ? 'Enter monthly pay from $0 to $10,000, like 2,300.' : null;
  const typedRate = Number(rateTyped);
  const rateError = rateTyped.trim() === '' || !Number.isFinite(typedRate) || typedRate < 0 || typedRate > RATE_SCALE_TOP
    ? `Enter an error rate from 0 to ${RATE_SCALE_TOP}, like 9.5.`
    : null;
  const typedMillionsCents = centsFromTyped(millionsTyped);
  const millionsError = typedMillionsCents === null || typedMillionsCents === 0 || typedMillionsCents > MAX_MILLIONS * CENTS_PER_DOLLAR
    ? 'Enter yearly benefits in millions, from 1 to 20,000, like 1,000.'
    : null;

  const review = useMemo(() => reviewCase(payCents), [payCents]);
  const bill = useMemo(() => agencyBill(ratePercent, millions * ONE_MILLION * CENTS_PER_DOLLAR), [ratePercent, millions]);
  const tolerance = review.toleranceCents ?? 0;
  const startYear = Number(bill.startsOn.slice(0, YEAR_DIGITS));

  const choosePay = (cents: number) => { setPayCents(cents); setPayTyped(typedFromCents(cents)); };
  const typePay = (typed: string) => {
    setPayTyped(typed);
    const cents = centsFromTyped(typed);
    if (cents !== null && cents <= MAX_PAY_CENTS) setPayCents(cents);
  };
  const setRate = (value: number) => { setRatePercent(value); setRateTyped(value.toFixed(RATE_DIGITS)); };
  const typeRate = (typed: string) => {
    setRateTyped(typed);
    const value = Number(typed);
    if (typed.trim() !== '' && Number.isFinite(value) && value >= 0 && value <= RATE_SCALE_TOP) setRatePercent(value);
  };
  const typeMillions = (typed: string) => {
    setMillionsTyped(typed);
    const cents = centsFromTyped(typed);
    if (cents !== null && cents > 0 && cents <= MAX_MILLIONS * CENTS_PER_DOLLAR) setMillions(cents / CENTS_PER_DOLLAR);
  };

  const finding = (() => {
    if (review.item8 === ITEM8.correct) return { counts: false, text: 'No error. The agency paid the right amount.' };
    const amount = money(review.errorCents);
    if (review.item8 === ITEM8.notEligible) {
      return { counts: true, text: `With this pay the household is over the income limit, so all ${amount} was paid in error. That always counts.` };
    }
    const what = review.item8 === ITEM8.overpaid ? `${amount} overpaid` : `${amount} underpaid`;
    return review.counts
      ? { counts: true, text: `${what}. That is more than ${money(tolerance)}, so it counts as a payment error.` }
      : { counts: false, text: `${what}. That is ${money(tolerance)} or less, so it is recorded but does not count.` };
  })();
  const stoppedAtIncomeTest = (line: number) => !review.eligibleAfterReview && line > INCOME_TEST_LINE;

  return (
    <ToolFrame
      title="SNAP payment accuracy review"
      titleId="review-title"
      parts={[
        { id: 'computation-sheet', label: 'Computation sheet' },
        { id: 'review-summary', label: 'Review summary' },
        { id: 'cost-share', label: 'Cost share' },
      ]}
      about={<ReviewAbout startYear={startYear} />}
    >
      <dl className="tool-strip" aria-label="Case under review">
        <div><dt>QC review</dt><dd>Sample case</dd></div>
        <div><dt>Sample month</dt><dd>{SAMPLE_CASE.sampleMonthName}</dd></div>
        <div><dt>Household</dt><dd>{SAMPLE_CASE.householdSize} members</dd></div>
        <div><dt>Rent</dt><dd>{money(SAMPLE_CASE.rentCents)} a month</dd></div>
        <div><dt>Allotment under review</dt><dd>{money(review.agencyBenefitCents)}</dd></div>
      </dl>

      <div className="tool-split">
        <section id="computation-sheet" className="tool-split__main" aria-labelledby="sheet-title">
          <h2 id="sheet-title" className="tool-section-title">Computation sheet <span className="tool-form-number">FNS-380</span></h2>
          <div className="tool-entry">
            <MoneyInput
              id={payId}
              label="Line 1. Monthly pay the reviewer verified"
              hint={`From the pay stubs for ${SAMPLE_CASE.sampleMonthName}. The agency counted ${money(SAMPLE_CASE.agencyPayCents)}.`}
              value={payTyped}
              error={payError}
              onChange={typePay}
            />
            <div className="tool-quick" role="group" aria-label="Fill in a finding">
              <span className="tool-quick__label" aria-hidden="true">Fill in:</span>
              {REVIEWER_PAY_CHOICES.map((choice) => (
                <button
                  key={choice.cents}
                  type="button"
                  className="tool-quick__button"
                  aria-pressed={payCents === choice.cents && payError === null}
                  onClick={() => { choosePay(choice.cents); }}
                >
                  {choice.label} <span className="tool-quick__note">{choice.note}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="tool-table-scroll">
            <table className="usa-table usa-table--borderless tool-sheet">
              <caption className="usa-sr-only">FNS-380 computation sheet for {SAMPLE_CASE.sampleMonthName}, eligibility worker and final QC figures</caption>
              <thead>
                <tr>
                  <th scope="col">Line</th>
                  <th scope="col">Item</th>
                  <th scope="col" className="tool-sheet__number">(1) <span className="tool-wide">Eligibility worker</span><span className="tool-narrow">Worker</span></th>
                  <th scope="col" className="tool-sheet__number">(2) Final QC</th>
                </tr>
              </thead>
              <tbody>
                {[...review.worksheet].sort((a, b) => a.line - b.line).map((row) => {
                  const differs = row.agencyCents !== row.reviewerCents;
                  return (
                    <tr key={row.line} className={row.line === PAY_LINE ? 'tool-sheet__entered' : undefined}>
                      <td className="tool-sheet__line">{row.line}</td>
                      <th scope="row">
                        {row.label}
                        {row.citation && !row.citation.startsWith(WORKSHEET_FORM) && <span className="tool-sheet__source">{plainCitation(row.citation)}</span>}
                      </th>
                      <td className="tool-sheet__number">{money(row.agencyCents)}</td>
                      <td className={`tool-sheet__number ${differs && !stoppedAtIncomeTest(row.line) ? 'tool-sheet__changed' : ''}`}>
                        {stoppedAtIncomeTest(row.line) ? <span className="tool-sheet__stopped">Not figured</span> : money(row.reviewerCents)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {!review.eligibleAfterReview && (
            <p className="tool-note">Column 2 stops at the income test: {review.ineligibleReason}.</p>
          )}
        </section>

        <section id="review-summary" className="tool-split__side" aria-labelledby="summary-title">
          <h2 id="summary-title" className="tool-section-title">Review summary <span className="tool-form-number">FNS-380-1</span></h2>
          <dl className="tool-summary">
            <div><dt>Item 8. Findings</dt><dd>{review.item8} {ITEM8_NAMES[review.item8]}</dd></div>
            <div><dt>Item 9. Allotment under review</dt><dd>{money(review.agencyBenefitCents)}</dd></div>
            <div><dt>Correct allotment</dt><dd>{review.eligibleAfterReview ? money(review.correctBenefitCents) : 'None, ineligible'}</dd></div>
            <div><dt>Item 10. Error amount</dt><dd>{money(review.errorCents)}</dd></div>
            <div><dt>Error threshold</dt><dd>{money(tolerance)}</dd></div>
          </dl>
          <div className={`tool-finding ${finding.counts ? 'tool-finding--counts' : 'tool-finding--clear'}`} aria-live="polite">
            <p className="tool-finding__tag">{finding.counts ? 'Counts toward the error rate' : 'Does not count'}</p>
            <p className="tool-finding__text">{finding.text}</p>
          </div>
          <p className="tool-source">Sources: {plainCitation(review.toleranceCitation)}; {plainCitation(review.countsCitation)}.</p>
        </section>
      </div>

      <section id="cost-share" className="tool-panel" aria-labelledby="cost-share-title">
        <h2 id="cost-share-title" className="tool-section-title">Cost share estimate</h2>
        <p className="tool-lead">From October 1, {startYear}, a payment error rate of 6% or more means the jurisdiction pays part of its SNAP benefit costs.</p>
        <div className="tool-inputs">
          <div className={`usa-form-group margin-top-0 ${rateError ? 'usa-form-group--error' : ''}`}>
            <label className={`usa-label margin-top-0 ${rateError ? 'usa-label--error' : ''}`} htmlFor={rateId}>Payment error rate</label>
            {rateError && <span className="usa-error-message" id={`${rateId}-error`} role="alert">{rateError}</span>}
            <div className="usa-input-group tool-percent">
              <input
                id={rateId}
                className={`usa-input ${rateError ? 'usa-input--error' : ''}`}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={rateTyped}
                aria-describedby={rateError ? `${rateId}-error` : undefined}
                aria-invalid={rateError ? true : undefined}
                onChange={(event) => { typeRate(event.target.value); }}
              />
              <div className="usa-input-suffix" aria-hidden="true">%</div>
            </div>
            <label className="usa-sr-only" htmlFor={rateSliderId}>Payment error rate, slider</label>
            <input
              id={rateSliderId}
              className="usa-range tool-range"
              type="range"
              min={0}
              max={RATE_SCALE_TOP}
              step={0.1}
              value={ratePercent}
              aria-valuetext={`${ratePercent.toFixed(RATE_DIGITS)} percent`}
              onChange={(event) => { setRate(Number(event.target.value)); }}
            />
          </div>
          <MoneyInput
            id={millionsId}
            label="Yearly SNAP benefits, in millions"
            value={millionsTyped}
            error={millionsError}
            onChange={typeMillions}
          />
        </div>
        <div className="tool-split tool-split--even">
          <table className="usa-table usa-table--borderless tool-tiers">
            <caption className="tool-caption">Share of benefit costs the jurisdiction pays</caption>
            <thead>
              <tr><th scope="col">Payment error rate</th><th scope="col" className="tool-sheet__number">Share</th></tr>
            </thead>
            <tbody>
              {bill.tiers.map((tier, index) => {
                const active = tier.sharePct === bill.sharePct;
                return (
                  <tr key={tier.minPer} className={active ? 'tool-tiers__active' : undefined} aria-current={active ? 'true' : undefined}>
                    <th scope="row">{tierName(tier.minPer, bill.tiers[index + 1]?.minPer)}{active && <span className="tool-tiers__here"> Your rate</span>}</th>
                    <td className="tool-sheet__number">{tier.sharePct}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="tool-total" aria-live="polite">
            <p className="tool-total__label">Jurisdiction pays each year</p>
            <p className="tool-total__figure">{bill.sharePct === 0 ? '$0' : bigMoney(bill.stateCost)}</p>
            <div className="tool-meter" aria-hidden="true">
              <div className="tool-meter__fill" style={{ width: percentOf(ratePercent, RATE_SCALE_TOP) }} />
            </div>
            <p className="tool-total__text">
              {bill.sharePct === 0
                ? `At a ${ratePercent.toFixed(RATE_DIGITS)}% error rate, federal funds keep paying all of the agency’s SNAP benefit costs.`
                : `At a ${ratePercent.toFixed(RATE_DIGITS)}% error rate, the agency pays ${bill.sharePct}% of its SNAP benefit costs: ${bigMoney(bill.stateCost)} a year for every ${bigMoney(bill.benefitCosts)} in benefits.`}
            </p>
          </div>
        </div>
        <p className="tool-source">Source: {plainCitation(bill.citation)}. The share starts with fiscal year {startYear + 1}.</p>
      </section>
    </ToolFrame>
  );
}

function ReviewAbout({ startYear }: { startYear: number }) {
  return (
    <div className="tool-about__grid">
      <div>
        <h3 className="font-heading-sm">Who it is for</h3>
        <p>SNAP quality control reviewers, their supervisors and the directors who answer for the error rate.</p>
        <h3 className="font-heading-sm">What it does</h3>
        <p>
          It lays the case out the way a federal review does. Column 1 of the computation sheet holds the figures the
          eligibility worker used. Column 2 holds the reviewer’s final figures. The review summary codes the finding
          as Item 8 of the review schedule and checks the error against the year’s threshold.
        </p>
        <p>
          The cost share estimate applies the tiers in federal law to any error rate and yearly benefit total. The
          share starts on October 1, {startYear}.
        </p>
      </div>
      <div>
        <h3 className="font-heading-sm">What runs</h3>
        <p>
          The review code from our quality control platform runs in your browser on the FY2027 federal figures for the
          48 States and DC. Each line names the rule behind it. The case is fictional, and the code is not in use at
          any agency.
        </p>
        <h3 className="font-heading-sm">What it does not do</h3>
        <p>
          It reviews one budget element, earned income. A full review also checks every other element, interviews the
          household and records each variance by element and nature code. The full platform does that, with a
          supervisor’s check and the error rate forecast. <Link className="usa-link" to="/contact">Ask us about it</Link>.
        </p>
      </div>
    </div>
  );
}
