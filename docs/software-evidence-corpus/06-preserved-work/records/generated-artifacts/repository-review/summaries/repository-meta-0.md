The provided repository content defines several functional capability families organized under operational documentation and developer tooling.

### Functional Capability Families
*   **Database & Persistence Management**: Rules for PostgreSQL schema ownership, lifecycle, migration identity, and row-level security (RLS) [L166, L169, L407, L437, L494, L532, L539, L604, L713, L757].
*   **Governance & Compliance**: Authority boundaries for evidence, audit ledgers, policy-rule corpora, and legal-citation redaction [L44, L89, L144, L489, L509, L559, L727, L763, L876].
*   **Product & Lifecycle Architecture**: Boundaries for JAWN product portfolios, artifact registration, staged releases, and standalone product contracts [L39, L59, L99, L332, L615, L698, L808].
*   **Identity & Access Control**: Mechanisms for partner authentication, API-key registration, machine-to-machine credentials, and tenant isolation [L19, L530, L625, L841].
*   **Development & Build Tooling**: Standards for workspace configuration, git-layout, artifact-manifest parsing, and validation-build isolation [L13, L189, L256, L399, L813, L861].
*   **Rules as Code (RAC) & Solver**: Integration of Z3 rules, RAC-projection, and eligibility determinations [L94, L650, L727, L777].
*   **Testing & Observability**: Requirements for browser-based proofs, integration fixtures, security scanning, and test-mock isolation [L49, L74, L352, L465, L475, L743, L788, L891].

### Repository-Relative File Paths & Evidence Labels
*   **Documentation**: `.agents/memory/` (all files therein); `.agents/skills/code-modernization/SKILL.md` [L914]; `.agents/skills/frontend-design/SKILL.md` [L926]; `.agents/skills/jawn-rules-engine/SKILL.md` [L935]; `README.md` [L950]; `replit.md` [L960]; `CONTRIBUTING.md` [L972]; `threat_model.md` [L1059].
*   **Configuration**: `.agents/agent_assets_metadata.toml` [L3]; `package.json` [L985]; `pnpm-workspace.yaml` [L987]; `.circleci/config.yml` [L981].
*   **Tests (Evidence/Declarations)**: `.agents/memory/` (e.g., `axe-jsdom-contrast.md` [L46], `isolated-product-integration-tests.md` [L349]); `package.json` (scripts section [L985]); `.agents/skills/jawn-rules-engine/references/third-party-sources.md` [L942].

### Constraints and Unknowns
*   **Constraints**: "Greenfield" standard requires modern, deliberate choices over legacy preservation [L8, L287]; product databases must be strictly isolated and fail-closed [L64, L184, L342, L750, L793]; automated mocks must preserve transitive runtime exports [L465].
*   **Unknowns**: Truncated content in files `agent_assets_metadata.toml` [L3] and `config.yml` [L981] prevents a full inventory of asset metadata and CI logic. Some business logic is represented by "loading placeholders" (e.g., candidate portfolio baseline [L84]) or "draft/unapproved" material (e.g., static publication sentinel [L823]). The specific implementation status of "future model-training capability" is noted but not fully detailed in the current index [L658].