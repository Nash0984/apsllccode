import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MoneyInput, ToolFrame } from '../components/ToolFrame';
import { centsFromTyped, money, percentOf, plainCitation, typedFromCents } from '../components/toolFormat';
import { SAMPLE_FAMILY, WAGE_CHOICES } from '../tools/tax-credits-and-benefits-screening/sample-family.js';
import { CITATIONS, EIC_CURVE, snapScreen, taxReturn } from '../tools/tax-credits-and-benefits-screening/run-screening.js';

const CENTS_PER_DOLLAR = 100;
/** Wages the return covers: the tax engine stops at the top of the 12% rate, so the box takes $0 to $90,000. */
const MAX_WAGES_DOLLARS = 90_000;
const MAX_WAGES_CENTS = MAX_WAGES_DOLLARS * CENTS_PER_DOLLAR;

/** The sections of the return, in the order a preparer works them, like the menu in VITA tax software. */
const SECTIONS = ['Basic information', 'Income', 'Credits', 'Summary', 'Benefits check'] as const;
const [BASIC, INCOME, CREDITS, SUMMARY, BENEFITS] = SECTIONS.map((_, index) => index);

/** The credit chart: the two-child Earned Income Tax Credit as it rises, levels off and falls with pay. */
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
const TICK_LIFT = 6;
const DOT_RADIUS = 8;
const MARKER_OVERHANG = 12;
type TextAnchor = 'start' | 'middle' | 'end';
const EDGE_ANCHORS: Record<number, TextAnchor> = { 0: 'start', [CHART_TOP_CENTS]: 'end' };
const tickAnchor = (tick: number): TextAnchor => EDGE_ANCHORS[tick] ?? 'middle';
const chartX = (cents: number) => CHART.left + (cents / CHART_TOP_CENTS) * (CHART.width - CHART.left - CHART.right);
const chartY = (cents: number) => CHART.top + (1 - cents / EIC_CURVE.maximumCents) * (CHART.height - CHART.top - CHART.bottom);

/** The months after the refund arrives, as "Mar 2027" labels. */
function monthsFrom(yearMonth: string, count: number) {
  const [year, month] = yearMonth.split('-').map(Number);
  return Array.from({ length: count }, (_, index) => new Date(Date.UTC(year, month - 1 + index, 1)))
    .map((date) => date.toLocaleString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' }));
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
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const [section, setSection] = useState(BASIC);
  const [wagesTyped, setWagesTyped] = useState(typedFromCents(SAMPLE_FAMILY.wagesCents));
  const [wagesCents, setWagesCents] = useState(SAMPLE_FAMILY.wagesCents);
  const [consent, setConsent] = useState<'yes' | 'no' | null>(null);
  const tax = useMemo(() => taxReturn(wagesCents), [wagesCents]);
  const snap = useMemo(() => snapScreen(wagesCents), [wagesCents]);
  const months = monthsFrom(SAMPLE_FAMILY.refundMonth, CITATIONS.refundNotCountedMonths);

  const typedWages = centsFromTyped(wagesTyped);
  const wagesError = typedWages === null || typedWages > MAX_WAGES_CENTS ? 'Enter wages from $0 to $90,000, like 22,200.' : null;
  const typeWages = (typed: string) => {
    setWagesTyped(typed);
    const cents = centsFromTyped(typed);
    if (cents !== null && cents <= MAX_WAGES_CENTS) setWagesCents(cents);
  };
  const chooseWages = (cents: number) => { setWagesCents(cents); setWagesTyped(typedFromCents(cents)); };
  const goTo = (index: number) => { moved.current = true; setSection(index); };

  // Moving between sections puts focus on the new section's heading, so a screen reader starts there.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [section]);

  const refundLabel = tax.refundCents >= 0 ? 'Federal refund' : 'Federal balance due';
  const refundFigure = money(Math.abs(tax.refundCents));

  return (
    <ToolFrame
      title="Tax credits and benefits screening"
      titleId="screening-title"
      parts={[]}
      about={<ScreeningAbout />}
    >
      <dl className="tool-strip tool-strip--monitor" aria-label="Return summary">
        <div><dt>Tax year</dt><dd>{SAMPLE_FAMILY.taxYear}</dd></div>
        <div><dt>Filing status</dt><dd>{SAMPLE_FAMILY.filingStatus}</dd></div>
        <div><dt>Federal AGI</dt><dd>{money(tax.wagesCents)}</dd></div>
        <div className="tool-strip__total"><dt>{refundLabel}</dt><dd>{refundFigure}</dd></div>
      </dl>

      <div className="tool-app">
        <nav className="tool-app__menu" aria-label="Sections of the return">
          <ol>
            {SECTIONS.map((name, index) => (
              <li key={name}>
                <button
                  type="button"
                  aria-current={section === index ? 'step' : undefined}
                  onClick={() => { goTo(index); }}
                >
                  <span className="tool-app__menu-number" aria-hidden="true">{index + 1}</span>
                  {name}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div className="tool-app__page">
          <h2 ref={headingRef} tabIndex={-1} className="tool-section-title">{SECTIONS[section]}</h2>

          {section === BASIC && (
            <>
              <p className="tool-lead">From the family’s intake sheet, Form 13614-C.</p>
              <dl className="tool-fields">
                <div><dt>Household</dt><dd>{SAMPLE_FAMILY.people}</dd></div>
                <div><dt>Filing status</dt><dd>{SAMPLE_FAMILY.filingStatus}</dd></div>
                <div><dt>Dependents who lived with the parent all year</dt><dd>2</dd></div>
                <div><dt>Rent</dt><dd>{money(SAMPLE_FAMILY.rentCents)} a month, utilities included</dd></div>
                <div><dt>Filing in</dt><dd>{SAMPLE_FAMILY.filedMonthName}, at a free tax site</dd></div>
              </dl>
            </>
          )}

          {section === INCOME && (
            <>
              <p className="tool-lead">Form W-2 from the parent’s employer.</p>
              <div className="tool-w2">
                <MoneyInput id={wagesId} label="Box 1. Wages, tips, other compensation" value={wagesTyped} error={wagesError} onChange={typeWages} />
                <dl className="tool-fields tool-fields--single">
                  <div><dt>Box 2. Federal income tax withheld</dt><dd>{money(SAMPLE_FAMILY.withheldCents)}</dd></div>
                </dl>
              </div>
              <div className="tool-quick" role="group" aria-label="Fill in wages">
                <span className="tool-quick__label" aria-hidden="true">Fill in:</span>
                {WAGE_CHOICES.map((choice) => (
                  <button
                    key={choice.cents}
                    type="button"
                    className="tool-quick__button"
                    aria-pressed={wagesCents === choice.cents && wagesError === null}
                    onClick={() => { chooseWages(choice.cents); }}
                  >
                    {choice.label} <span className="tool-quick__note">{choice.note}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {section === CREDITS && (
            <>
              <table className="usa-table usa-table--borderless tool-sheet">
                <caption className="usa-sr-only">Refundable credits on the return</caption>
                <thead><tr><th scope="col">Credit</th><th scope="col" className="tool-sheet__number">Amount</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Earned Income Tax Credit</th><td className="tool-sheet__number">{money(tax.eitcCents)}</td></tr>
                  <tr><th scope="row">Child Tax Credit used against the tax</th><td className="tool-sheet__number">{money(tax.childCreditUsedCents)}</td></tr>
                  <tr><th scope="row">Child Tax Credit paid as a refund</th><td className="tool-sheet__number">{money(tax.refundableChildCreditCents)}</td></tr>
                </tbody>
              </table>
              <figure className="tool-chart" aria-labelledby="curve-caption">
                <figcaption id="curve-caption" className="tool-caption">Earned Income Tax Credit with two children, by yearly pay</figcaption>
                <CreditCurve wagesCents={wagesCents} creditCents={tax.eitcCents} />
                <p className="tool-note">The line marks {money(wagesCents)} in wages: Earned Income Tax Credit: {money(tax.eitcCents)}.</p>
              </figure>
            </>
          )}

          {section === SUMMARY && (
            <table className="usa-table usa-table--borderless tool-sheet">
              <caption className="usa-sr-only">Lines of the federal return</caption>
              <thead>
                <tr><th scope="col">Line</th><th scope="col" className="tool-sheet__number">Amount</th></tr>
              </thead>
              <tbody>
                {tax.lines.map((line) => (
                  <tr key={line.label}>
                    <th scope="row">
                      {line.label}
                      <span className="tool-sheet__source">{line.citation ? plainCitation(line.citation) : 'Worked out from the lines above'}</span>
                    </th>
                    <td className="tool-sheet__number">{line.cents < 0 ? `${money(-line.cents)} due` : money(line.cents)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {section === BENEFITS && (
            <>
              {tax.refundCents > 0 && (
                <div className="tool-protect">
                  <p className="tool-protect__text">
                    The {money(tax.refundCents)} refund arrives in {months[0]}. It is not counted through {months.at(-1)}.
                  </p>
                  <ol className="tool-months" aria-label="Months the refund is not counted">
                    {months.map((month) => <li key={month}>{month}</li>)}
                  </ol>
                  <p className="tool-source">Source: {plainCitation(CITATIONS.refundNotCounted)}.</p>
                </div>
              )}
              <fieldset className="usa-fieldset tool-consent">
                <legend className="tool-consent__question">May we use your pay and household from this return to check for SNAP?</legend>
                <p className="tool-note">Saying no never changes or delays the family’s tax help.</p>
                <div className="tool-consent__buttons">
                  <button type="button" className={`usa-button ${consent === 'yes' ? '' : 'usa-button--outline'}`} aria-pressed={consent === 'yes'} onClick={() => { setConsent('yes'); }}>
                    Yes, check for SNAP
                  </button>
                  <button type="button" className={`usa-button ${consent === 'no' ? '' : 'usa-button--outline'}`} aria-pressed={consent === 'no'} onClick={() => { setConsent('no'); }}>
                    No, thanks
                  </button>
                </div>
              </fieldset>
              <div aria-live="polite">
                {consent === 'no' && <p className="tool-result">No screen is run. The return is filed the same way, on the same day.</p>}
                {consent === 'yes' && (
                  <div className="tool-result">
                    {snap.eligible ? (
                      <>
                        <p className="tool-total__label">Estimated SNAP a month, on {money(snap.monthlyPayCents)} of monthly pay</p>
                        <p className="tool-total__figure">{money(snap.benefitCents)}</p>
                        <div className="tool-meter" aria-hidden="true">
                          <div className="tool-meter__fill" style={{ width: percentOf(snap.benefitCents, snap.maximumBenefitCents) }} />
                        </div>
                        <p className="tool-note">
                          Out of the {money(snap.maximumBenefitCents)} maximum for 3 people. With the family’s yes, the site
                          refers them to the benefits agency, which decides.
                        </p>
                      </>
                    ) : (
                      <p className="margin-y-0">
                        {money(snap.monthlyPayCents)} a month is over the {money(snap.grossLimitCents ?? 0)} gross income
                        limit for 3 people, so the screen does not refer the family for SNAP.
                      </p>
                    )}
                  </div>
                )}
              </div>
              <p className="tool-source">
                Sources: {[...new Set([plainCitation(CITATIONS.consentToShare), plainCitation(snap.maximumCitation), plainCitation(snap.grossLimitCitation)])].join('; ')}.
              </p>
            </>
          )}

          <div className="tool-app__pager">
            {section > BASIC && (
              <button type="button" className="usa-button usa-button--unstyled" onClick={() => { goTo(section - 1); }}>
                Back to {SECTIONS[section - 1]}
              </button>
            )}
            {section < BENEFITS && (
              <button type="button" className="usa-button" onClick={() => { goTo(section + 1); }}>
                Continue to {SECTIONS[section + 1]}
              </button>
            )}
          </div>
        </div>
      </div>
    </ToolFrame>
  );
}

function ScreeningAbout() {
  return (
    <div className="tool-about__grid">
      <div>
        <h3 className="font-heading-sm">Who it is for</h3>
        <p>Free tax help programs and the benefits agencies that work with them.</p>
        <h3 className="font-heading-sm">What it does</h3>
        <p>
          It follows a return the way a volunteer works it at a free tax site: the intake sheet, the W-2, the credits
          and the summary, with the refund always in view. After the return, it asks the family before it uses
          anything from the return for a SNAP screen, as federal rules on sharing return information require.
        </p>
      </div>
      <div>
        <h3 className="font-heading-sm">What runs</h3>
        <p>
          Our code works a tax year {SAMPLE_FAMILY.taxYear} federal return from the IRS figures for a head of
          household with two children. The SNAP screen runs the review code from our quality control platform on
          the federal figures for the 48 States and DC in force in {SAMPLE_FAMILY.filedMonthName}. Each line names
          the rule behind it.
        </p>
        <h3 className="font-heading-sm">What it does not do</h3>
        <p>
          The family is fictional. It is not a tax return or a benefits decision, and it does not file anything.
          Wages are the only figure you can change. We help programs plan screening like this: the consent, the
          hand-off and the rules behind every figure. <Link className="usa-link" to="/contact">Ask us about it</Link>.
        </p>
      </div>
    </div>
  );
}
