import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GridContainer } from '@trussworks/react-uswds';
import { SAMPLE_FAMILY, WAGE_CHOICES } from '../tools/tax-credits-and-benefits-screening/sample-family.js';
import { CITATIONS, EIC_CURVE, snapScreen, taxReturn } from '../tools/tax-credits-and-benefits-screening/run-screening.js';

const CENTS_PER_DOLLAR = 100;
const FULL_WIDTH = 100;
const CENT_DIGITS = 2;
const STEPS = ['The family', 'The tax credits', 'The refund and benefits', 'Benefits screening'];

const money = (cents: number) =>
  (cents / CENTS_PER_DOLLAR).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: cents % CENTS_PER_DOLLAR === 0 ? 0 : CENT_DIGITS,
  });
const percentOf = (part: number, whole: number) => `${Math.max(0, Math.min(FULL_WIDTH, (part / whole) * FULL_WIDTH))}%`;
/** A citation without the notes in brackets that follow it: "7 CFR 273.10 (FY 2027 COLA)" becomes "7 CFR 273.10";
 * text with no brackets, such as "26 U.S.C. 6409", is left as it is. */
const plainCitation = (citation: string | null) => (citation ?? '').replace(/\s*\([^)]*\)/g, '').trim();

/** The step 2 picture: the two-child credit as it rises, levels off and falls with pay. */
const CHART_WIDTH = 600;
const CHART_HEIGHT = 220;
const CHART_SIDE_ROOM = 16;
const CHART_TOP_ROOM = 28;
const CHART_BOTTOM_ROOM = 42;
const CHART = { width: CHART_WIDTH, height: CHART_HEIGHT, left: CHART_SIDE_ROOM, right: CHART_SIDE_ROOM, top: CHART_TOP_ROOM, bottom: CHART_BOTTOM_ROOM };
const CENTS_PER_THOUSAND = 100_000;
const AXIS_TOP_THOUSANDS = 60;
const AXIS_STEP_THOUSANDS = 20;
const CHART_TOP_CENTS = AXIS_TOP_THOUSANDS * CENTS_PER_THOUSAND;
const AXIS_TICKS = Array.from({ length: AXIS_TOP_THOUSANDS / AXIS_STEP_THOUSANDS + 1 }, (_, index) => index * AXIS_STEP_THOUSANDS * CENTS_PER_THOUSAND);
/** Room between the axis labels and the bottom edge, the dot's radius, and how far the pay line rises above the curve. */
const TICK_LIFT = 6;
const DOT_RADIUS = 8;
const MARKER_OVERHANG = 12;
/** First and last axis labels sit inside the chart; the rest center on their tick. */
type TextAnchor = 'start' | 'middle' | 'end';
const EDGE_ANCHORS: Record<number, TextAnchor> = { 0: 'start', [CHART_TOP_CENTS]: 'end' };
const tickAnchor = (tick: number): TextAnchor => EDGE_ANCHORS[tick] ?? 'middle';

const chartX = (cents: number) => CHART.left + (cents / CHART_TOP_CENTS) * (CHART.width - CHART.left - CHART.right);
const chartY = (cents: number) => CHART.top + (1 - cents / EIC_CURVE.maximumCents) * (CHART.height - CHART.top - CHART.bottom);

/** The twelve months after the refund arrives, as "Mar 2027" labels. */
function monthsFrom(yearMonth: string, count: number) {
  const [year, month] = yearMonth.split('-').map(Number);
  return Array.from({ length: count }, (_, index) => new Date(Date.UTC(year, month - 1 + index, 1)))
    .map((date) => date.toLocaleString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' }));
}

function StepHeading({ number, children }: { number: number; children: string }) {
  return (
    <h2 className="tool-step__heading font-heading-lg">
      <span className="tool-step__number" aria-hidden="true">{number}</span>
      <span className="usa-sr-only">Step {number}: </span>
      {children}
    </h2>
  );
}

function CreditCurve({ wagesCents, creditCents }: { wagesCents: number; creditCents: number }) {
  const base = chartY(0);
  const outline = [
    [0, 0],
    [EIC_CURVE.phaseInEndCents, EIC_CURVE.maximumCents],
    [EIC_CURVE.plateauEndCents, EIC_CURVE.maximumCents],
    [EIC_CURVE.endCents, 0],
  ].map(([x, y]) => `${chartX(x)},${chartY(y)}`).join(' ');
  const markerX = chartX(Math.min(wagesCents, CHART_TOP_CENTS));
  return (
    <svg className="tool-curve" viewBox={`0 0 ${CHART.width} ${CHART.height}`} role="img" aria-labelledby="curve-title">
      <title id="curve-title">
        {`The credit rises to ${money(EIC_CURVE.maximumCents)} at ${money(EIC_CURVE.phaseInEndCents)} of pay, stays there to ${money(EIC_CURVE.plateauEndCents)}, then falls to nothing at ${money(EIC_CURVE.endCents)}. At ${money(wagesCents)} it is ${money(creditCents)}.`}
      </title>
      <polygon className="tool-curve__area" points={`${chartX(0)},${base} ${outline} ${chartX(EIC_CURVE.endCents)},${base}`} />
      <polyline className="tool-curve__line" points={outline} />
      <line className="tool-curve__axis" x1={chartX(0)} x2={chartX(CHART_TOP_CENTS)} y1={base} y2={base} />
      {AXIS_TICKS.map((tick) => (
        <text key={tick} className="tool-curve__tick" x={chartX(tick)} y={CHART.height - TICK_LIFT} textAnchor={tickAnchor(tick)}>
          {tick === 0 ? '$0' : `$${tick / CENTS_PER_THOUSAND}k`}
        </text>
      ))}
      <line className="tool-curve__marker" x1={markerX} x2={markerX} y1={CHART.top - MARKER_OVERHANG} y2={base} />
      <circle className="tool-curve__dot" cx={markerX} cy={chartY(creditCents)} r={DOT_RADIUS} />
    </svg>
  );
}

export default function TaxCreditsAndBenefitsScreening() {
  const wagesId = useId();
  const [wagesCents, setWagesCents] = useState(SAMPLE_FAMILY.wagesCents);
  const [consent, setConsent] = useState<'yes' | 'no' | null>(null);
  const tax = useMemo(() => taxReturn(wagesCents), [wagesCents]);
  const snap = useMemo(() => snapScreen(wagesCents), [wagesCents]);
  const months = monthsFrom(SAMPLE_FAMILY.refundMonth, CITATIONS.refundNotCountedMonths);

  return (
    <>
      <section className="site-page-head" aria-labelledby="screening-title">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark"><Link className="usa-link" to="/tools">Tools</Link></p>
          <h1 id="screening-title" className="font-heading-2xl margin-top-1">Tax credits and benefits screening</h1>
          <p className="usa-intro measure-5">
            Follow one family through a visit to a free tax site: the credits on their return, why the refund does not
            count against their benefits, and a SNAP screen at the same table.
          </p>
          <section className="usa-alert usa-alert--info usa-alert--slim" aria-label="About this tool">
            <div className="usa-alert__body">
              <p className="usa-alert__text">
                A fictional family. The figures come from our code running in your browser on the federal rules for tax
                year {SAMPLE_FAMILY.taxYear} and the SNAP rules in force in {SAMPLE_FAMILY.filedMonthName}. It is not a
                tax return or a benefits decision.
              </p>
            </div>
          </section>
        </GridContainer>
      </section>

      <GridContainer className="padding-y-4">
        <ol className="tool-path" aria-label="The four steps of the visit">
          {STEPS.map((step, index) => (
            <li key={step} className="tool-path__step">
              <span className="tool-path__number" aria-hidden="true">{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>

        <section className="tool-step" aria-labelledby="step-1">
          <div id="step-1"><StepHeading number={1}>The family</StepHeading></div>
          <div className="tool-case">
            <dl className="tool-case__facts">
              <div><dt>Household</dt><dd>{SAMPLE_FAMILY.people}</dd></div>
              <div><dt>Filing status</dt><dd>{SAMPLE_FAMILY.filingStatus}</dd></div>
              <div><dt>Rent</dt><dd>{money(SAMPLE_FAMILY.rentCents)} a month, utilities included</dd></div>
              <div><dt>Federal tax withheld</dt><dd>None</dd></div>
            </dl>
            <p className="tool-case__result">
              They file their {SAMPLE_FAMILY.taxYear} return in {SAMPLE_FAMILY.filedMonthName}. Their refund:{' '}
              <strong>{money(tax.refundCents)}</strong>.
            </p>
          </div>
          <p className="measure-5" id={wagesId}>Choose the parent’s W-2 wages for the year.</p>
          <div className="tool-choices" role="group" aria-labelledby={wagesId}>
            {WAGE_CHOICES.map((choice) => (
              <button
                key={choice.cents}
                type="button"
                className={`usa-button ${wagesCents === choice.cents ? '' : 'usa-button--outline'}`}
                aria-pressed={wagesCents === choice.cents}
                onClick={() => { setWagesCents(choice.cents); }}
              >
                {choice.label}
                <span className="tool-choices__note">{choice.note}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="tool-step" aria-labelledby="step-2">
          <div id="step-2"><StepHeading number={2}>The tax credits</StepHeading></div>
          <p className="measure-5">
            Two refundable credits make most of the refund. The Earned Income Tax Credit rises with pay, levels off,
            then falls. Part of the Child Tax Credit is paid even when the family owes no tax.
          </p>
          <figure className="tool-figure" aria-labelledby="curve-caption">
            <figcaption id="curve-caption" className="tool-figure__caption">
              Earned Income Tax Credit with two children, by yearly pay
            </figcaption>
            <CreditCurve wagesCents={wagesCents} creditCents={tax.eitcCents} />
            <p className="tool-figure__note">The line marks {money(wagesCents)} in wages: a credit of {money(tax.eitcCents)}.</p>
          </figure>
          <figure className="tool-figure" aria-labelledby="refund-caption">
            <figcaption id="refund-caption" className="tool-figure__caption">What the refund is made of</figcaption>
            <div className="tool-stack" aria-hidden="true">
              <div className="tool-stack__part tool-stack__part--eitc" style={{ width: percentOf(tax.eitcCents, tax.refundCents) }} />
              <div className="tool-stack__part tool-stack__part--ctc" style={{ width: percentOf(tax.refundableChildCreditCents, tax.refundCents) }} />
            </div>
            <ul className="tool-stack__key">
              <li><span className="tool-stack__swatch tool-stack__part--eitc" aria-hidden="true" />Earned Income Tax Credit: {money(tax.eitcCents)}</li>
              <li><span className="tool-stack__swatch tool-stack__part--ctc" aria-hidden="true" />Child Tax Credit paid as a refund: {money(tax.refundableChildCreditCents)}</li>
            </ul>
            {tax.taxCents > 0 && (
              <p className="tool-figure__note">
                The Child Tax Credit first covers the {money(tax.taxCents)} in income tax, so the family owes nothing.
              </p>
            )}
          </figure>
          <details className="tool-worksheet">
            <summary>See how each amount was worked out</summary>
            <table className="usa-table usa-table--borderless usa-table--stacked">
              <caption className="usa-sr-only">Lines of the family’s federal return</caption>
              <thead>
                <tr>
                  <th scope="col">Line</th>
                  <th scope="col">Amount</th>
                  <th scope="col">Source</th>
                </tr>
              </thead>
              <tbody>
                {tax.lines.map((line) => (
                  <tr key={line.label}>
                    <th scope="row" data-label="Line">{line.label}</th>
                    <td data-label="Amount">{money(line.cents)}</td>
                    <td data-label="Source">{line.citation ?? 'Worked out from the lines above'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </section>

        <section className="tool-step" aria-labelledby="step-3">
          <div id="step-3"><StepHeading number={3}>The refund and benefits</StepHeading></div>
          <p className="measure-5">
            Families often worry that a large refund will cost them their benefits. It cannot. Federal law bars any
            federal or federally funded program from counting the refund as income, or as savings for 12 months.
          </p>
          <figure className="tool-figure" aria-labelledby="months-caption">
            <figcaption id="months-caption" className="tool-figure__caption">
              The {money(tax.refundCents)} refund arrives in {months[0]}. It is not counted through {months.at(-1)}.
            </figcaption>
            <ol className="tool-months" aria-label="Months the refund is not counted">
              {months.map((month) => <li key={month}>{month}</li>)}
            </ol>
          </figure>
          <p className="text-base-dark">Source: {CITATIONS.refundNotCounted}.</p>
        </section>

        <section className="tool-step" aria-labelledby="step-4">
          <div id="step-4"><StepHeading number={4}>Benefits screening</StepHeading></div>
          <p className="measure-5">
            The site asks before it uses anything from the return for a benefits screen. Saying no never changes or
            delays the family’s tax help.
          </p>
          <div className="tool-consent">
            <p className="tool-consent__question">May we use your pay and household from this return to check for SNAP?</p>
            <div className="tool-consent__buttons" role="group" aria-label="The family’s answer">
              <button type="button" className={`usa-button ${consent === 'yes' ? '' : 'usa-button--outline'}`} aria-pressed={consent === 'yes'} onClick={() => { setConsent('yes'); }}>
                Yes, check for SNAP
              </button>
              <button type="button" className={`usa-button ${consent === 'no' ? '' : 'usa-button--outline'}`} aria-pressed={consent === 'no'} onClick={() => { setConsent('no'); }}>
                No, thanks
              </button>
            </div>
          </div>
          <div aria-live="polite">
            {consent === 'no' && (
              <p className="tool-figure">No screen is run. The return is filed the same way, on the same day.</p>
            )}
            {consent === 'yes' && (
              <figure className="tool-figure" aria-labelledby="snap-caption">
                <figcaption id="snap-caption" className="tool-figure__caption">
                  Estimated SNAP a month, on {money(snap.monthlyPayCents)} of monthly pay
                </figcaption>
                {snap.eligible ? (
                  <>
                    <div className="tool-bar">
                      <div className="tool-bar__label">Estimate</div>
                      <div className="tool-bar__track" aria-hidden="true">
                        <div className="tool-bar__fill tool-bar__fill--correct" style={{ width: percentOf(snap.benefitCents, snap.maximumBenefitCents) }} />
                      </div>
                      <div className="tool-bar__value">{money(snap.benefitCents)}</div>
                    </div>
                    <p className="tool-figure__note">
                      Bar runs up to the {money(snap.maximumBenefitCents)} maximum for 3 people. With the family’s yes,
                      the site refers them to the benefits agency, which decides.
                    </p>
                  </>
                ) : (
                  <p className="margin-y-0">
                    {money(snap.monthlyPayCents)} a month is over the {money(snap.grossLimitCents ?? 0)} gross income
                    limit for 3 people, so the screen does not refer the family for SNAP.
                  </p>
                )}
              </figure>
            )}
          </div>
          <p className="text-base-dark">
            Sources: {[...new Set([CITATIONS.consentToShare, plainCitation(snap.maximumCitation), plainCitation(snap.grossLimitCitation)])].join('; ')}.
          </p>
        </section>

        <section className="tool-step" aria-labelledby="screening-next">
          <h2 id="screening-next" className="font-heading-lg">Bringing benefits screening to tax sites</h2>
          <p className="measure-5">
            We help free tax programs and benefits agencies plan screening like this: the consent, the hand-off and
            the rules behind every figure. <Link className="usa-link" to="/contact">Ask us about it</Link>.
          </p>
        </section>
      </GridContainer>
    </>
  );
}
