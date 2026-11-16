The functional capability families within the provided source index are categorized below by their repository-relative paths and declarations.

### 1. Formal Rule & Axiom Management
This family handles the translation of human-readable policy into Z3-compatible formal logic, including state-specific overrides and parameter resolution.

*   **Jurisdiction Rules (Source/Tests):**
    *   `artifacts/jawn-iee/source/engine/z3/jurisdictionRules/*.rules.ts` (All files; e.g., `al.rules.ts`, `ny.rules.ts`): Defines `StateAxiomSeed` structures [L51, L55, L58, L61, L69, L142].
    *   `artifacts/jawn-iee/source/engine/z3/jurisdictionRules/INDEX.md`: Documentation for rule-authoring standards [L45-L49].
*   **Domain-Specific Rule Definitions:**
    *   `artifacts/jawn-iee/source/engine/z3/lifelineRules.ts`: `PolicyRuleDefinition` for Lifeline program logic [L184-L190].
    *   `artifacts/jawn-iee/source/engine/z3/nslpRules.ts`: Reimbursement rates and FPL thresholds [L206-L209].
    *   `artifacts/jawn-iee/source/engine/z3/section8Rules.ts`: Income tiers and contribution calculations [L258-L260].
    *   `artifacts/jawn-iee/source/engine/z3/summerEbtRules.ts`: SEBT specific rules [L262-L268].
    *   `artifacts/jawn-iee/source/engine/z3/wicRules.ts`: WIC income rules, adjunct programs, and benefit structure [L314-L333].
*   **Rule Extraction & Translation:**
    *   `artifacts/jawn-iee/source/engine/z3/ruleExtraction.service.ts`: Strategy-based logic extraction (vanilla, directed symbolic) [L243-L256].
    *   `artifacts/jawn-iee/source/engine/z3/generateSmtLib.ts`: Type inference and SMT-LIB generation [L20-L25].

### 2. Policy Engine & Solver Integration
This family manages the execution, orchestration, and lifecycle of Z3 solver instances.

*   **Orchestration & Solver Logic:**
    *   `artifacts/jawn-iee/source/engine/z3/z3Solver.service.ts`: Orchestrates solver runs, handles `CanonicalZ3FormalRule`, and manages circuit breaker state [L377-L404].
    *   `artifacts/jawn-iee/source/engine/z3/z3WorkerPool.service.ts`: Manages Z3 solver process isolation and worker slots [L422-L427].
    *   `artifacts/jawn-iee/source/engine/z3/z3SolverAdapter.ts`: Adapts verification ports and assertions to solver inputs [L410-L420].
*   **Execution Safety & Monitoring:**
    *   `artifacts/jawn-iee/source/engine/z3/embeddings.service.ts`: Circuit breaker logic for embedding models and solver state management [L1-L15].
    *   `artifacts/jawn-iee/source/engine/z3/z3SkipCounter.ts`: Telemetry and persistence of skipped rules [L354-L365].

### 3. Verification & Guardrails
This family ensures data integrity between the case-specific inputs and the formal rules.

*   **Parameter Binding & Validation:**
    *   `artifacts/jawn-iee/source/engine/z3/incomeFplPolicyBinding.ts`: Resolves policy parameters for income-based rules [L33-L40].
    *   `artifacts/jawn-iee/source/engine/z3/medicaidIncomeZ3ParameterBinding.ts`: Medicaid-specific parameter resolvers [L198-L204].
    *   `artifacts/jawn-iee/source/engine/z3/taxPolicyParameterBindings.ts`: Validation for tax-related assertions [L275-L279].
    *   `artifacts/jawn-iee/source/engine/z3/unresolvedFplPolicyGuard.ts`: Guards against direct Z3 evaluation of hardcoded literals [L294-L301].
*   **Semantic Search & Manual Querying:**
    *   `artifacts/jawn-iee/source/engine/z3/policyManualQuery.service.ts`: Policy database querying, keyword/semantic merging, and citation hierarchy [L218-L241].
    *   `artifacts/jawn-iee/source/engine/z3/policyAssistant.service.ts`: Verification proofs and assistant response handling [L211-L216].

---

### Constraints and Unknowns
*   **Fail-Closed Requirements:** Multiple modules (e.g., `ct.rules.ts` [L76], `ia.rules.ts` [L91], `nv.rules.ts` [L132]) explicitly state that runtime standards are DB-backed per ADR-010 and must fail-closed if authority is missing.
*   **Testing Limitations:** The index includes test files containing mocks (e.g., `z3Solver.agencyScope.test.ts` [L367], `taxPolicyParameterBindings.test.ts` [L270]). There are explicit warnings regarding state pollution from prior tests using pool slot mocks (`z3WorkerPool.service.ts` / `z3Solver.service.ts` [L405-L406]).
*   **Parsing Logic:** The `z3ParserBranches.ts` module [L335-L352] contains regex-based parsing patterns for Z3 assertions; the robustness of these against complex or nested logic is unknown.
*   **Content Truncation:** This summary acknowledges that content was truncated during serialization in the provided input.