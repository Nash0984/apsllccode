# `Nash0984/jawnarch` — initial source-traced component map

**Review basis:** Current `main`, reconciled through [the current-source register](current-jawnarch-source.json).  
**Review status:** Ten complete entry-point/workspace files were reused only after all current file hashes matched. Code was not run. Use [branch-following source links](current-jawnarch-sources.md), not a historical commit as the review constraint. This is a first component pass, not an assessment of every file in the repository.

## Repository shape and documented boundary

`pnpm-workspace.yaml` declares nine artifact directories plus shared libraries and scripts (J04); the root package defines build, typecheck, policy, API, QC-parity, and product-boundary checks (J03). These are declared checks, not evidence that they ran or passed.

The repository-specific `replit.md` says the suite is pre-market, that JAWN will not be deployed on Replit, and that `jawn_iee` and `jawn_portal` form one product with one API/database boundary (J02). Treat those as the repository's written design and release boundaries, not proof of deployment, legal approval, or live operation.

## Integrated IEE service and Portal

- **`jawn_iee` server:** The Express composition root puts identity, session handling, security headers, rate limiting, tenant context, health routes, webhook boundaries, grouped APIs, and local QC readiness into one service (J05). The route registrar groups public, administrative, eligibility, casework, tax, compliance, and analytics endpoints; authenticated routes receive identity, product-binding, idle-timeout, tenant-isolation, and error-handling middleware, with PII response masking on sensitive route families (J06). These files show intended wiring, not successful runtime or authorization tests.
- **`jawn_portal` browser:** Its entry point composes identity, tenant, impersonation, routing, and query state, while enabling an accessibility audit only in development and registering a service worker only in production (J07). Its main route tree separates public pages from role-specific applicant, staff, QC, partner, VITA, and administrator workflows and wraps them with language, theme, low-bandwidth, tour, and error-boundary providers (J08).
- **Relationship:** The checked-in guidance describes Portal as the browser side of the IEE product, not an independently authoritative application or database (J02). More detailed feature-by-feature data flows remain to be traced.

## Separate VITA and QC applications

- **`jawn_vita_efile_diy`:** The server has its own Express composition root, with identity and tenant context plus intake, return preparation, consent, e-file, compliance, rules, post-filing, taxpayer-document, and IEE-referral routes. Its declared protected-route table adds an authentication guard at each mount (J09). This does not show successful external tax transmission or IRS acceptance.
- **`jawn_quality_control` / `jawn_qc`:** Its own process exposes verification, corrective-action, reporting, administration and cross-check routes; proxies browser sign-in to JAWN; and serves a separate console bundle (J10). Startup refuses to bind until its bundle, audit-integrity configuration, database identity, and schema checks pass; shutdown explicitly closes two database pools. This remains distinct from the product-local QC paths wired into `jawn_iee` (J05), and the implementation has not been run here.

## Scope and limits

These ten files establish product boundaries and initial control-flow entry points only. They do not establish behavior across every route, complete policy coverage, production operation, legal compliance, or end-to-end feature readiness. The remaining source files, other artifacts, tests, historical material, and rule-body inventory still need their own content-grounded review. The separate Replit project titled `jawnarch` remains inaccessible and has not been content-matched to this GitHub revision. Account-wide Replit completeness is not claimed.
