The provided source code implements three primary functional engines: a legacy gateway, a Z3 solver adapter, and a policy simulator.

### 1. NeuroSymbolicGateway (`neuroSymbolicGateway.service.ts`)
*   **Purpose:** A legacy bridge between neural OCR (Gemini) and eligibility rules that does not actually utilize the Z3 solver despite its name.
*   **Workflow:**
    1.  **Neural Extraction:** `extractFactsWithNeural` calls `geminiService` [L244] or falls back to FPL-based calculations if the API key is missing [L232-L242].
    2.  **Rules Engine:** Executes `rulesEngine.evaluate` [L165].
    3.  **Synthetic Trace:** Explicitly avoids Z3, labeling the result as `rules_engine` in `trace.decision` [L140, L187] and logging `LEGACY_ENGINE_FALLBACK_ACTIVATED` [L146].
*   **Capability:** Provides document classification (types defined [L28-L45]) with fallback logic based on filenames [L352-L398].

### 2. Z3 Solver Adapter (`z3SolverAdapter.ts`)
*   **Purpose:** Connects a `PolicyVerificationPort` to `z3SolverService` [L471-L474].
*   **Functionality:** 
    *   **Assertion Mapping:** Converts `CaseAssertionInput` to `PrebuiltAssertion` format [L502-L546].
    *   **Delegation:** Calls `z3SolverService.verifyCaseEligibility` [L561].
    *   **Guardrail Behavior:** The `runBenefitGuardrail` method is a pass-through stub that returns `eligible: true` [L603-L611].
*   **WASM Worker Pool (`z3WorkerPool.service.ts`):** 
    *   Manages isolated WASM memory spaces for concurrent Z3 execution [L622-L630]. 
    *   **Safeguards:** Implements memory pressure detection (if RSS > 70%, reduces worker count) [L702-L723] and exponential backoff for crashed slots [L796-L808].

### 3. Policy Impact Simulator (`policyImpactSimulator.service.ts`)
*   **Purpose:** Simulates the fiscal impact of proposed parameter changes against a caseload.
*   **Workflow:**
    1.  **Caseload Loading:** Loads synthetic cases from the database [L1055-L1058] or generates them procedurally [L1262-L1304].
    2.  **Impact Analysis:** Iterates through the caseload, comparing results between current and proposed `FiscalYearConfig` configurations [L1083-L1135].
    3.  **Result Calculation:** Aggregates newly eligible/ineligible counts and calculates total budget impact [L1137-L1146].
*   **Constraints/Safeguards:** 
    *   Requires `policy_authoring` module to be enabled [L1034-L1038].
    *   Limits simulation to specific programs: `['snap', 'medicaid', 'ssi', 'tanf']` [L1039-L1044].
    *   Mandatory research disclosure returned with results [L1165, L1007].
    *   All simulation runs are sent to the cryptographic audit log [L1171].

**Note:** No content was truncated. The analysis focuses exclusively on the logic contained within the provided file snippets.