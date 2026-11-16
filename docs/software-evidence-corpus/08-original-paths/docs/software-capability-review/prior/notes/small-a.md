This architecture review extracts capabilities evidenced in the provided source index.

### 1. Assurance & Policy Review (jawn-architecture-review)
*   **Family: Portfolio Assurance Evaluation**
    *   **Evidence:** `server/assurance.ts` [L47, L56], `server/assurance.test.ts` [L35-39].
    *   **Label:** Code signature, Test definition.
*   **Family: Database URL Security & Validation**
    *   **Evidence:** `server/databaseUrl.ts` [L118], `server/databaseUrl.test.ts` [L96-106].
    *   **Label:** Code signature, Test definition.
*   **Family: Route Authorization**
    *   **Evidence:** `server/routeAuthorization.ts` [L188], `server/routeAuthorization.test.ts` [L176-178].
    *   **Label:** Code signature, Test definition.
*   **Family: WebAuthn MFA**
    *   **Evidence:** `server/webauthn.ts` [L206, L208], `server/webauthn.test.ts` [L198-200].
    *   **Label:** Code signature, Test definition.
*   **Constraints/Absences:** The artifact `jawn_architecture_review` is marked as retired [L6-7]. Runtime evidence is explicitly constrained by startup failure scenarios [L68, L124].

### 2. Mobile Benefits (jawn-benefits-mobile)
*   **Family: Mobile Session & Auth Orchestration**
    *   **Evidence:** `app/(applicant)/_layout.tsx` [L649-650], `app/(staff)/_layout.tsx` [L690-691], `__tests__/auth-redirect.test.tsx` [L597-602].
    *   **Label:** UI route, Test definition.
*   **Family: Staff Capability Projection**
    *   **Evidence:** `source/auth/capabilities.ts` [L782-783], `__tests__/capabilities.test.ts` [L610].
    *   **Label:** Code signature, Test definition.
*   **Family: Server-Authoritative Assignment Projection**
    *   **Evidence:** `server/authorization.ts` [L766-767], `__tests__/server-authorization.test.ts` [L629-636].
    *   **Label:** Code signature, Test definition.
*   **Constraints/Absences:** No local database access permitted [L758]. Offline/unavailable states are handled via UI components [L802, L828] and state flags [L853-856].

### 3. Policy Reference (jawn-policy-reference)
*   **Family: Authority Role & Appointment Management**
    *   **Evidence:** `service/main.py` [L1029-1038], `service/test_publication_review_gates.py` [L1125-1129].
    *   **Label:** Code signature, Test definition.
*   **Family: Policy Publication & Review Gates**
    *   **Evidence:** `service/main.py` [L1041-1042], `service/test_publication_review_gates.py` [L1126-1127].
    *   **Label:** Code signature, Test definition.
*   **Family: Database Identity Verification**
    *   **Evidence:** `service/migrations/migrate.py` [L997], `service/main.py` [L1045-1046].
    *   **Label:** Code signature, Documentation only.
*   **Constraints/Absences:** Persistence layer is marked as replaced/unavailable in development [L1446]. The implementation status is listed as "partial" [L982].

***

**Note on truncation:** Input content was truncated in multiple files (e.g., `artifacts/jawn-architecture-review/server/assurance.ts`, `artifacts/jawn-benefits-mobile/source/components/EBTBalanceWidget.tsx`, `artifacts/jawn-policy-reference/vite.config.ts`), potentially omitting further evidence regarding error handling or specific security constraints.