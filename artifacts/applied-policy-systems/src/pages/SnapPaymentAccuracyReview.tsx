import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GridContainer } from '@trussworks/react-uswds';
import { REVIEWER_PAY_CHOICES, REVIEWER_PAY_RANGE, SAMPLE_CASE } from '../tools/snap-payment-accuracy-review/sample-case.js';
import { agencyBill, reviewCase } from '../tools/snap-payment-accuracy-review/run-review.js';

const CENTS_PER_DOLLAR = 100;
const ONE_MILLION = 1_000_000;
const BILLION_CENTS = 1_000 * ONE_MILLION * CENTS_PER_DOLLAR;
const FULL_WIDTH = 100;
const CENT_DIGITS = 2;

const money = (cents: number) =>
  (cents / CENTS_PER_DOLLAR).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: cents % CENTS_PER_DOLLAR === 0 ? 0 : CENT_DIGITS,
  });
const ONE_THOUSAND = 1_000;
/** Large dollar amounts in words: "$100 million", "$1.5 billion". */
const bigMoney = (cents: number) => {
  const inMillions = cents / CENTS_PER_DOLLAR / ONE_MILLION;
  const [value, unit] = inMillions >= ONE_THOUSAND ? [inMillions / ONE_THOUSAND, 'billion'] : [inMillions, 'million'];
  return `$${value.toLocaleString('en-US', { maximumFractionDigits: 1 })} ${unit}`;
};
/** A rule's citation without the notes in brackets that follow it (where the copy is stored, the web address). */
const plainCitation = (citation: string | null) => (citation ?? '').replace(/\s*\([^)]*\)/g, '').trim();
const percentOf = (part: number, whole: number) => `${Math.max(0, Math.min(FULL_WIDTH, (part / whole) * FULL_WIDTH))}%`;

const STEPS = ['The agency’s decision', 'The reviewer’s check', 'Does the error count?', 'Why the error rate matters'];

/** Yearly SNAP benefits the cost-share step works from, in cents. */
const YEARLY_BENEFITS_CENTS = BILLION_CENTS;
/** Tier colors, from no share to the highest share. */
const TIER_TONES = ['tier-0', 'tier-1', 'tier-2', 'tier-3'];
const RATE_SCALE_TOP = 15;
/** The error rate the cost-share example opens on, in percent. */
const STARTING_RATE = 9;
/** The error scale shows at least $200, with $20 of room past the error. */
const ERROR_SCALE_MIN_CENTS = 20_000;
const ERROR_SCALE_ROOM_CENTS = 2_000;
/** FNS-380-1 Item 8 codes. */
const ITEM8 = { correct: 1, overpaid: 2, notEligible: 4 } as const;
const YEAR_DIGITS = 4;

function StepHeading({ number, children }: { number: number; children: string }) {
  return (
    <h2 className="tool-step__heading font-heading-lg">
      <span className="tool-step__number" aria-hidden="true">{number}</span>
      <span className="usa-sr-only">Step {number}: </span>
      {children}
    </h2>
  );
}

function BenefitBar({ label, cents, top, tone }: { label: string; cents: number; top: number; tone: string }) {
  return (
    <div className="tool-bar">
      <div className="tool-bar__label">{label}</div>
      <div className="tool-bar__track" aria-hidden="true">
        <div className={`tool-bar__fill tool-bar__fill--${tone}`} style={{ width: percentOf(cents, top) }} />
      </div>
      <div className="tool-bar__value">{money(cents)}</div>
    </div>
  );
}

export default function SnapPaymentAccuracyReview() {
  const payId = useId();
  const rateId = useId();
  const [payCents, setPayCents] = useState(SAMPLE_CASE.reviewerPayCents);
  const [ratePercent, setRatePercent] = useState(STARTING_RATE);

  const review = useMemo(() => reviewCase(payCents), [payCents]);
  const bill = useMemo(() => agencyBill(ratePercent, YEARLY_BENEFITS_CENTS), [ratePercent]);
  const tolerance = review.toleranceCents ?? 0;
  const errorScaleTop = Math.max(ERROR_SCALE_MIN_CENTS, review.errorCents + ERROR_SCALE_ROOM_CENTS);
  const startYear = Number(bill.startsOn.slice(0, YEAR_DIGITS));

  const verdict = (() => {
    if (review.item8 === ITEM8.correct) return { tone: 'success', text: 'No error. The agency paid the right amount.' };
    const amount = money(review.errorCents);
    if (review.item8 === ITEM8.notEligible) {
      return { tone: 'error', text: `With this pay the household is over the income limit, so all ${amount} was paid in error. That always counts.` };
    }
    const what = review.item8 === ITEM8.overpaid ? `${amount} overpaid` : `${amount} underpaid`;
    return review.counts
      ? { tone: 'error', text: `${what}. That is more than ${money(tolerance)}, so it counts as a payment error.` }
      : { tone: 'success', text: `${what}. That is ${money(tolerance)} or less, so it is recorded but does not count.` };
  })();

  return (
    <>
      <section className="site-page-head" aria-labelledby="review-title">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark"><Link className="usa-link" to="/tools">Tools</Link></p>
          <h1 id="review-title" className="font-heading-2xl margin-top-1">SNAP payment accuracy review</h1>
          <p className="usa-intro measure-5">
            Follow one sample case through a federal quality control review: the agency’s decision, the reviewer’s
            check, and whether the error counts toward the agency’s payment error rate.
          </p>
          <section className="usa-alert usa-alert--info usa-alert--slim" aria-label="About this tool">
            <div className="usa-alert__body">
              <p className="usa-alert__text">
                A fictional case. The figures come from the review code in our quality control platform, running in
                your browser on the FY2027 federal rules. It is not in use at any agency.
              </p>
            </div>
          </section>
        </GridContainer>
      </section>

      <GridContainer className="padding-y-4">
        <ol className="tool-path" aria-label="The four steps of a review">
          {STEPS.map((step, index) => (
            <li key={step} className="tool-path__step">
              <span className="tool-path__number" aria-hidden="true">{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>

        <section className="tool-step" aria-labelledby="step-1">
          <div id="step-1"><StepHeading number={1}>The agency’s decision</StepHeading></div>
          <div className="tool-case">
            <dl className="tool-case__facts">
              <div><dt>Household</dt><dd>{SAMPLE_CASE.householdSize} people</dd></div>
              <div><dt>Rules</dt><dd>{SAMPLE_CASE.rulesArea}</dd></div>
              <div><dt>Month reviewed</dt><dd>{SAMPLE_CASE.sampleMonthName}</dd></div>
              <div><dt>Rent</dt><dd>{money(SAMPLE_CASE.rentCents)} a month</dd></div>
              <div><dt>Pay the agency counted</dt><dd>{money(SAMPLE_CASE.agencyPayCents)} a month</dd></div>
            </dl>
            <p className="tool-case__result">
              The agency paid <strong>{money(review.agencyBenefitCents)}</strong> in SNAP for the month.
            </p>
          </div>
          <p className="measure-5">Each month, federal rules have the agency pick a random sample of cases like this one for a full review.</p>
        </section>

        <section className="tool-step" aria-labelledby="step-2">
          <div id="step-2"><StepHeading number={2}>The reviewer’s check</StepHeading></div>
          <p className="measure-5">
            The reviewer gets the household’s pay stubs for {SAMPLE_CASE.sampleMonthName} and works the benefit out
            again. Choose what the stubs show.
          </p>
          <div className="tool-choices" role="group" aria-label="Pay the stubs show">
            {REVIEWER_PAY_CHOICES.map((choice) => (
              <button
                key={choice.cents}
                type="button"
                className={`usa-button ${payCents === choice.cents ? '' : 'usa-button--outline'}`}
                aria-pressed={payCents === choice.cents}
                onClick={() => { setPayCents(choice.cents); }}
              >
                {choice.label}
                <span className="tool-choices__note">{choice.note}</span>
              </button>
            ))}
          </div>
          <div className="tool-slider">
            <label className="usa-label" htmlFor={payId}>Or set the monthly pay on the stubs</label>
            <input
              id={payId}
              className="usa-range"
              type="range"
              min={REVIEWER_PAY_RANGE.min}
              max={REVIEWER_PAY_RANGE.max}
              step={REVIEWER_PAY_RANGE.step}
              value={payCents}
              aria-valuetext={money(payCents)}
              onChange={(event) => { setPayCents(Number(event.target.value)); }}
            />
            <p className="tool-slider__value" aria-hidden="true">{money(payCents)} a month</p>
          </div>

          <figure className="tool-figure" aria-labelledby="benefit-caption">
            <figcaption id="benefit-caption" className="tool-figure__caption">SNAP benefit for {SAMPLE_CASE.sampleMonthName}</figcaption>
            <BenefitBar label="The agency paid" cents={review.agencyBenefitCents} top={review.maximumBenefitCents} tone="agency" />
            <BenefitBar label="The right amount" cents={review.correctBenefitCents} top={review.maximumBenefitCents} tone="correct" />
            <p className="tool-figure__note">Bars run up to the {money(review.maximumBenefitCents)} maximum for 3 people.</p>
          </figure>

          <details className="tool-worksheet">
            <summary>See how each amount was worked out</summary>
            <table className="usa-table usa-table--borderless usa-table--stacked">
              <caption className="usa-sr-only">FNS-380 worksheet lines for the agency and the reviewer</caption>
              <thead>
                <tr>
                  <th scope="col">Worksheet line</th>
                  <th scope="col">Agency</th>
                  <th scope="col">Reviewer</th>
                  <th scope="col">Source</th>
                </tr>
              </thead>
              <tbody>
                {review.worksheet.map((row) => (
                  <tr key={row.line}>
                    <th scope="row" data-label="Worksheet line">{row.line}. {row.label}</th>
                    <td data-label="Agency">{money(row.agencyCents)}</td>
                    <td data-label="Reviewer">{money(row.reviewerCents)}</td>
                    <td data-label="Source">{row.citation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!review.eligibleAfterReview && <p>The reviewer’s figures stop at the income limit: {review.ineligibleReason}.</p>}
          </details>
        </section>

        <section className="tool-step" aria-labelledby="step-3">
          <div id="step-3"><StepHeading number={3}>Does the error count?</StepHeading></div>
          <p className="measure-5">
            Errors of {money(tolerance)} or less are recorded but left out of the agency’s payment error rate. Larger
            errors, and any payment to a household that was not eligible, count.
          </p>
          <figure className="tool-figure" aria-labelledby="error-caption">
            <figcaption id="error-caption" className="tool-figure__caption">Size of the error</figcaption>
            <div className="tool-scale" aria-hidden="true">
              <div className="tool-scale__safe" style={{ width: percentOf(tolerance, errorScaleTop) }}>
                <span>Does not count</span>
              </div>
              <div className="tool-scale__line" style={{ left: percentOf(tolerance, errorScaleTop) }}>
                <span>{money(tolerance)}</span>
              </div>
              <div
                className={`tool-scale__marker ${review.counts ? 'tool-scale__marker--counts' : ''}`}
                style={{ left: percentOf(review.errorCents, errorScaleTop) }}
              >
                <span>{money(review.errorCents)}</span>
              </div>
            </div>
          </figure>
          <div className={`usa-alert usa-alert--${verdict.tone} usa-alert--slim`} aria-live="polite">
            <div className="usa-alert__body"><p className="usa-alert__text">{verdict.text}</p></div>
          </div>
          <p className="text-base-dark">Sources: {plainCitation(review.toleranceCitation)}; {plainCitation(review.countsCitation)}.</p>
        </section>

        <section className="tool-step" aria-labelledby="step-4">
          <div id="step-4"><StepHeading number={4}>Why the error rate matters</StepHeading></div>
          <p className="measure-5">
            Counted errors across the year’s sample make the agency’s payment error rate. FNS publishes the rate each
            June. From October 1, {startYear}, a rate of 6% or more also means the jurisdiction pays part of its SNAP
            benefit costs. Move the rate to see the share.
          </p>
          <div className="tool-bill__controls">
            <div>
              <label className="usa-label" htmlFor={rateId}>Payment error rate: {ratePercent.toFixed(1)}%</label>
              <input
                id={rateId}
                className="usa-range"
                type="range"
                min={0}
                max={RATE_SCALE_TOP}
                step={0.1}
                value={ratePercent}
                aria-valuetext={`${ratePercent.toFixed(1)} percent`}
                onChange={(event) => { setRatePercent(Number(event.target.value)); }}
              />
            </div>
          </div>
          <figure className="tool-figure" aria-labelledby="tier-caption">
            <figcaption id="tier-caption" className="tool-figure__caption">Share of benefit costs the agency pays, by error rate</figcaption>
            <div className="tool-tiers" aria-hidden="true">
              {bill.tiers.map((tier, index) => {
                const next = bill.tiers[index + 1]?.minPer ?? RATE_SCALE_TOP;
                const active = tier.sharePct === bill.sharePct;
                return (
                  <div
                    key={tier.minPer}
                    className={`tool-tiers__band tool-tiers__band--${TIER_TONES[index]} ${active ? 'tool-tiers__band--active' : ''}`}
                    style={{ width: percentOf(next - tier.minPer, RATE_SCALE_TOP) }}
                  >
                    <strong>{tier.sharePct}%</strong>
                  </div>
                );
              })}
              <div className="tool-tiers__marker" style={{ left: percentOf(ratePercent, RATE_SCALE_TOP) }} />
            </div>
            <div className="tool-tiers__axis" aria-hidden="true">
              {bill.tiers.map((tier) => (
                <span key={tier.minPer} style={{ left: percentOf(tier.minPer, RATE_SCALE_TOP) }}>{tier.minPer}%</span>
              ))}
              <span style={{ left: '100%' }}>{RATE_SCALE_TOP}%</span>
            </div>
            <p className="tool-figure__note">Error rate along the bottom; the agency’s share in each band.</p>
          </figure>
          <p className="tool-bill__share" aria-live="polite">
            {bill.sharePct === 0
              ? `At a ${ratePercent.toFixed(1)}% error rate, federal funds keep paying all of the agency’s SNAP benefit costs.`
              : `At a ${ratePercent.toFixed(1)}% error rate, the agency pays ${bill.sharePct}% of its SNAP benefit costs: ${bigMoney(bill.stateCost)} a year for every ${bigMoney(bill.benefitCosts)} in benefits.`}
          </p>
          <p className="text-base-dark">Source: {plainCitation(bill.citation)}. The share starts with fiscal year {startYear + 1}.</p>
        </section>

        <section className="tool-step" aria-labelledby="review-next">
          <h2 id="review-next" className="font-heading-lg">What else the platform does</h2>
          <p className="measure-5">
            The full platform runs the whole review: the monthly sample, the reviewer’s findings with their federal
            codes, a supervisor’s check, and the error rate and cost-share forecast for the director. People make every
            decision. <Link className="usa-link" to="/contact">Ask us about it</Link>.
          </p>
        </section>
      </GridContainer>
    </>
  );
}
