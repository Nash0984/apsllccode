The repository contains the following functional capability families, identified by their representation in the provided index:

### 1. IEE Connectors (External Data Integrations)
This family manages external state and federal system integrations, utilizing circuit breakers and adapters to handle connectivity.
*   **Docassemble Integration:** `artifacts/jawn-iee/source/integrations/docassemble/docassembleClient.ts` [source], `artifacts/jawn-iee/source/integrations/docassemble/phiGuard.ts` [source]
*   **EBT Processor:** `artifacts/jawn-iee/source/integrations/ebt/ebtProcessor/` (Registry, adapters for Conduent, FIS, NTTData, Propel) [source/tests]
*   **Employment/Wage Verification:** `artifacts/jawn-iee/source/integrations/employer/` (Verification service, integration service, data source registry, life event monitor) [source]
*   **Federal/CMS/FHIR:** `artifacts/jawn-iee/source/integrations/federal/` (Marketplace transfers, CMS Blue Button, FDSH adapters, FHIR services, VA Lighthouse) [source/tests]
*   **State Legacy Systems:** `artifacts/jawn-iee/source/integrations/state/stateLegacySystem/` (Multi-state adapters including AZ, CA, CO, FL, GA, IL, ME, MD, MN, MO, NJ, NM, NY, NC, OH, PA, TX, VA, WA) [source]
*   **SWICA (State Wage Information):** `artifacts/jawn-iee/source/integrations/state/swica/` (Adapters and stubs for multiple states, circuit-breaker logic) [source]
*   **Google Maps:** `artifacts/jawn-iee/source/integrations/google-maps/mapsProvider.service.ts` [source]

### 2. Jurisdiction Models
This family defines the rule-sets, overrides, and program configurations specific to states, territories, and municipalities.
*   **Registry & Config:** `artifacts/jawn-iee/source/jurisdictions/registry/` (Repositories, configuration services) [source]
*   **State Overrides:** `artifacts/jawn-iee/source/jurisdictions/states/` (Files for all 50 states, e.g., `AK.ts`, `NY.ts`, `TX.ts`) [source]
*   **Municipal/Territory Configs:** `artifacts/jawn-iee/source/jurisdictions/municipal/` (e.g., `NYC.ts`, `PHL.ts`) and `artifacts/jawn-iee/source/jurisdictions/territories/` (e.g., `PR.ts`) [source]

### 3. Shared Libraries & Repository Tooling
Common utilities, policy constants, schemas, and framework tooling for the platform.
*   **Auth/Permissions:** `artifacts/jawn-iee/source/shared/auth/`, `artifacts/jawn-iee/source/shared/permissions.ts` [source/tests]
*   **Policy Constants:** `artifacts/jawn-iee/source/shared/` (ABAWD, ACA, CCDF, EITC, Section 8, SNAP error rates, TANF, WIC constants) [source]
*   **Citations/Regulatory:** `artifacts/jawn-iee/source/shared/citations/` (CFR/Statutory constants, resolvers) [source]
*   **Schemas/Enums:** `artifacts/jawn-iee/source/shared/schema/` (Engine codes, user roles, Jawn schema definitions) [source]
*   **Engine/Hybrid/Z3:** `artifacts/jawn-iee/source/engine/` (Rules engine, z3 solver, policy data) [source/tests]
*   **Domain Contracts:** `lib/domain-contracts/` (Case data contracts, product boundaries, QC capabilities) [source/tests]

### Constraints and Unknowns
*   **Fail-Closed Contract:** Many integrations are configured to fail closed (e.g., `artifacts/jawn-iee/source/integrations/ebt/ebtProcessor/adapter.interface.ts` [L108], `artifacts/jawn-iee/source/integrations/federal/fdshAdapter.service.ts` [L204]).
*   **Mock vs. Implemented:** The index includes test-only mocks (labeled as `MOCK` or `synthetic`) that are explicitly stated as not for production (e.g., `artifacts/jawn-iee/source/integrations/ebt/ebtProcessor/adapter.interface.ts` [L52], `artifacts/jawn-iee/source/integrations/employer/employmentVerification.service.ts` [L107]).
*   **Incomplete Content:** File content for various XSDs and JSON configuration files (indicated as `? bytes` or `[config]`) is not fully present, limiting inspection of those specific data values.
*   **Legacy Inventory:** Several files acknowledge legacy persistence bindings and database access patterns that are explicitly marked for cleanup or migration (e.g., `artifacts/jawn-iee/migrations/legacy-local-access-inventory.md` [L1], `artifacts/jawn-iee/outputs/legacy-persistence-binding-inventory.md` [L1]).