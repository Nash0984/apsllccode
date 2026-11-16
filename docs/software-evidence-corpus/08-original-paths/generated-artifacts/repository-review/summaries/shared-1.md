The following functional capability families are represented in the repository. The provided content is truncated; labels are based on file paths and internal documentation/test declarations.

### 1. IEE Connectors & Integration
These components manage interface boundaries, database lifecycle, and inter-product communication.
*   **Database Lifecycle Management:** `scripts/source/disposable-postgres-cluster.ts` [L664-L673], `scripts/ci/run-iee-db-lifecycle.ts` [L348-L360], `scripts/source/disposable-postgres-cleanup.ts` [L658-L663].
*   **Product Boundary/Manifest Auditing:** `scripts/source/check-product-boundary-manifests.ts` [L646-L654], `scripts/ci/validate-product-capability-manifests.mjs` [L394-L406], `scripts/source/product-boundary-manifest-inventory.ts` [L703-L709].
*   **Testing/Fixtures:** `scripts/ci/run-portal-welcome-tour-browser.ts` [L361-L364], `tests/integration/capOverdueSweep.test.ts` [L745-L780], `scripts/source/rehearse-jawn-iee-tenant-rls.ts` [L721-L729].

### 2. Jurisdiction Models & Policy Engines
These represent the logic for evaluating program requirements, citations, and state/federal rules.
*   **SNAP/QC Modeling:** `lib/snap-qc-model/source/model.ts` [L1-L25], `lib/snap-qc-model/source/types.ts` [L29-L42].
*   **Rule/Citation Crosswalk:** `scripts/ci/rule-source-crosswalk/codeShapes.ts` [L226-L243], `scripts/ci/rule-source-crosswalk/model.ts` [L260-L271], `scripts/ci/rule-source-crosswalk/parameters.ts` [L272-L284], `scripts/ci/rule-source-crosswalk/readers.ts` [L285-L310].
*   **Z3 Solver Integration:** `scripts/ci/z3-reach-matrix/classify.ts` [L454-L486], `scripts/ci/z3-reach-matrix/evidence.ts` [L497-L533], `tests/integration/taxCreditZ3Chain.test.ts` [L781-L788].

### 3. Shared Libraries & Repository Tooling
These utilities support CI/CD, validation, and maintenance across the workspace.
*   **CI/Boundary Validation:** `scripts/ci/check-startup-boundaries.ts` [L376-L393], `scripts/ci/check-product-seed-boundaries.ts` [L85-L102], `scripts/ci/check-screen-wording.ts` [L123-L159], `scripts/ci/repository-inventory.ts` [L210-L221].
*   **Workbook/Data Extraction:** `scripts/workbook/extract_workbook.py` [L736-L743].
*   **GitBook/Documentation Auditing:** `scripts/source/check-gitbook-publication.mjs` [L624-L632].
*   **Migration History:** `scripts/migrationHistory.ts` [L591-L595].

### Evidence Labels
*   **Source:** Found in `lib/` and `scripts/source/` files.
*   **Tests:** Found in `scripts/ci/` and `tests/` directories (e.g., `scripts/ci/qcCapabilityAst.test.ts` [L185-L189]).
*   **Config:** Found in `.json` files (e.g., `lib/snap-qc-model/source/snapQcSourceTrees.json` [L26]).
*   **UI Declarations:** Found in wording check scripts (e.g., `scripts/ci/check-screen-wording.ts` [L124]).

### Constraints and Unknowns
*   **Truncation:** The provided content is a partial index; several files contain `?` line counts or are truncated (indicated by `LIMIT` markers), meaning complete logic coverage is unknown.
*   **Implementation Status:** Many files labeled as `test` (e.g., `scripts/source/rehearse-jawn-iee-tenant-rls.test.ts`) contain mock infrastructure (`vi.fn()`, `psql = vi.fn()`) [L719]; these confirm test-case capability but do not confirm production behavior implementation.
*   **Dependency/Platform:** The repository relies on `tsx` and specific `Node` runner flags (e.g., `--experimental-test-module-mocks`) [L433] to execute CI scripts; the availability of these environments is assumed but not guaranteed.
*   **Z3 Availability:** Logic for reachability matrices assumes external solver components; failures in Z3 reachability analysis indicate missing evidence or wiring rather than functional code bugs [L564-L567].