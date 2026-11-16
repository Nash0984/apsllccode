Based on the provided source code, here is the inspection of the requested functionalities:

### 1. Administrative Burden Reduction
The service `AdminBurdenReductionService` manages administrative burden metrics and initiatives to reduce them.
*   **Workflow/Algorithm**: The service computes a `burdenLevel` based on a weighted score of various components [L431-L443]. It calculates reduction percentages for initiatives by comparing historical assessment data (pre-implementation) to post-implementation data [L866-L911].
*   **Implemented Capabilities**:
    *   `createAssessment`: Creates a record of burden, optionally fetching a `DOC_INSUFFICIENCY` rate for the case [L565-L626].
    *   `getSummary`: Aggregates total assessments, average scores, burden levels, program counts, and document simplification rates [L473-L562].
    *   `updateDocumentSimplification`: Updates the verification method or simplification status for specific requirements [L720-L741].
*   **External Dependencies**: Relies on a PostgreSQL database with schemas including `admin_burden_assessments`, `admin_burden_components`, `admin_burden_doc_requirements`, and `admin_burden_initiatives` [L416, L450, L509, L500].
*   **Safeguards**: Calculations are rounded [L891, L1002], scores are normalized against `weightFactor` [L597-L603], and SQL queries parameterize `tenantId` to prevent injection [L416, L451, L606, L726].

### 2. Navigator Recognition
Gamification functionality for "community navigators" is managed by `BadgeEvaluationService` and `BadgeAwardSweepService`.
*   **Workflow/Algorithm**: 
    *   `BadgeEvaluationService.evaluateAndAward`: Pulls KPI data, checks against threshold rules, and inserts new awards into `communityNavigatorBadgeAwards` [L1675-L1845].
    *   `BadgeAwardSweepService.runBadgeAwardSweep`: Nightly safety-net sweep that fetches all navigators with KPI data and triggers `evaluateAndAward` for each to ensure consistency [L1540-L1640].
*   **Implemented Capabilities**:
    *   Automatic award triggers based on KPI metrics (e.g., `first_case_approved`, `snap_25_monthly`) [L1743-L1767].
    *   `manualAward`: Allows supervisors to award non-auto-evaluatable badges after validation (requires `isManualOnly` flag) [L1855-L1935].
    *   Notification triggering for earned badges [L1817-L1828].
*   **Safeguards**: 
    *   Idempotency: `onConflictDoNothing` prevents duplicate awards [L1782, L1900].
    *   Sequential processing in sweep: `evaluateAndAward` is called sequentially to avoid database contention [L1591-L1592].
    *   Validation: `manualAward` rejects attempts to manually award auto-evaluated badges [L1883-L1889].

### 3. Benefit Cliff Counseling
The `CliffCounselingSession` component facilitates financial impact analysis for cases.
*   **Workflow/Algorithm**: 
    *   Inputs such as income, household size, and expenses are gathered [L2848-L2995].
    *   `useQuery` fetches simulation data from `/api/benefits-planning/cliff-simulation` [L2997-L3008].
    *   The `buildIncomeLadder` function calculates net resources and changes at various income points, identifying potential benefit cliffs where resources drop [L2610-L2665].
*   **Implemented Capabilities**:
    *   `CliffCounselingSession`: A UI for counselors to visualize household budgets across income levels [L2508-L3499].
    *   Conversation guide: A static array `CONVERSATION_GUIDE` provides structured prompts to assist counselors in explaining the cliff [L2425-L2475].
    *   Data visualization: `AreaChart` renders the "cliff" visually [L3056-L3146].
*   **External Dependencies**: Requires a `jurisdictionCode` and household financial data [L2579, L2581-L2605].
*   **Safeguards**: 
    *   `static-whitelist`: UI scripts are hardcoded and not DB-managed to prevent injection of instructions into the counseling guide [L2424].
    *   Role-gating: The component is gated for `EligibilityWorker` (enforced via page access logic) [L2286].
    *   Visual boundaries: Chart displays are limited to reasonable income steps (up to $80k) to prevent irrelevant scaling [L2632].