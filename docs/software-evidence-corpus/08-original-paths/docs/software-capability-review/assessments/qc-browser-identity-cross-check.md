# QC console: identity, authorization and direction check

Current `main` observation: `a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89`. [The source record](qc-browser-identity-cross-check.json) retains sixteen full-file assessments, exact identities and inspection limits. The unchanged server's earlier complete assessment, `source-evidence.json` record `J10`, was reused after current-branch/hash reconciliation—not reread or counted again. No source application, authentication request, key generation, database query or source test ran.

## What is connected

The [entry point](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/source/main.tsx#L10-L33) supplies React Query and base-path-aware routing. [App](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/source/App.tsx#L38-L93) puts human identity and MFA gates around the console and mounts workspace, analytics, prediction, compliance and administration pages. Those routes establish actual frontend wiring, **not verified behavior of their still-unassessed page/service bodies**.

Despite its old name, [ApiKeyGate](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/source/components/ApiKeyGate.tsx#L80-L192) asks humans for JAWN credentials, a managed challenge and MFA. [The identity provider](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/source/lib/HumanIdentityContext.tsx#L80-L145) initializes CSRF, supports TOTP/passkey continuation and clears local query state on sign-out. [The server proxy](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/server.ts#L136-L191) forwards these narrowly mounted calls to primary IEE, including cookies, CSRF headers and browser protocol.

The [HTTP client](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/source/lib/apiClient.ts#L9-L107) clears legacy stored browser keys, prefixes requests with the artifact base, sends cookie credentials, adds CSRF headers and exposes structured HTTP errors. Its `skipAuth` option has no behavioral effect; the cross-check page does not bypass backend authorization by passing it.

## Actual authority, not role labels

[Protected middleware](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/source/security/apiKey.ts#L315-L493) accepts a stored-scope machine credential or separately resolved human session. Machine authority is reloaded by tenant and key hash on every request; revoked, inactive or expired records are denied, while legacy null expiries remain accepted. [Product and tenant binding helpers](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/source/security/apiKey.ts#L535-L628) use the authenticated principal, not a caller-selected tenant. Model approval is human-only at AAL3.

[Human resolution](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/source/security/humanSession.ts#L99-L187) calls IEE's **QC-specific session projection** for each protected request. Active local reviewers need AAL2; local supervisors need AAL3 and receive additional capabilities. A generic platform-admin role is not an accepted projection. Mutating browser requests also need a trusted origin.

This differs from the generic `/api/auth/user` profile used for browser display. [Navigation](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/source/components/Layout.tsx#L443-L481) uses its role to show a supervisor-labelled “Platform Admin” badge and compliance links; the badge's all-agency tooltip does not establish such server authority. The actual upstream profile/projection mapping still requires assessment. Hiding a link is not a backend permission check.

The authorization code calls HMAC-signed audit logging and requires signing configuration. That is meaningful implementation, **not proof of durable or tamper-proof log storage**; its unavailable-identity response does not emit the same event. Workload-identity binding and equivalence to canonical catalog permissions are explicitly unresolved.

## What the direction check really does

[The mounted page](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/source/pages/CrossCheckPage.tsx#L44-L82) sends free-text codes, year, parsed household JSON and SMT text to `/cross-check`. Its wording explicitly warns that no Z3 solver runs. [The server mount](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/server.ts#L251-L260) actually requires `qc:submit`; stale “unauthenticated/internal” handler comments do not override it.

[The actual handler](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/source/routes/crossCheck.routes.ts#L48-L164):

- Normalizes code case and validates nonempty codes and integer year; it does not require program/jurisdiction enums.
- Infers eligibility direction solely from text substrings: case-sensitive `(not ` and case-insensitive `false`. It does not parse SMT, invoke a solver or use household details.
- For positive SNAP/SSI text, asks the shared parameter helpers for a fixed three-person SNAP maximum or individual SSI benchmark at prescribed year-end dates. Medicaid has no amount; missing/unsupported positive benchmarks require manual review.
- Returns that result, not an independent calculation to compare with the submitted rule.

This is implemented software with an explicit, narrow method—not proof of formal correctness, household eligibility, legal validity or model accuracy. [ProofPanel](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/source/components/ProofPanel.tsx#L1-L31) is a display card, not a verifier.

## Evidence boundaries and next work

The [MFA tests](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/tests/unit/humanSession.mfa.test.ts#L1-L260) inspect fabricated identity responses; [tenant tests](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-quality-control/tests/unit/humanSession.tenantBoundary.test.ts#L1-L100) mock session resolution, origin approval and logging. They were read, **not executed**, and do not establish an actual IEE-to-QC sign-in, live RLS or deployed MFA.

Next assess workspace submission/results and their router/service/persistence path, then the prediction/governance and CAP/report flows. The other agent's rule-body inventory is separate; it was not repeated. Remaining component, configuration, test, archive, catalogue and other-application obligations are not removed by this local assessment.
