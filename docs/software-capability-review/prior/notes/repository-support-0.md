Based on the provided source index, the functional capability families, their associated documentation/evidence/UI/tests, and associated metadata are mapped below.

### Functional Capability Families & File Paths

**1. Research & Synthesis**
*   **Path:** `research/RESEARCH-MATERIALS-CATALOG.html` [UI/Documentation]
*   **Path:** `research/RESEARCH-MATERIALS-MANIFEST.csv` [Asset/Data]
*   **Path:** `research/REVIEW-LEDGER.md` [Documentation/Governance]
*   **Path:** `research/agent-reports/INDEX.md` [Documentation]
*   **Path:** `research/corpus-inventory/2026-09-26/README.md` [Documentation/Integrity]

**2. Product Strategy, Mapping & Architecture**
*   **Path:** `research/agent-reports/architecture-review-product-map-20260831.md` [Documentation/Architecture]
*   **Path:** `research/agent-reports/flagship-portal-api-product-map-20260831.md` [Documentation]
*   **Path:** `research/agent-reports/mobile-product-map-20260831.md` [Documentation]
*   **Path:** `research/agent-reports/policy-product-map-20260831.md` [Documentation]
*   **Path:** `research/agent-reports/qc-product-map-20260831.md` [Documentation]
*   **Path:** `research/agent-reports/tax-vita-product-map-20260831.md` [Documentation]
*   **Path:** `research/product-portfolio/JAWN-PRODUCT-PORTFOLIO-AND-READINESS-MAP.md` [Documentation]
*   **Path:** `research/product-portfolio/JAWN-XYZ-PRODUCT-AND-TREE-PROPOSAL.md` [Documentation]

**3. Deterministic Eligibility & Rules-as-Code (RaC)**
*   **Path:** `research/decision-audit-trace-2026-10-25/sources/deterministic-canopy-rulesets.md` [Documentation]
*   **Path:** `research/decision-audit-trace-2026-10-25/sources/deterministic-openfisca-legislation-evolutions.md` [Documentation]
*   **Path:** `research/jawn-z3-validation-notes.md` [Documentation]
*   **Path:** `research/snap-qc-probability-models.md` [Documentation]
*   **Path:** `research/sources/formal-law/catala-official-webfetch.md` [Documentation]
*   **Path:** `research/sources/formal-law/openfisca-official-webfetch.md` [Documentation]
*   **Path:** `research/sources/z3-proof/findings.md` [Documentation/Tests/Proofs]

**4. Operational Governance, Compliance & Audit**
*   **Path:** `research/agent-reports/admin-burden-current-state-20260831-r2.md` [Documentation]
*   **Path:** `research/agent-reports/neuro-symbolic-case-traceability-validation-20260901.md` [Documentation]
*   **Path:** `research/agent-reports/raw/database-migration-reconciliation-20260901/managed-clean-replay-schema.sql` [Source/Schema]
*   **Path:** `research/decision-audit-trace-2026-10-25/sources/ai-03-nara-federal-records-ai-guidance.md` [Documentation/Governance]
*   **Path:** `research/decision-audit-trace-2026-10-25/sources/case-file-08-texas-tiers-audit.md` [Documentation/Evidence]
*   **Path:** `governance/jawn-product-layout-proposal.md` [Documentation/Governance]

**5. Database Operations & Recovery**
*   **Path:** `operations/database-cluster-inventory-running.md` [Documentation]
*   **Path:** `operations/database-content-recheck-2026-09-28.md` [Documentation]
*   **Path:** `operations/database-reconciliation-evidence-2026-09-27.md` [Documentation/Audit]
*   **Path:** `outputs/database-connection-recovery/rebuild-readiness.md` [Documentation/Tests]
*   **Path:** `outputs/database-connection-recovery/reset-status.md` [Documentation/Test]

### Constraints and Unknowns
*   **Data Integrity:** Many files are noted as "unverified" or "collision runs" [L124, L175, L210], meaning they should not be treated as final authority.
*   **Migration State:** Database replays (e.g., `managed-clean-replay-schema.sql`) contain legacy schemas [L461] and "in-progress" status markers [L456].
*   **Documentation vs. Behavior:** Several reports highlight that "documentation/claims" may not match observed behavior (e.g., `admin-burden-current-state` [L85], `bounded-release-evidence-review` [L119]).
*   **Incomplete Evidence:** Certain files rely on external links that are currently inaccessible (e.g., HTTP 429 [L842], 404 [L2693]).
*   **Test Status:** Mocking placeholders or test-created shell stand-ins are present [L1161]; existence of a file in the repository does not confirm production readiness.