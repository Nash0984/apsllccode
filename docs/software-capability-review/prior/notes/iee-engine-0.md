The repository defines functional capabilities within a neuro-symbolic eligibility engine that integrates formal rules, policy engines, and verification logic. The following families are identified:

### 1. Neuro-Symbolic Eligibility Engine
*   **Core Engine & Orchestration:**
    *   `artifacts/jawn-iee/source/engine/hybrid/eligibilityEngine.service.ts` [source]
    *   `artifacts/jawn-iee/source/engine/hybrid/neuroSymbolicEngine/index.ts` [source]
    *   `artifacts/jawn-iee/source/engine/hybrid/eligibilityEngine/autoEvaluate.service.ts` [source]
    *   `artifacts/jawn-iee/source/engine/hybrid/neuroSymbolicGateway.service.ts` [source]
*   **Policy Impact & Simulation:**
    *   `artifacts/jawn-iee/source/engine/policy/simulation/policyImpactSimulator.service.ts` [source]
*   **Eligibility Determination & Conformance:**
    *   `artifacts/jawn-iee/source/engine/hybrid/eligibilityDetermination.service.ts` [source]
    *   `artifacts/jawn-iee/source/engine/hybrid/multiProgramAdapterConformance.service.ts` [source]
    *   `artifacts/jawn-iee/source/engine/hybrid/unverifiedDeterminations.service.ts` [source]

### 2. Formal Rules & Policy Engine
*   **Policy Rules & Adapters:**
    *   `artifacts/jawn-iee/source/engine/policy/adapters/jurisdictionRulesEngines.dispatch.ts` [source]
    *   `artifacts/jawn-iee/source/engine/policy/adapters/rulesEngineAdapter.service.ts` [source]
    *   `artifacts/jawn-iee/source/engine/policy/rules/snapQualityControlRules.service.ts` [source]
    *   `artifacts/jawn-iee/source/engine/policy/rulesEngines/ccdfRulesEngine.service.ts` [source]
    *   (Jurisdiction-specific rules reside in: `artifacts/jawn-iee/source/engine/policy/adapters/jurisdictions/`)
*   **Ontology & Formal Definitions:**
    *   `artifacts/jawn-iee/source/engine/policy/ontologies/legalOntology.service.ts` [source]
    *   `artifacts/jawn-iee/source/engine/policy/ontologies/ontology/baseRules.ts` [source]
    *   `artifacts/jawn-iee/source/engine/policy/rules/formalRules.service.ts` [source]

### 3. Verification & Compliance
*   **Z3 Verification & Consistency:**
    *   `artifacts/jawn-iee/source/engine/hybrid/glassBoxEnforcer.service.ts` [source]
    *   `artifacts/jawn-iee/source/engine/hybrid/neuroSymbolicEngine/ievsConsistency.ts` [source]
    *   `artifacts/jawn-iee/source/engine/z3/PolicyVerificationPort.ts` [source]
    *   `artifacts/jawn-iee/source/engine/z3/benefitCalculation/jawnBenefitCalculationEngine.service.ts` [source]
*   **Neural-Symbolic Consistency:**
    *   `artifacts/jawn-iee/source/engine/hybrid/hybridGateway/groundedResponse.ts` [source]
    *   `artifacts/jawn-iee/source/engine/neural/documentVision/processing.ts` [source]
*   **Audit & Transparency:**
    *   `artifacts/jawn-iee/source/engine/hybrid/violationTrace.service.ts` [source]
    *   `artifacts/jawn-iee/source/engine/hybrid/hybridGateway/auditTrail.ts` [source]

### Constraints and Unknowns
*   **Fail-Closed Behavior:** Many services (e.g., `policyParams.service.ts` [L2715], `eligibilityEngine.service.ts` [L84]) explicitly implement "fail-closed" logic, where missing or unreachable DB configuration prevents execution.
*   **Synthetic Placeholders:** Several modules return "placeholder" results when API keys are missing or services are unreachable (e.g., `neural/documentVision/extraction.ts` [L700], `aive.service.ts` [L3059]). These are strictly labeled as placeholders and must not be treated as verified income evidence.
*   **Data Scrapers:** External dependencies (Congress/GovInfo/Scrapers) are volatile; the system is designed to fall back to hardcoded defaults or throw errors if DB sources are inaccessible (`stateLegislatureRegistry.ts` [L1606-1607]).
*   **Z3 Latency:** Z3 verification logic is separated into ports; some layers (e.g., `neuroSymbolicGateway.service.ts` [L572]) contain synthetic traces that do not invoke the actual Z3 solver.