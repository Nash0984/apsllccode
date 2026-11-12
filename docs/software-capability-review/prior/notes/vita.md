Based on the provided source index for the **Standalone VITA artifact**, here are the distinct functional capability families:

### 1. Tax Preparation and Calculation
*   **Evidence:** Code signature [L850]; Test definitions [L1846, L2238].
*   **Description:** Implements a rules-engine for federal and state tax calculation (EITC, CTC, Education Credits).
*   **Constraints/Absences:** Standalone product; does not include automated data extraction from documents [L83, L552, L1012]. Extraction is marked explicitly unavailable [L549].

### 2. E-Filing Infrastructure (IRS MeF)
*   **Evidence:** Code signature [L365, L390, L957]; Test definitions [L1611, L1727].
*   **Description:** Manages return generation (XML), transmission, status tracking, and acknowledgement parsing.
*   **Constraints/Mock Behavior:** No mock/simulated submissions allowed; requires approved IRS endpoint configuration [L391, L393]. Fails closed when MeF is unavailable [L369, L1633].

### 3. VITA Workflow and Identity Verification
*   **Evidence:** Code signature [L564, L603]; Test definitions [L2257].
*   **Description:** State machine managing tax return lifecycles (intake, prep, review, file) and identity verification (ID/SSN/Selfie).
*   **Constraints/Absences:** ID verification currently uses placeholder implementation for Gemini Vision [L565, L566].

### 4. Compliance, Audit, and Retention
*   **Evidence:** Code signature [L215, L280, L288]; Test definitions [L1597, L1923, L2051].
*   **Description:** Implements concurrency-safe audit chaining, separation of duties (SoD), legal hold, and retention sweep services.
*   **Constraints:** Requires explicit tenant context and fail-closed audit persistence [L233, L2038].

### 5. Document Management
*   **Evidence:** Code signature [L706, L714]; Test definitions [L1877, L1890].
*   **Description:** Secure handling of taxpayer documents with private object path normalization and capability-based uploads.
*   **Constraints:** Object storage uses mocked boundaries in tests [L1887]; database/tenant transactions are real [L1887].

### 6. Identity and RBAC
*   **Evidence:** Code signature [L474, L498]; Test definitions [L2028, L2034].
*   **Description:** Multi-factor authentication (Passkey/WebAuthn) and role-based access control for VITA sites and sponsors.
*   **Constraints:** Strict product-local role enforcement; rejects global admin claims as VITA authority [L2040].

### 7. Post-Filing Operations
*   **Evidence:** Code signature [L263]; Test definitions [L1666, L1675, L1811].
*   **Description:** Tracks post-filing case status, history, and readiness reports.
*   **Constraints:** Includes backup/restore rehearsal tools for operational readiness [L163, L1818].

### 8. Integrations (IEE Benefit Screening)
*   **Evidence:** Code signature [L613]; Test definitions [L1955, L1968].
*   **Description:** Delivers benefit screening referrals to external IEE systems.
*   **Constraints:** Fails explicitly if boundary configuration is missing [L1967].

### 9. Internal Tools and Simulations
*   **Evidence:** Code signature [L147, L163]; Test definitions [L1908, L2135].
*   **Description:** Includes accessibility audits, post-filing backup rehearsals, baseline checksum management, and fake database utilities for integration testing.
*   **Constraints:** Migrations use an explicit runner-ledger [L632, L2092].