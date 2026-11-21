/** Distinguishes the implemented hybrid handoff from stronger research claims. */
export function NeurosymbolicGuide() {
  return (
    <section className="ns-guide" aria-labelledby="neurosymbolic-title">
      <p className="site-eyebrow site-eyebrow--dark">Between the systems and the experiments</p>
      <h2 className="font-heading-lg margin-top-1" id="neurosymbolic-title">Where AI fits, and where it does not</h2>
      <div className="ns-guide__grid">
        <div className="ns-guide__rule">
        <h3 className="font-heading-sm margin-top-0">What eligibility assistance would require</h3>
        <p className="measure-5">
          We require a person to review every eligibility determination. For integrated eligibility assistance,
          the language model must use the same versioned deterministic engine and governing rule set as the whole system,
          not a separate prompt-based copy. It may suggest facts or draft an explanation; it must not make the determination.
          We would trace each proposal to the rules consulted, the engine result and the person&apos;s recorded action.
          Model failure must not itself become a denial.
        </p>
        </div>
        <div className="ns-guide__rule ns-guide__rule--limit">
        <h3 className="font-heading-sm margin-top-0">What the experiments on this page are</h3>
        <p className="measure-5">
          The AI experiments below do not meet that full-system requirement: they use small, separate rule sets
          or draft text without an integrated engine connection. We retain them as focused experiments,
          not as eligibility assistance or demonstrations of complete rule coverage.
        </p>
        </div>
      </div>
      <p className="measure-5">
        Neuro-symbolic AI combines learned neural models with explicit symbolic knowledge or reasoning.
        The connection matters: model output must enter a defined rule, constraint or reasoning process,
        not simply appear beside it.
      </p>
      <details className="sys-details">
        <summary>Trace the code, handoffs, research context and technical limits</summary>
        <ul className="usa-list measure-5">
          <li><strong>Implemented neural-to-rule handoff:</strong> in <a className="usa-link" href="#policy-questions">Policy questions</a>,
            Gemini proposes a rule ID from three curated entries. The server validates the returned JSON and allowed ID;
            the browser retrieves that entry's preset explanation. This is a limited, loosely coupled hybrid pattern,
            not a learned logic engine or proof that the suggested rule applies.</li>
          <li><strong>Explicit rules without a neural step:</strong> the income calculation uses whole-dollar arithmetic,
            dated tables, conditionals and cited steps. QC uses explicit workflow gates and human findings.
            These two browser simulations do not call a model. They demonstrate rule-based parts, not integrated neural inference.</li>
          <li><strong>Drafts, not verified calculations:</strong> document analysis suggests fields and notes;
            rule-to-logic generates SMT-LIB2 text and JSON. This site does not run a solver over those drafts,
            feed document estimates into the income calculation, or convert AI conflicts into QC findings.</li>
          <li><strong>Different kinds of validation:</strong> a JSON schema checks structure, an allow-list checks membership,
            calculation tests check expected outputs, and a solver checks encoded constraints. None alone establishes
            that policy was encoded completely, that facts are true, or that a decision is legally correct.</li>
        </ul>
        <h3 className="font-heading-md">Where to inspect it</h3>
        <ul className="usa-list">
          <li><code className="sys-code">functions/api/ai/route.ts</code>: model request, response schema and allowed-node validation.</li>
          <li><code className="sys-code">src/config/ontology.ts</code> and <code className="sys-code">src/components/PolicyManual.tsx</code>: curated rule entries and deterministic lookup.</li>
          <li><code className="sys-code">src/demos/snapCalculation.ts</code> and <code className="sys-code">src/demos/workflows.ts</code>: synthetic calculations and role/stage gates.</li>
          <li><code className="sys-code">functions/api/ai/extract-logic.ts</code>: draft generation only, with no solver invocation.</li>
        </ul>
        <h3 className="font-heading-md">How this relates to the wider field</h3>
        <p className="measure-5">
          Research includes more tightly integrated learning and logical inference than this small routing experiment.
          We use the term to describe a specific architecture, not as a certification of accuracy, explainability or readiness.
          See Garcez and Lamb's <a className="usa-link" href="https://arxiv.org/abs/2012.05876">Neurosymbolic AI: The 3rd Wave</a> and
          {' '}De Smet and De Raedt's <a className="usa-link" href="https://arxiv.org/abs/2507.11127">Defining neurosymbolic AI</a>.
          These references explain the field; they do not evaluate or endorse this software.
        </p>
        <p className="measure-5">
          These are design requirements, not safeguards all implemented by this demo.{' '}
          <a className="usa-link" href="https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf">NIST&apos;s generative-AI profile</a>
          {' '}offers voluntary risk guidance;{' '}
          <a className="usa-link" href="https://www.ecfr.gov/current/title-7/section-273.15">SNAP hearing rules</a>
          {' '}and{' '}
          <a className="usa-link" href="https://www.ecfr.gov/current/title-42/section-431.17">Medicaid record rules</a>
          {' '}illustrate program-specific obligations. Federal, state and local applicability must be established,
          not inferred by the model.
        </p>
        <h3 className="font-heading-md">The wider source repositories are not this demo</h3>
        <p className="measure-5">
          The integrated JAWN source includes real solver construction and a <code>solver.check()</code> call,
          as well as a separate model-facts-to-rules path. Other functions with Z3-style names perform ordinary threshold
          checks instead. We distinguish those by executable calls and return values, not comments or labels.
          This page does not run that integrated application or claim its complete policy coverage.
        </p>
        <p className="measure-5">
          Inspect the referenced{' '}
          <a className="usa-link" href="https://github.com/Nash0984/jawnarch/blob/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/engine/z3/z3Solver.service.ts#L1410-L1605">solver implementation</a>
          {' '}and{' '}
          <a className="usa-link" href="https://github.com/Nash0984/jawnarch/blob/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/engine/hybrid/neuroSymbolicGateway.service.ts#L117-L255">model-facts-to-rules implementation</a>.
          A solver checks the constraints it receives; that does not certify the law, input evidence or every workflow.
        </p>
        <p className="measure-5">
          The source’s document intake checklist checks document type and required fields; it does not execute a solver
          in that step. For an actual intake workflow, an applicant needs a way to correct a suggested value and staff
          need to compare it with the document or send unresolved evidence for review. The experiment on this page
          doesn’t offer that handoff.
        </p>
        <p className="measure-5">
          A separate Living Policy Manual design shows one fictional household at two dates, with sample AI wording
          and solver output. It is not the Policy questions experiment or a live service.
        </p>
      </details>
    </section>
  );
}
