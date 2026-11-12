# Complete declared capability catalogue

All 388 entries are retained below. Status and acceptance criteria are repository declarations, not a new independent functional certification. Every source path was checked for existence at the pinned revision. See the main atlas for independently inspected consequential examples.

## unified_multi_program_intake — Unified multi-program intake
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** intake_screening; households_cases
- **acceptance criteria:** Submit one intake that creates the correct program-scoped records and preserves household identity.
- **declared missing scope:** End-to-end multi-program persistence and jurisdiction coverage require proof.
- **Source:** [artifacts/jawn-iee/source/api/routes/unifiedIntake.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/unifiedIntake.routes.ts) — path present; behavior not certified

## program_specific_applications — Program-specific applications
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** intake_screening; households_cases
- **acceptance criteria:** Each supported program accepts, validates, persists, and tracks its required application fields.
- **declared missing scope:** Complete program and jurisdiction field coverage is not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/casework/applications](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/casework/applications) — path present; behavior not certified

## household_and_relationship_management — Household and relationship management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** households_cases
- **acceptance criteria:** Authorized workers can create, update, and audit household members and relationships.
- **declared missing scope:** Complete relationship validation and historical correction evidence is incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/casework/households.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/casework/households.routes.ts) — path present; behavior not certified

## authorized_representative_management — Authorized representative management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** identity_access; households_cases
- **acceptance criteria:** A resident can grant, limit, review, and revoke representative authority with an auditable scope.
- **declared missing scope:** Complete resident-facing delegation lifecycle and verification are not proven.
- **external requirements:** {"authorityType": "representation", "requirement": "Agency approval is required for representative authority rules.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/delegations.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/delegations.routes.ts) — path present; behavior not certified

## identity_evidence_and_applicant_verification — Identity evidence and applicant verification
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** identity_access; document_intelligence
- **acceptance criteria:** Identity evidence is collected, verified, scoped, and linked to the correct applicant without exposing protected data.
- **declared missing scope:** Production identity-proofing authority and complete evidence coverage are not proven.
- **external requirements:** {"authorityType": "identity_proofing", "requirement": "The responsible agency must approve identity-proofing methods.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/admin/identityAdmin.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/admin/identityAdmin.routes.ts) — path present; behavior not certified

## document_submission_and_verification — Document submission and verification
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_mobile
- **groups:** document_intelligence; households_cases
- **acceptance criteria:** Applicants can submit documents and authorized workers can verify their status against case requirements.
- **declared missing scope:** Complete classification, deficiency, and cross-channel completion evidence is incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/documents](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/documents) — path present; behavior not certified

## electronic_consent_and_signatures — Electronic consent and signatures
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_vita_efile_diy
- **groups:** identity_access; compliance_audit
- **acceptance criteria:** A consent or signature is bound to purpose, principal, content digest, timestamp, and revocation rules.
- **declared missing scope:** Complete jurisdiction-specific consent forms and independent signer proof are incomplete.
- **external requirements:** {"authorityType": "electronic_signature", "requirement": "Each program must approve its consent and signature form requirements.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/consent.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/consent.routes.ts) — path present; behavior not certified

## application_status_and_task_tracking — Application status and task tracking
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_mobile
- **groups:** intake_screening; households_cases
- **acceptance criteria:** Applicants and workers see the same authoritative status and outstanding tasks subject to role scope.
- **declared missing scope:** Complete task lifecycle, reminders, and failure reconciliation are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/casework/applicationProgress.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/casework/applicationProgress.routes.ts) — path present; behavior not certified

## enrollment_and_benefit_activation — Enrollment and benefit activation
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** benefit_delivery; eligibility_determination
- **acceptance criteria:** An approved determination creates an auditable enrollment and activation instruction without duplicating authority.
- **declared missing scope:** External issuance and activation integration are not proven.
- **external requirements:** {"authorityType": "benefit_issuance", "requirement": "The administering agency or issuer must authorize activation and payment interfaces.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/eligibilityDeterminations.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/eligibilityDeterminations.routes.ts) — path present; behavior not certified

## change_reporting — Change reporting
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** households_cases; renewals_lifecycle
- **acceptance criteria:** An authorized applicant can report a change that creates a reviewable case event and task.
- **declared missing scope:** Complete program-specific recalculation and notice outcomes are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/changeReport.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/changeReport.routes.ts) — path present; behavior not certified

## periodic_reporting — Periodic reporting
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** renewals_lifecycle; households_cases
- **acceptance criteria:** A required periodic report is issued, submitted, validated, and auditable for each applicable program.
- **declared missing scope:** Complete reporting coverage beyond the implemented TANF quarterly extracts and jurisdiction scope is not proven.
- **external requirements:** {"authorityType": "program_reporting", "requirement": "Each program authority must approve reporting cadence and fields.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/tanfFederalReporting.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/tanfFederalReporting.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/compliance/reporting/schema/tanfFederalReporting.schema.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/compliance/reporting/schema/tanfFederalReporting.schema.ts) — unresolved missing path

## renewals_and_recertifications — Renewals and recertifications
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** renewals_lifecycle; households_cases
- **acceptance criteria:** A renewal can be initiated, submitted, reviewed, determined, noticed, and audited without losing benefits improperly.
- **declared missing scope:** Complete program coverage and deadline enforcement are incomplete.
- **external requirements:** {"authorityType": "renewal_policy", "requirement": "Program authorities must approve renewal and recertification rules.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/exParteRenewal.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/exParteRenewal.routes.ts) — path present; behavior not certified

## ex_parte_renewals — Ex parte renewals
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** renewals_lifecycle; eligibility_determination
- **acceptance criteria:** The system evaluates authorized existing data before requesting duplicate information and records the basis.
- **declared missing scope:** External data completeness, notice, and program-specific authority are not proven.
- **external requirements:** {"authorityType": "ex_parte_authority", "requirement": "Each program must approve data sources and ex parte use.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/exParteRenewal.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/exParteRenewal.routes.ts) — path present; behavior not certified

## benefit_continuation_and_reinstatement — Benefit continuation and reinstatement
- **declared status:** declared_only
- **declared owners:** jawn_iee
- **groups:** benefit_delivery; renewals_lifecycle; notices_due_process
- **acceptance criteria:** A protected continuation or reinstatement decision preserves eligible benefits and records the legal and operational basis.
- **declared missing scope:** A complete runtime continuation and reinstatement workflow is not proven.
- **external requirements:** {"authorityType": "due_process", "requirement": "Program and hearing authorities must approve continuation and reinstatement rules.", "status": "identified", "evidencePaths": []}
- **Source:** [governance/jawn-product-topology.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-topology.json) — path present; behavior not certified

## closure_and_withdrawal — Closure and withdrawal
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** households_cases; notices_due_process
- **acceptance criteria:** A withdrawal or closure is authorized, reasoned, noticed, and reflected in the case lifecycle.
- **declared missing scope:** Complete program-specific closure safeguards and reversibility are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/casework/cases/caseMutations.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/casework/cases/caseMutations.routes.ts) — path present; behavior not certified

## benefit_issuance_and_delivery_status_visibility — Benefit issuance and delivery-status visibility
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** benefit_delivery
- **acceptance criteria:** Authorized users can see authoritative issuance status and distinguish pending, issued, failed, and unknown states.
- **declared missing scope:** External issuer integration and reconciliation are not proven.
- **external requirements:** {"authorityType": "benefit_issuer", "requirement": "The benefit issuer must authorize status and transaction interfaces.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/benefitPrograms.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/benefitPrograms.routes.ts) — path present; behavior not certified

## replacement_benefit_and_ebt_theft_claims — Replacement-benefit and EBT theft claims
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** benefit_delivery; compliance_audit
- **acceptance criteria:** A theft or replacement claim is submitted, protected, reviewed, decided, and audited.
- **declared missing scope:** EBT issuer integration and replacement payment proof are incomplete.
- **external requirements:** {"authorityType": "ebt_authority", "requirement": "The EBT issuer and program authority must approve claim and replacement handling.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/ebtTheftClaim.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/ebtTheftClaim.routes.ts) — path present; behavior not certified

## program_transitions_and_continuity_of_coverage — Program transitions and continuity of coverage
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** cross_enrollment; benefit_delivery; renewals_lifecycle
- **acceptance criteria:** A program transition preserves eligible household facts, notices, deadlines, and coverage without unauthorized duplication.
- **declared missing scope:** Complete cross-program transition and continuity controls are not proven.
- **external requirements:** {"authorityType": "program_transition", "requirement": "Participating program authorities must approve transition and coverage rules.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/crossEnrollment.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/crossEnrollment.routes.ts) — path present; behavior not certified

## eligibility_determination — Eligibility determination
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** eligibility_determination; rules_formal_verification
- **acceptance criteria:** The service produces an explainable determination from authorized facts and an effective policy revision.
- **declared missing scope:** Complete approved program rule coverage and end-to-end replay are incomplete.
- **external requirements:** {"authorityType": "program_policy", "requirement": "Determination rules require responsible program approval.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/eligibilityDeterminations.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/eligibilityDeterminations.routes.ts) — path present; behavior not certified

## benefit_calculation — Benefit calculation
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** eligibility_determination; rules_formal_verification
- **acceptance criteria:** Benefit amounts are calculated from versioned inputs and rules with reproducible outputs.
- **declared missing scope:** Complete benefit formulas, fixtures, and authority coverage are not proven.
- **external requirements:** {"authorityType": "benefit_policy", "requirement": "Program authorities must approve formulas and thresholds.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/engine](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/engine) — path present; behavior not certified

## verification_and_evidence_resolution — Verification and evidence resolution
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** document_intelligence; eligibility_determination
- **acceptance criteria:** Evidence requirements resolve to verified, deficient, rejected, or pending states that drive case tasks.
- **declared missing scope:** Complete evidence sufficiency rules and all program mappings are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/documents/verifyDocument.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/documents/verifyDocument.routes.ts) — path present; behavior not certified

## worker_case_management — Worker case management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** households_cases; supervisor_workforce
- **acceptance criteria:** Workers can retrieve, update, and audit assigned cases within jurisdiction and role scope.
- **declared missing scope:** Complete worker journeys and production workload evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/casework/cases](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/casework/cases) — path present; behavior not certified

## case_assignment_and_workload_queues — Case assignment and workload queues
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** supervisor_workforce; households_cases
- **acceptance criteria:** Cases are assigned, queued, escalated, and completed with accountable actor and timestamps.
- **declared missing scope:** Complete load balancing and queue fairness evidence is not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/supervisorReview.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/supervisorReview.routes.ts) — path present; behavior not certified

## supervisor_review_and_authorization — Supervisor review and authorization
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** supervisor_workforce; identity_access
- **acceptance criteria:** A supervisor can approve, reject, or return work only within separation-of-duties and jurisdiction scope.
- **declared missing scope:** Complete authorization and independent review evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/supervisorReview.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/supervisorReview.routes.ts) — path present; behavior not certified

## exception_and_override_management — Exception and override management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** eligibility_determination; compliance_audit
- **acceptance criteria:** An override records reason, authority, affected rule, approver, duration, and downstream notice impact.
- **declared missing scope:** Complete policy-bound override controls and expiry enforcement are not proven.
- **external requirements:** {"authorityType": "determination_override", "requirement": "Program authorities must approve permissible exception classes.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/adminSkipDecisions.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/adminSkipDecisions.routes.ts) — path present; behavior not certified

## case_notes_and_decision_history — Case notes and decision history
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** households_cases; compliance_audit
- **acceptance criteria:** Case notes and decision events are append-audited, access-scoped, and reconstructable.
- **declared missing scope:** Complete immutability and export reconstruction are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/casework/caseNotes.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/casework/caseNotes.routes.ts) — path present; behavior not certified

## task_deadline_and_procedural_time_tracking — Task, deadline, and procedural-time tracking
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** households_cases; notices_due_process
- **acceptance criteria:** Tasks calculate jurisdiction-effective deadlines, alert owners, and record timely or late completion.
- **declared missing scope:** Complete deadline rules and clock exclusions are not proven.
- **external requirements:** {"authorityType": "procedural_deadlines", "requirement": "Program and hearing authorities must approve timing rules.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/casework](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/casework) — path present; behavior not certified

## work_requirement_tracking — Work-requirement tracking
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** work_requirements; eligibility_determination
- **acceptance criteria:** Work requirements, activities, exemptions, waivers, and notices are tracked without cross-program authority leakage.
- **declared missing scope:** Complete program authority coverage and verification integrations are incomplete.
- **external requirements:** {"authorityType": "work_requirement_policy", "requirement": "Program authorities must approve work requirements, exemptions, and waivers.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/workRequirement.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/workRequirement.routes.ts) — path present; behavior not certified

## exemptions_good_cause_and_accommodations — Exemptions, good cause, and accommodations
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** work_requirements; accessibility_language
- **acceptance criteria:** An authorized accommodation or good-cause finding is recorded, time-scoped, and reflected in downstream requirements.
- **declared missing scope:** Complete accommodation intake, review, and expiration evidence are not proven.
- **external requirements:** {"authorityType": "accommodation_policy", "requirement": "The responsible program and accessibility authorities must approve accommodation rules.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/workRequirement.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/workRequirement.routes.ts) — path present; behavior not certified

## sanction_and_adverse_action_safeguards — Sanction and adverse-action safeguards
- **declared status:** declared_only
- **declared owners:** jawn_iee; jawn_portal
- **groups:** notices_due_process; eligibility_determination
- **acceptance criteria:** No sanction or adverse action executes without required notice, review, appeal, continuation, and audit controls.
- **declared missing scope:** Complete runtime safeguard enforcement is not proven.
- **external requirements:** {"authorityType": "due_process", "requirement": "Program and hearing authorities must approve adverse-action safeguards.", "status": "identified", "evidencePaths": []}
- **Source:** [governance/jawn-product-topology.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-topology.json) — path present; behavior not certified

## case_transfer_between_offices_or_jurisdictions — Case transfer between offices or jurisdictions
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** tenant_jurisdiction; households_cases
- **acceptance criteria:** A transfer preserves authority, history, documents, deadlines, and receiving-owner accountability.
- **declared missing scope:** Cross-jurisdiction transfer and data-sharing controls are incomplete.
- **external requirements:** {"authorityType": "jurisdiction_authority", "requirement": "Sending and receiving jurisdictions must approve transfer rules.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/casework/cases/caseJurisdictions.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/casework/cases/caseJurisdictions.routes.ts) — path present; behavior not certified

## complex_household_and_multi_program_coordination — Complex-household and multi-program coordination
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** households_cases; cross_enrollment
- **acceptance criteria:** Shared household facts are reused with provenance while program-specific determinations remain separately authoritative.
- **declared missing scope:** Complete conflict resolution and program-specific coverage are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/casework/households.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/casework/households.routes.ts) — path present; behavior not certified

## historical_determination_reconstruction — Historical determination reconstruction
- **declared status:** historical_only
- **declared owners:** jawn_iee
- **groups:** compliance_audit; eligibility_determination
- **acceptance criteria:** A historical determination can be reconstructed from its rule revision, inputs, evidence, actor, and notice.
- **declared missing scope:** Current end-to-end replay and complete historical source coverage are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/historicalIngestion.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/historicalIngestion.routes.ts) — path present; behavior not certified

## operational_dashboards — Operational dashboards
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc
- **groups:** analytics_kpi
- **acceptance criteria:** Authorized operators can view documented, current, role-scoped operational measures with drill-down provenance.
- **declared missing scope:** Complete dashboard coverage and production data freshness are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## application_funnel_analysis — Application funnel analysis
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** analytics_kpi; intake_screening
- **acceptance criteria:** Application stages, exits, and conversion measures use consistent cohort and event definitions.
- **declared missing scope:** Cross-channel event completeness and validated denominators are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## processing_time_analysis — Processing-time analysis
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** analytics_kpi; research_transparency
- **acceptance criteria:** Processing-time distributions identify lifecycle events, censoring, cohorts, and data-quality limitations.
- **declared missing scope:** Complete lifecycle instrumentation is incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## workload_and_staffing_analysis — Workload and staffing analysis
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** analytics_kpi; supervisor_workforce
- **acceptance criteria:** Workload and staffing measures reconcile assignments, capacity, service levels, and role scope.
- **declared missing scope:** Validated staffing denominator and forecasting evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/workforceIntelligence.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/workforceIntelligence.routes.ts) — path present; behavior not certified

## renewal_and_churn_analysis — Renewal and churn analysis
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** analytics_kpi; renewals_lifecycle
- **acceptance criteria:** Renewal and churn cohorts distinguish voluntary, procedural, data, and eligibility outcomes.
- **declared missing scope:** Complete cohort definitions and validated causal interpretation are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## benefit_access_and_participation_analysis — Benefit-access and participation analysis
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** analytics_kpi; cross_enrollment
- **acceptance criteria:** Access and participation measures define eligible populations, enrollment states, periods, and exclusions.
- **declared missing scope:** Authoritative population estimates and cross-program completeness are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## error_and_reversal_analysis — Error and reversal analysis
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc
- **groups:** analytics_kpi; quality_control
- **acceptance criteria:** Errors and reversals are classified, linked to original outcomes, and tracked through correction.
- **declared missing scope:** Complete correction linkage and statistical validation are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## equity_and_disparity_analysis — Equity and disparity analysis
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** analytics_kpi; research_transparency; privacy_security
- **acceptance criteria:** Disparity analyses use approved group definitions, uncertainty, privacy safeguards, and actionable interpretation.
- **declared missing scope:** Fairness methodology and disclosure review are incomplete.
- **external requirements:** {"authorityType": "equity_methodology", "requirement": "Program owners must approve protected-group analysis and use.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/research.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/research.routes.ts) — path present; behavior not certified

## geographic_analysis — Geographic analysis
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** analytics_kpi; tenant_jurisdiction
- **acceptance criteria:** Geographic measures preserve jurisdiction definitions, coordinate privacy, and source provenance.
- **declared missing scope:** Geocoding completeness and safe small-area reporting are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## cross_program_participation_analysis — Cross-program participation analysis
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** analytics_kpi; cross_enrollment
- **acceptance criteria:** Cross-program participation uses stable household linkage, consent scope, deduplication, and period definitions.
- **declared missing scope:** Complete cross-program identity and authority coverage are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## policy_simulation — Policy simulation
- **declared status:** partial_runtime
- **declared owners:** jawn_policy_reference; jawn_iee
- **groups:** analytics_kpi; policy_authority; rules_formal_verification
- **acceptance criteria:** A simulation identifies policy version, parameters, population, assumptions, outputs, and uncertainty.
- **declared missing scope:** Authoritative policy approval and validated simulation fidelity are incomplete.
- **external requirements:** {"authorityType": "policy_simulation", "requirement": "Policy owners must approve assumptions and use of simulated results.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/research.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/research.routes.ts) — path present; behavior not certified

## parameter_sensitivity_analysis — Parameter sensitivity analysis
- **declared status:** partial_runtime
- **declared owners:** jawn_policy_reference; jawn_iee
- **groups:** analytics_kpi; rules_formal_verification
- **acceptance criteria:** Parameter changes produce reproducible, bounded comparisons with explicit baseline and interpretation.
- **declared missing scope:** Complete parameter catalog and policy-owner review are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/research.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/research.routes.ts) — path present; behavior not certified

## fiscal_and_caseload_projection — Fiscal and caseload projection
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** analytics_kpi; program_administration
- **acceptance criteria:** Projections expose inputs, horizon, assumptions, scenario, uncertainty, and versioned outputs.
- **declared missing scope:** Budget authority and validated forecasting performance are incomplete.
- **external requirements:** {"authorityType": "fiscal_projection", "requirement": "Fiscal owners must approve projection assumptions and publication.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## rule_change_impact_analysis — Rule change impact analysis
- **declared status:** partial_runtime
- **declared owners:** jawn_policy_reference; jawn_iee
- **groups:** analytics_kpi; policy_authority
- **acceptance criteria:** A proposed rule change identifies affected populations, determinations, notices, operations, and expected effects.
- **declared missing scope:** Complete dependency graph and policy-owner signoff are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/research.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/research.routes.ts) — path present; behavior not certified

## counterfactual_testing — Counterfactual testing
- **declared status:** partial_runtime
- **declared owners:** jawn_policy_reference; jawn_iee
- **groups:** analytics_kpi; rules_formal_verification
- **acceptance criteria:** Counterfactual results are reproducible, isolated from production decisions, and clearly labeled as hypothetical.
- **declared missing scope:** Population validity and independent review are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/research.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/research.routes.ts) — path present; behavior not certified

## service_design_research — Service-design research
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_canvas
- **groups:** research_transparency; architecture_design
- **acceptance criteria:** Research records question, method, participant protections, findings, limitations, and decision linkage.
- **declared missing scope:** Research governance and complete participant evidence are incomplete.
- **external requirements:** {"authorityType": "research_ethics", "requirement": "Research owners must approve participant and data protections.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/research.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/research.routes.ts) — path present; behavior not certified

## controlled_experiments — Controlled experiments
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_canvas
- **groups:** research_transparency; analytics_kpi
- **acceptance criteria:** Experiments enforce approved cohorts, randomization or assignment, outcomes, stopping rules, and auditability.
- **declared missing scope:** Production experimentation governance and causal validation are incomplete.
- **external requirements:** {"authorityType": "experiment_approval", "requirement": "Program owners must approve experiments affecting public service.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/research.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/research.routes.ts) — path present; behavior not certified

## model_performance_monitoring — Model-performance monitoring
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** ai_ml_governance; analytics_kpi
- **acceptance criteria:** Models expose versioned performance, drift, subgroup, calibration, and intervention measures.
- **declared missing scope:** Production model inventory and validated monitoring thresholds are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/research.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/research.routes.ts) — path present; behavior not certified

## research_dataset_governance — Research dataset governance
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** research_transparency; privacy_security
- **acceptance criteria:** Research datasets record provenance, purpose, access, transformations, retention, and disclosure review.
- **declared missing scope:** Complete dataset inventory and approval workflow are incomplete.
- **external requirements:** {"authorityType": "research_data", "requirement": "Data owners must approve research dataset use and retention.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/research.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/research.routes.ts) — path present; behavior not certified

## policy_feedback_and_amendment_workflow — Policy feedback and amendment workflow
- **declared status:** partial_runtime
- **declared owners:** jawn_policy_reference; jawn_iee
- **groups:** policy_authority; research_transparency
- **acceptance criteria:** Evidence-backed feedback becomes a traceable proposal, review, amendment, publication, and implementation record.
- **declared missing scope:** Authoritative amendment workflow and implementation confirmation are incomplete.
- **external requirements:** {"authorityType": "policy_amendment", "requirement": "Policy authorities must approve amendments and effective dates.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-policy-reference/source/App.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-policy-reference/source/App.tsx) — path present; behavior not certified

## worker_onboarding — Worker onboarding
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** staff_training; supervisor_workforce
- **acceptance criteria:** New workers receive role, security, policy, system, and accessibility onboarding with completion evidence.
- **declared missing scope:** Complete identity provisioning and supervisor signoff are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/training.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/training.routes.ts) — path present; behavior not certified

## role_specific_training — Role-specific training
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** staff_training
- **acceptance criteria:** Training assignments and completion criteria match the worker's approved role and jurisdiction.
- **declared missing scope:** Complete role matrix and training-authority evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/training.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/training.routes.ts) — path present; behavior not certified

## certification_tracking — Certification tracking
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_vita_efile_diy
- **groups:** staff_training; compliance_audit
- **acceptance criteria:** Certifications record issuer, scope, issue date, expiry, evidence, and access consequences.
- **declared missing scope:** External certification verification and expiry enforcement are incomplete.
- **external requirements:** {"authorityType": "certification_authority", "requirement": "Issuers must authorize certification validation and scope.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/training.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/training.routes.ts) — path present; behavior not certified

## embedded_desk_aids — Embedded desk aids
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** staff_training; plain_language
- **acceptance criteria:** Workers can access role- and context-appropriate desk aids linked to approved policy versions.
- **declared missing scope:** Complete contextual linkage and content approval are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/training.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/training.routes.ts) — path present; behavior not certified

## policy_change_training — Policy-change training
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** staff_training; policy_authority
- **acceptance criteria:** Policy changes create scoped training, acknowledgement, effective-date, and competency evidence.
- **declared missing scope:** Complete policy-to-training automation is incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/training.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/training.routes.ts) — path present; behavior not certified

## scenario_based_practice — Scenario-based practice
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** staff_training
- **acceptance criteria:** Workers can practice representative cases in an isolated environment with scored feedback and no production side effects.
- **declared missing scope:** Scenario coverage and assessment validity are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/training.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/training.routes.ts) — path present; behavior not certified

## competency_assessment — Competency assessment
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** staff_training; supervisor_workforce
- **acceptance criteria:** Assessments define competencies, attempts, scoring, accommodations, reviewer, and remediation path.
- **declared missing scope:** Validated competency rubric and certification consequences are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/training.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/training.routes.ts) — path present; behavior not certified

## supervisor_coaching — Supervisor coaching
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** supervisor_workforce; staff_training
- **acceptance criteria:** Supervisors can assign, document, review, and close coaching actions with protected worker access.
- **declared missing scope:** Complete coaching workflow and outcome evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/workforceIntelligence.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/workforceIntelligence.routes.ts) — path present; behavior not certified

## qc_derived_training_recommendations — QC-derived training recommendations
- **declared status:** partial_runtime
- **declared owners:** jawn_qc; jawn_iee
- **groups:** staff_training; quality_control
- **acceptance criteria:** Validated QC patterns produce targeted training recommendations without exposing unnecessary case information.
- **declared missing scope:** Pattern thresholds and recommendation closure are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## workload_balancing — Workload balancing
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** supervisor_workforce; analytics_kpi
- **acceptance criteria:** Assignments balance authorized workload, skill, priority, jurisdiction, availability, and fairness constraints.
- **declared missing scope:** Production assignment optimization and human override evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/workforceIntelligence.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/workforceIntelligence.routes.ts) — path present; behavior not certified

## workforce_capacity_planning — Workforce capacity planning
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** supervisor_workforce; analytics_kpi
- **acceptance criteria:** Capacity plans reconcile staffing, demand, skills, schedules, service targets, and scenario assumptions.
- **declared missing scope:** Forecast validation and agency approval are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/workforceIntelligence.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/workforceIntelligence.routes.ts) — path present; behavior not certified

## burnout_and_backlog_indicators — Burnout and backlog indicators
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** supervisor_workforce; analytics_kpi
- **acceptance criteria:** Workforce indicators use documented privacy-safe aggregates and trigger review without automated personnel conclusions.
- **declared missing scope:** Validated indicator methodology and worker protections are incomplete.
- **external requirements:** {"authorityType": "workforce_privacy", "requirement": "Workforce owners must approve use and interpretation of indicators.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/workforceIntelligence.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/workforceIntelligence.routes.ts) — path present; behavior not certified

## specialist_consultation — Specialist consultation
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** supervisor_workforce; navigator_referrals
- **acceptance criteria:** Workers can request, route, track, and resolve specialist consultation with scoped case context.
- **declared missing scope:** Complete specialist directory and response-time evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/workforceIntelligence.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/workforceIntelligence.routes.ts) — path present; behavior not certified

## knowledge_management — Knowledge management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** staff_training; policy_authority
- **acceptance criteria:** Knowledge articles are versioned, approved, searchable, role-scoped, cited, and retired without losing history.
- **declared missing scope:** Complete article authority and usage analytics are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/training.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/training.routes.ts) — path present; behavior not certified

## change_management_support — Change-management support
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** staff_training; supervisor_workforce
- **acceptance criteria:** Operational changes track impacted roles, communications, training, readiness, adoption, and unresolved risks.
- **declared missing scope:** Complete release-to-workforce linkage and adoption evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/training.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/training.routes.ts) — path present; behavior not certified

## worker_decision_support — Worker decision support
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** eligibility_determination; staff_training
- **acceptance criteria:** Decision support presents source-linked, role-scoped guidance without silently deciding for the worker.
- **declared missing scope:** Complete human-in-the-loop, model monitoring, and program coverage are incomplete.
- **external requirements:** {"authorityType": "decision_support", "requirement": "Program owners must approve use boundaries and human review requirements.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/intakeCopilot.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/intakeCopilot.routes.ts) — path present; behavior not certified

## operational_desk_aids_and_embedded_guidance — Operational desk aids and embedded guidance
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** staff_training; plain_language
- **acceptance criteria:** Workers receive current role- and policy-scoped guidance with source and effective-date context.
- **declared missing scope:** Complete content governance and freshness enforcement are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/deskAid.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/deskAid.routes.ts) — path present; behavior not certified

## primary_source_policy_capture — Primary-source policy capture
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** policy_authority
- **acceptance criteria:** A policy source is captured with authority, locator, revision, effective dates, digest, and provenance.
- **declared missing scope:** Approved source ingestion and complete jurisdiction coverage are incomplete.
- **external requirements:** {"authorityType": "policy_authority", "requirement": "The responsible authority must approve captured primary sources.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/policySources.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/policySources.routes.ts) — path present; behavior not certified

## citation_and_source_locator_management — Citation and source-locator management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** policy_authority
- **acceptance criteria:** Every published rule and explanation resolves to a stable source locator and retained source snapshot.
- **declared missing scope:** Completeness and approval of all citations are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/adminCitationRegistry.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/adminCitationRegistry.routes.ts) — path present; behavior not certified

## policy_interpretation — Policy interpretation
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** policy_authority; rules_formal_verification
- **acceptance criteria:** Interpretations record rationale, source authority, reviewer, effective period, and executable impact.
- **declared missing scope:** Independent legal/policy review and full change workflow are incomplete.
- **external requirements:** {"authorityType": "policy_interpretation", "requirement": "Authorized policy reviewers must approve interpretations.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/policyManual.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/policyManual.routes.ts) — path present; behavior not certified

## policy_parameter_management — Policy parameter management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** policy_authority; rules_formal_verification
- **acceptance criteria:** Parameters are versioned, effective-dated, source-linked, validated, and bound to the intended jurisdiction and program.
- **declared missing scope:** One approved effective-dated production parameter authority is not yet established.
- **external requirements:** {"authorityType": "policy_parameter", "requirement": "Program authorities must approve parameter values and effective dates.", "status": "identified", "evidencePaths": ["governance/policy-reference-publication-release.json"]}
- **Source:** [artifacts/jawn-iee/source/api/routes/policyParams.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/policyParams.routes.ts) — path present; behavior not certified

## rules_authoring — Rules authoring
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** policy_authority; rules_formal_verification
- **acceptance criteria:** Authorized authors can create a versioned rule with source, tests, dependencies, and review state.
- **declared missing scope:** Complete authoring UI, approvals, and jurisdiction coverage are not proven.
- **external requirements:** {"authorityType": "rules_authority", "requirement": "Program policy owners must authorize executable rule content.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/policyAuthoring.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/policyAuthoring.routes.ts) — path present; behavior not certified

## rules_review_and_approval — Rules review and approval
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** policy_authority; rules_formal_verification
- **acceptance criteria:** A rule cannot publish until required independent review, test, authority, and approval evidence is complete.
- **declared missing scope:** Complete approval enforcement and release authority are not proven.
- **external requirements:** {"authorityType": "policy_approval", "requirement": "The designated policy authority must approve the rule release.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/policyChanges.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/policyChanges.routes.ts) — path present; behavior not certified

## effective_date_and_amendment_management — Effective-date and amendment management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** policy_authority
- **acceptance criteria:** Amendments select the correct rule by jurisdiction, program, effective date, and supersession state.
- **declared missing scope:** Complete amendment conflict handling and release rollback are incomplete.
- **external requirements:** {"authorityType": "legislative_authority", "requirement": "Effective dates and amendments must be approved by the source authority.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/legislative.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/legislative.routes.ts) — path present; behavior not certified

## rules_as_code_publication — Rules as Code publication
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** rules_formal_verification; policy_authority
- **acceptance criteria:** An approved rule release publishes machine-readable content, digest, dependencies, tests, and effective dates.
- **declared missing scope:** The current approved publication is incomplete or unreleased.
- **external requirements:** {"authorityType": "rules_publication", "requirement": "Policy authority must approve the published release.", "status": "identified", "evidencePaths": ["governance/policy-reference-publication-release.json"]}
- **Source:** [artifacts/jawn-iee/source/api/routes/rulesAsCode.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/rulesAsCode.routes.ts) — path present; behavior not certified

## formal_z3_verification — Formal Z3 verification
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** rules_formal_verification
- **acceptance criteria:** Rules produce reproducible SAT, UNSAT, or UNKNOWN results with solver configuration and replay evidence.
- **declared missing scope:** Complete approved rule coverage and independent proof review are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/racZ3Contract.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/racZ3Contract.routes.ts) — path present; behavior not certified

## rule_dependency_management — Rule dependency management
- **declared status:** unassessed
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** rules_formal_verification; policy_authority
- **acceptance criteria:** Published rules declare, validate, and resolve dependencies without cycles or unapproved versions.
- **declared missing scope:** Assessment scope: searched product source, tests, generated artifacts, and governance declarations for capability dependency graphing and enforcement; no directly inspected implementation or historical artifact established this capability. This is not an absence or greenfield claim.

## approved_test_and_replay_fixtures — Approved test and replay fixtures
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** rules_formal_verification; eligibility_determination
- **missing paths:** artifacts/jawn-iee/source/engine/policy/publication
- **acceptance criteria:** Approved fixtures replay unchanged against the released rule and reproduce expected determinations.
- **declared missing scope:** Fixture completeness and authority approval are not proven.
- **external requirements:** {"authorityType": "policy_test_authority", "requirement": "Program authorities must approve normative expected results.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/engine/policy/publication](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/engine/policy/publication) — unresolved missing path

## historical_rule_version_preservation — Historical rule-version preservation
- **declared status:** historical_only
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** policy_authority; rules_formal_verification
- **acceptance criteria:** Historical rule versions remain immutable and can reproduce historical determinations.
- **declared missing scope:** Current authoritative retention and complete historical replay are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/historicalIngestion.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/historicalIngestion.routes.ts) — path present; behavior not certified

## machine_readable_policy_apis — Machine-readable policy APIs
- **declared status:** partial_runtime
- **declared owners:** jawn_policy_reference; jawn_iee
- **groups:** policy_authority; interop_integrations
- **acceptance criteria:** Clients can retrieve effective, source-linked, read-only policy data with explicit readiness and failure states.
- **declared missing scope:** Complete approved coverage and stable public contract are incomplete.
- **Source:** [artifacts/jawn-policy-reference/service/main.py](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-policy-reference/service/main.py) — path present; behavior not certified

## human_readable_policy_reference — Human-readable policy reference
- **declared status:** partial_runtime
- **declared owners:** jawn_policy_reference
- **groups:** policy_authority; public_discovery
- **acceptance criteria:** Readers can inspect policy parameters, sources, effective dates, and publication status without accessing case data.
- **declared missing scope:** The current publication manifest is not a complete approved release.
- **external requirements:** {"authorityType": "policy_publication", "requirement": "Publication owner and independent reviewer must approve each release.", "status": "identified", "evidencePaths": ["governance/policy-reference-publication-release.json"]}
- **Source:** [artifacts/jawn-policy-reference/source/App.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-policy-reference/source/App.tsx) — path present; behavior not certified

## policy_coverage_measurement — Policy coverage measurement
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** rules_formal_verification; analytics_kpi
- **acceptance criteria:** Coverage reports identify supported programs, jurisdictions, versions, tests, and known gaps.
- **declared missing scope:** Complete authoritative denominator and release-bound coverage are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/policyCoverageGapHistory.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/policyCoverageGapHistory.routes.ts) — path present; behavior not certified

## rule_conflict_and_inconsistency_detection — Rule conflict and inconsistency detection
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** rules_formal_verification; policy_authority
- **acceptance criteria:** Conflicts are detected, explainable, assigned, and blocked from publication until resolved or explicitly accepted.
- **declared missing scope:** Complete conflict classes and approval workflow are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/policyAxiomTriage.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/policyAxiomTriage.routes.ts) — path present; behavior not certified

## cross_jurisdiction_policy_comparison — Cross-jurisdiction policy comparison
- **declared status:** partial_runtime
- **declared owners:** jawn_policy_reference; jawn_iee
- **groups:** policy_authority; analytics_kpi
- **acceptance criteria:** Users can compare effective policies while preserving jurisdiction, source, and effective-date distinctions.
- **declared missing scope:** Complete multi-jurisdiction normalization and authority are not proven.
- **external requirements:** {"authorityType": "jurisdiction_policy", "requirement": "Each jurisdiction must approve publication of its policy data.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-policy-reference/source/App.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-policy-reference/source/App.tsx) — path present; behavior not certified

## determination_to_authority_traceability — Determination-to-authority traceability
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** eligibility_determination; policy_authority; compliance_audit
- **acceptance criteria:** A determination identifies its input facts, rule version, source authority, actor, and notice.
- **declared missing scope:** Complete end-to-end traceability and historical replay are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/applicantDetermination.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/applicantDetermination.routes.ts) — path present; behavior not certified

## policy_change_impact_analysis — Policy change impact analysis
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** policy_authority; analytics_kpi
- **acceptance criteria:** A proposed policy change identifies affected rules, programs, fixtures, notices, and populations before release.
- **declared missing scope:** Complete impact graph and validated population estimates are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/myPolicyImpacts.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/myPolicyImpacts.routes.ts) — path present; behavior not certified

## controlled_policy_release_and_rollback — Controlled policy release and rollback
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** policy_authority; platform_operations
- **missing paths:** artifacts/jawn-iee/source/engine/policy/publication
- **acceptance criteria:** Only approved digested releases can activate, and rollback preserves historical determination reproducibility.
- **declared missing scope:** Production release authority, rollout controls, and rollback exercises are incomplete.
- **external requirements:** {"authorityType": "policy_release", "requirement": "A designated authority must approve activation and rollback.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/engine/policy/publication](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/engine/policy/publication) — unresolved missing path

## public_explanation_of_implemented_rules — Public explanation of implemented rules
- **declared status:** partial_runtime
- **declared owners:** jawn_policy_reference; jawn_portal
- **groups:** plain_language; policy_authority
- **acceptance criteria:** Public rule explanations match the active approved release and identify limitations and source citations.
- **declared missing scope:** Complete approved publication and plain-language coverage are not proven.
- **external requirements:** {"authorityType": "public_policy", "requirement": "The policy authority must approve public explanations.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-policy-reference/source/App.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-policy-reference/source/App.tsx) — path present; behavior not certified

## plain_language_eligibility_explanations — Plain-language eligibility explanations
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** plain_language; eligibility_determination
- **acceptance criteria:** A resident receives a plain-language explanation tied to the actual determination and rule version.
- **declared missing scope:** Complete content, reading-level, and multilingual validation are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/plainLanguage.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/plainLanguage.routes.ts) — path present; behavior not certified

## calculation_and_determination_breakdowns — Calculation and determination breakdowns
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** eligibility_determination; plain_language
- **acceptance criteria:** Residents and workers can inspect inputs, calculations, outcomes, and governing rules within their scope.
- **declared missing scope:** Complete program coverage and redaction controls are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/applicantDetermination.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/applicantDetermination.routes.ts) — path present; behavior not certified

## personalized_notice_generation — Personalized notice generation
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** notices_due_process; plain_language
- **acceptance criteria:** A determination produces the correct recipient, language, content, deadline, delivery, and audit record.
- **declared missing scope:** Complete template and jurisdiction coverage are incomplete.
- **external requirements:** {"authorityType": "notice_authority", "requirement": "Program authorities must approve notice content and timing.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/noticeGeneration.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/noticeGeneration.routes.ts) — path present; behavior not certified

## notice_versioning_and_preservation — Notice versioning and preservation
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** notices_due_process; compliance_audit
- **acceptance criteria:** Every notice preserves content digest, template revision, source determination, recipient, and delivery history.
- **declared missing scope:** Complete immutable export and retention evidence are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/noticeVault.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/noticeVault.routes.ts) — path present; behavior not certified

## adverse_action_notices — Adverse-action notices
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** notices_due_process; plain_language
- **acceptance criteria:** No adverse action proceeds without required reason, effective date, rights, appeal route, and delivery evidence.
- **declared missing scope:** Complete safeguards and program-specific content are not proven.
- **external requirements:** {"authorityType": "due_process", "requirement": "Program and hearing authorities must approve adverse-action notice requirements.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/noticeGeneration.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/noticeGeneration.routes.ts) — path present; behavior not certified

## multilingual_notices — Multilingual notices
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** notices_due_process; accessibility_language
- **acceptance criteria:** Notices use approved translations for the recipient language and expose translation status and fallback safely.
- **declared missing scope:** Complete language coverage and translation approval are incomplete.
- **external requirements:** {"authorityType": "language_access", "requirement": "Responsible agencies must approve translated notice content.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/adminNoticeTranslationStatus.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/adminNoticeTranslationStatus.routes.ts) — path present; behavior not certified

## accessible_notices_and_alternative_formats — Accessible notices and alternative formats
- **declared status:** unassessed
- **declared owners:** jawn_iee; jawn_portal
- **groups:** notices_due_process; accessibility_language
- **acceptance criteria:** Notices are available in tested accessible and requested alternative formats without changing legal meaning.
- **declared missing scope:** Assessment scope: searched notice, plain-language, accessibility, localization, portal, and mobile source and tests; no directly inspected implementation established accessible notice alternative-format delivery. This is not an absence or greenfield claim.
- **external requirements:** {"authorityType": "accessibility", "requirement": "Applicable accessibility authorities and program owners must approve formats.", "status": "identified", "evidencePaths": []}

## notice_delivery_and_receipt_evidence — Notice delivery and receipt evidence
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** notices_due_process; outreach_omnichannel; compliance_audit
- **acceptance criteria:** Delivery attempts, failures, receipt evidence, and legally relevant deadlines are recorded and queryable.
- **declared missing scope:** Complete provider reconciliation and recipient acknowledgement are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/noticeVault.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/noticeVault.routes.ts) — path present; behavior not certified

## deadline_explanation — Deadline explanation
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** notices_due_process; plain_language
- **acceptance criteria:** Each deadline explains the triggering event, date calculation, required action, and consequence.
- **declared missing scope:** Complete program and jurisdiction deadline rules are not proven.
- **external requirements:** {"authorityType": "procedural_deadlines", "requirement": "Program authorities must approve deadline calculations and exceptions.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/workRequirementNotices.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/workRequirementNotices.routes.ts) — path present; behavior not certified

## informal_dispute_and_correction — Informal dispute and correction
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** hearings_appeals; notices_due_process
- **acceptance criteria:** A resident can request correction, submit evidence, receive a reasoned response, and retain appeal rights.
- **declared missing scope:** Complete informal correction workflow and timelines are incomplete.
- **external requirements:** {"authorityType": "appeals", "requirement": "Program and hearing authorities must approve dispute and correction rights.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/fairHearing.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/fairHearing.routes.ts) — path present; behavior not certified

## fair_hearing_requests — Fair-hearing requests
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** hearings_appeals; notices_due_process
- **acceptance criteria:** An eligible resident can request a hearing and receive a tracked acknowledgement, deadline, and hearing status.
- **declared missing scope:** Complete jurisdiction and hearing-authority integration are not proven.
- **external requirements:** {"authorityType": "hearing_authority", "requirement": "The responsible hearing authority must approve request and deadline workflows.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/fairHearing.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/fairHearing.routes.ts) — path present; behavior not certified

## appeal_and_hearing_case_management — Appeal and hearing case management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** hearings_appeals; households_cases
- **acceptance criteria:** Hearing staff can manage parties, evidence, scheduling, decisions, and remedies with separation of duties.
- **declared missing scope:** Complete hearing officer workflow and external docket integration are incomplete.
- **external requirements:** {"authorityType": "hearing_authority", "requirement": "Hearing authority must approve case-management and record-retention rules.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/fairHearing.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/fairHearing.routes.ts) — path present; behavior not certified

## evidence_submission_for_hearings — Evidence submission for hearings
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** hearings_appeals; document_intelligence
- **acceptance criteria:** Parties can submit, review, preserve, and disclose hearing evidence with chain-of-custody metadata.
- **declared missing scope:** Complete evidence bundle and disclosure controls are not proven.
- **external requirements:** {"authorityType": "hearing_evidence", "requirement": "Hearing authority must approve evidence submission and disclosure rules.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/documents](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/documents) — path present; behavior not certified

## continued_benefit_safeguards — Continued-benefit safeguards
- **declared status:** declared_only
- **declared owners:** jawn_iee; jawn_portal
- **groups:** hearings_appeals; benefit_delivery
- **acceptance criteria:** A timely appeal prevents unauthorized interruption where required and records the governing safeguard.
- **declared missing scope:** Complete runtime continuation enforcement is not proven.
- **external requirements:** {"authorityType": "continued_benefits", "requirement": "Program and hearing authorities must approve continuation safeguards.", "status": "identified", "evidencePaths": []}
- **Source:** [governance/jawn-product-topology.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-topology.json) — path present; behavior not certified

## interpreter_and_accommodation_coordination — Interpreter and accommodation coordination
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** accessibility_language; hearings_appeals
- **acceptance criteria:** An interpreter or accommodation request is scheduled, scoped to the event, and visible to authorized staff.
- **declared missing scope:** Complete provider scheduling, fulfillment, and hearing integration are not proven.
- **external requirements:** {"authorityType": "language_access", "requirement": "Agency and accessibility authorities must approve interpreter and accommodation standards.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/interpreterBooking.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/interpreterBooking.routes.ts) — path present; behavior not certified

## hearing_officer_workspace — Hearing-officer workspace
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** hearings_appeals; identity_access
- **acceptance criteria:** Hearing officers can review assigned matters, evidence, deadlines, and decisions within strict role scope.
- **declared missing scope:** Complete backend workflow and independent hearing authority are not proven.
- **external requirements:** {"authorityType": "hearing_authority", "requirement": "Hearing authority must approve workspace access and decision controls.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-benefits-portal/source/pages/hearing-officer](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-portal/source/pages/hearing-officer) — path present; behavior not certified

## decision_and_remedy_tracking — Decision and remedy tracking
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** hearings_appeals; compliance_audit
- **acceptance criteria:** A hearing decision records findings, remedy, responsible owner, deadline, implementation state, and proof.
- **declared missing scope:** Complete remedy workflow and independent verification are incomplete.
- **external requirements:** {"authorityType": "hearing_authority", "requirement": "Hearing authority must approve remedy and implementation rules.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/fairHearing.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/fairHearing.routes.ts) — path present; behavior not certified

## post_hearing_implementation — Post-hearing implementation
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** hearings_appeals; households_cases
- **acceptance criteria:** A final hearing outcome updates the authoritative case, benefits, notices, and audit trail exactly once.
- **declared missing scope:** Complete transactional implementation and reconciliation are not proven.
- **external requirements:** {"authorityType": "hearing_authority", "requirement": "Hearing authority must approve implementation and correction requirements.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/fairHearing.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/fairHearing.routes.ts) — path present; behavior not certified

## procedural_fairness_monitoring — Procedural-fairness monitoring
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc
- **groups:** hearings_appeals; analytics_kpi; compliance_audit
- **acceptance criteria:** Fairness metrics identify access, notice, timing, appeal, and remedy disparities without exposing protected records.
- **declared missing scope:** Complete metric definitions, population authority, and operational review are not proven.
- **external requirements:** {"authorityType": "fairness_oversight", "requirement": "Responsible agencies must approve fairness measures and permitted aggregate use.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/fairness.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/fairness.routes.ts) — path present; behavior not certified

## benefits_and_service_discovery — Benefits and service discovery
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** public_discovery
- **acceptance criteria:** A resident can discover every supported program from authoritative, jurisdiction-effective catalog data. | Automated browser and contract tests prove discovery results, accessibility, and unavailable-authority behavior.
- **declared missing scope:** Complete supported-program and jurisdiction coverage is not proven. | End-to-end accessibility and authoritative-content validation are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/publicProgramParams.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/publicProgramParams.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/benefits-guide](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/benefits-guide) — unresolved missing path

## program_comparison — Program comparison
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** public_discovery; program_administration
- **acceptance criteria:** A resident can compare supported programs using equivalent, effective-date-bound eligibility and benefit attributes. | Comparison results cite authoritative sources and never compare missing authority as if it were zero or false.
- **declared missing scope:** A complete normalized comparison model and authoritative coverage evidence are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/publicProgramParams.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/publicProgramParams.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/benefits-guide](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/benefits-guide) — unresolved missing path

## eligibility_screening_and_prequalification — Eligibility screening and prequalification
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_mobile
- **groups:** public_discovery; intake_screening; eligibility_determination
- **acceptance criteria:** Anonymous and authenticated users can screen for every supported program without creating an authoritative determination. | Screening results disclose limitations, cite current policy, and pass approved scenario fixtures.
- **declared missing scope:** Approved policy and scenario coverage for every supported program and jurisdiction is incomplete.
- **external requirements:** {"authorityType": "program_policy", "requirement": "Current screening rules must be approved by the responsible program authority.", "status": "identified", "evidencePaths": ["governance/product-readiness.json"]}
- **Source:** [artifacts/jawn-iee/source/api/routes/publicScreener.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/publicScreener.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/screener.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/screener.routes.ts) — unresolved missing path

## public_policy_and_program_explanation — Public policy and program explanation
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_policy_reference
- **groups:** public_discovery; plain_language; policy_authority
- **acceptance criteria:** Every published explanation is linked to an approved, effective policy revision and its primary sources. | Public explanations pass plain-language, accessibility, and historical-reproduction checks.
- **declared missing scope:** The current policy-reference publication is not an approved complete release. | Plain-language and source coverage are not proven for every program.
- **external requirements:** {"authorityType": "policy_publication", "requirement": "The responsible authority must approve the policy revision represented by each explanation.", "status": "identified", "evidencePaths": ["governance/product-readiness.json"]}
- **Source:** [artifacts/jawn-iee/source/api/routes/plainLanguage.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/plainLanguage.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-policy-reference/source/App.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-policy-reference/source/App.tsx) — unresolved missing path

## personalized_next_step_guidance — Personalized next-step guidance
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_mobile
- **groups:** public_discovery; intake_screening
- **acceptance criteria:** Guidance is generated from the resident's current authorized case or intake state and identifies its governing rule. | No missing or stale state can produce a falsely complete next-step recommendation.
- **declared missing scope:** Coverage and correctness across all resident lifecycle states are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/casework/applications/submissionNextSteps.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/casework/applications/submissionNextSteps.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/applicant](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/applicant) — unresolved missing path

## community_resource_directories — Community resource directories
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** public_discovery; navigator_referrals
- **acceptance criteria:** Residents and navigators can find active, geographically applicable services from an owned and freshness-checked directory. | The system records source, last verification, eligibility constraints, and accessibility information for each resource.
- **declared missing scope:** Directory ownership, freshness verification, and complete geographic coverage are not proven.
- **external requirements:** {"authorityType": "provider_directory", "requirement": "Participating service providers or responsible agencies must verify directory records.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/communityReferrals.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/communityReferrals.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/community-navigator](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/community-navigator) — unresolved missing path

## referral_navigation_and_service_coordination — Referral navigation and service coordination
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** navigator_referrals; cross_enrollment
- **acceptance criteria:** An authorized user can create, route, accept, update, and close a consent-bound referral without losing accountability. | Tests prove tenant isolation, permitted-use enforcement, delivery failure handling, and resident-visible status.
- **declared missing scope:** Closed-loop referral outcomes and complete partner acceptance workflows are not proven.
- **external requirements:** {"authorityType": "data_sharing", "requirement": "Referral recipients require an approved data-sharing and permitted-use basis.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/communityReferrals.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/communityReferrals.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/partnerPortal.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/partnerPortal.routes.ts) — unresolved missing path

## anonymous_access_with_controlled_account_transition — Anonymous access with controlled transition to an account
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** identity_access; public_discovery; intake_screening
- **acceptance criteria:** A user can preserve an anonymous intake and bind it to a verified account through an explicit, replay-safe handoff. | The handoff prevents account enumeration, cross-tenant attachment, session fixation, and duplicate authoritative submissions.
- **declared missing scope:** Complete browser-to-identity-to-authoritative-record handoff evidence is not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/groups/unauthenticatedRoutes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/groups/unauthenticatedRoutes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/intakeSessions.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/intakeSessions.routes.ts) — unresolved missing path

## assisted_discovery_through_navigators_and_call_centers — Assisted discovery through navigators and call centers
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** public_discovery; navigator_referrals; outreach_omnichannel
- **acceptance criteria:** Authorized navigators and call-center workers can assist without exceeding resident consent or role scope. | The complete assisted journey records actor, purpose, disclosures, actions, handoff, and outcome.
- **declared missing scope:** End-to-end consent, handoff, communication, and outcome evidence are incomplete.
- **external requirements:** {"authorityType": "workforce_authorization", "requirement": "Agencies and partner organizations must authorize assisted-service roles and permitted uses.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/callCenter.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/callCenter.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/community-navigator](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/community-navigator) — unresolved missing path
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/callcenter](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/callcenter) — unresolved missing path

## proactive_identification_of_potentially_eligible_households — Proactive identification of potentially eligible households
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc
- **groups:** cross_enrollment; outreach_omnichannel; analytics_kpi
- **acceptance criteria:** The system identifies potential eligibility only from authorized data and clearly separates opportunity signals from determinations. | Tests prove permitted use, tenant scope, consent or legal basis, explainability, opt-out, and outcome measurement.
- **declared missing scope:** Complete data authority, consent or legal basis, model validation, and operational enrollment outcomes are not proven.
- **external requirements:** {"authorityType": "data_use_authorization", "requirement": "Each source and outreach use requires an approved legal basis, data agreement, and program owner.", "status": "identified", "evidencePaths": ["governance/product-readiness.json"]}
- **Source:** [artifacts/jawn-iee/source/api/routes/crossEnrollment.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/crossEnrollment.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/outreach.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/outreach.routes.ts) — unresolved missing path

## resident_web_portal — Resident web portal
- **declared status:** partial_runtime
- **declared owners:** jawn_portal
- **groups:** public_discovery; intake_screening; households_cases
- **acceptance criteria:** A resident can complete an authorized journey from discovery through status and documents.
- **declared missing scope:** End-to-end service and accessibility coverage are not proven.
- **Source:** [artifacts/jawn-benefits-portal/source/pages/applicant](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-portal/source/pages/applicant) — path present; behavior not certified

## resident_mobile_application — Resident mobile application
- **declared status:** partial_runtime
- **declared owners:** jawn_mobile
- **groups:** mobile_channel
- **acceptance criteria:** A resident can authenticate, view status, receive notifications, and upload evidence on supported devices.
- **declared missing scope:** The mobile authority is API-dependent and complete device coverage is not proven.
- **Source:** [artifacts/jawn-benefits-mobile/app/(applicant)](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-mobile/app/(applicant)) — path present; behavior not certified

## eligibility_worker_workspace — Eligibility-worker workspace
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_iee
- **groups:** households_cases; supervisor_workforce
- **acceptance criteria:** An authorized worker can retrieve, act on, and audit assigned work.
- **declared missing scope:** Complete assignment, case, and deadline workflows are not proven.
- **Source:** [artifacts/jawn-benefits-portal/source/pages/eligibility-worker](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-portal/source/pages/eligibility-worker) — path present; behavior not certified

## supervisor_workspace — Supervisor workspace
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_iee
- **groups:** supervisor_workforce
- **acceptance criteria:** A supervisor can review workload, decisions, escalations, and outcomes within authorized scope.
- **declared missing scope:** Complete supervisory authorization and outcome evidence are not proven.
- **Source:** [artifacts/jawn-benefits-portal/source/pages/supervisor](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-portal/source/pages/supervisor) — path present; behavior not certified

## call_center_workspace — Call-center workspace
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_iee
- **groups:** call_center
- **acceptance criteria:** An authorized agent can assist a resident and record the interaction without exceeding scope.
- **declared missing scope:** Telephony, consent, and complete interaction reconciliation are incomplete.
- **Source:** [artifacts/jawn-benefits-portal/source/pages/callcenter](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-portal/source/pages/callcenter) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/callCenter.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/callCenter.routes.ts) — unresolved missing path

## community_navigator_workspace — Community navigator workspace
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_iee
- **groups:** navigator_referrals
- **acceptance criteria:** A navigator can assist, refer, and record consent-bound outcomes.
- **declared missing scope:** Partner verification and closed-loop outcomes are incomplete.
- **Source:** [artifacts/jawn-benefits-portal/source/pages/community-navigator](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-portal/source/pages/community-navigator) — path present; behavior not certified

## partner_organization_portal — Partner-organization portal
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_iee
- **groups:** navigator_referrals; identity_access
- **acceptance criteria:** An approved partner can access only consented referral and service data.
- **declared missing scope:** Partner lifecycle, data-sharing approval, and end-to-end handoff are incomplete.
- **external requirements:** {"authorityType": "data_sharing", "requirement": "Partner data use requires an approved agreement.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-benefits-portal/source/pages/partner](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-portal/source/pages/partner) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/partnerPortal.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/partnerPortal.routes.ts) — unresolved missing path

## authorized_representative_portal — Authorized-representative portal
- **declared status:** unassessed
- **declared owners:** jawn_portal; jawn_iee
- **groups:** identity_access; households_cases
- **acceptance criteria:** A representative can be verified, scoped, audited, and revoked across supported journeys.
- **declared missing scope:** Assessment scope: searched identity, delegation, representative, portal, mobile, and worker-facing source and tests; no directly inspected representative-facing portal implementation established this capability. This is not an absence or greenfield claim.

## interpreter_workspace — Interpreter workspace
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_iee
- **groups:** accessibility_language; appointments_interviews
- **acceptance criteria:** An interpreter can receive authorized assignments and record language-access outcomes.
- **declared missing scope:** Complete scheduling and access controls are incomplete.
- **Source:** [artifacts/jawn-benefits-portal/source/pages/interpreter](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-portal/source/pages/interpreter) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/interpreter.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/interpreter.routes.ts) — unresolved missing path

## hearing_officer_workspace_frontend — Hearing-officer workspace
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_iee
- **groups:** hearings_appeals; notices_due_process
- **acceptance criteria:** A hearing officer can review evidence, record a decision, and issue an auditable remedy.
- **declared missing scope:** Complete scheduling, evidence bundles, and remedy implementation are incomplete.
- **external requirements:** {"authorityType": "hearing_authority", "requirement": "Hearing procedures require agency approval.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-benefits-portal/source/pages/hearing-officer](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-portal/source/pages/hearing-officer) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/fairHearing.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/fairHearing.routes.ts) — unresolved missing path

## qc_reviewer_workspace — QC reviewer workspace
- **declared status:** partial_runtime
- **declared owners:** jawn_qc; jawn_portal
- **groups:** quality_control
- **acceptance criteria:** A reviewer can inspect assigned evidence, record findings, and submit review results.
- **declared missing scope:** Complete federal review and re-review evidence are incomplete.
- **Source:** [artifacts/jawn-quality-control/source/pages](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source/pages) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/quality-control](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/quality-control) — unresolved missing path

## vita_volunteer_workspace — VITA volunteer workspace
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy; jawn_portal
- **groups:** vita; tax_filing
- **acceptance criteria:** A certified volunteer can manage assigned returns within scope-of-service controls.
- **declared missing scope:** Complete site operations and live certification authority are incomplete.
- **external requirements:** {"authorityType": "vita_certification", "requirement": "IRS VITA certification must be verified by an approved authority.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/source/pages](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/source/pages) — path present; behavior not certified

## program_administrator_console — Program administrator console
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_iee
- **groups:** program_administration; identity_access
- **acceptance criteria:** An authorized administrator can configure program data with approval and audit controls.
- **declared missing scope:** Complete configuration approval and rollback are incomplete.
- **Source:** [artifacts/jawn-benefits-portal/source/pages/admin](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-portal/source/pages/admin) — path present; behavior not certified

## jurisdiction_administrator_console — Jurisdiction administrator console
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_iee
- **groups:** tenant_jurisdiction; program_administration
- **acceptance criteria:** A jurisdiction administrator can manage only its authorized programs, offices, and configuration.
- **declared missing scope:** Delegated administration and cross-jurisdiction isolation are incomplete.
- **Source:** [artifacts/jawn-benefits-portal/source/pages/admin](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-portal/source/pages/admin) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/admin/adminJurisdictions.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/admin/adminJurisdictions.routes.ts) — unresolved missing path

## security_and_compliance_console — Security and compliance console
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_iee
- **groups:** privacy_security; compliance_audit
- **acceptance criteria:** Authorized security staff can inspect posture, exceptions, and audit evidence.
- **declared missing scope:** Complete remediation workflow and independent evidence review are incomplete.
- **Source:** [artifacts/jawn-benefits-portal/source/pages/security](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-portal/source/pages/security) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/adminSecurityPosture.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/adminSecurityPosture.routes.ts) — unresolved missing path

## public_transparency_interface — Public transparency interface
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_policy_reference
- **groups:** research_transparency; public_discovery
- **acceptance criteria:** The public can view current, sourced, limitation-aware program and performance information.
- **declared missing scope:** Complete approved public evidence packages are incomplete.
- **Source:** [artifacts/jawn-benefits-portal/source/pages/transparency](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-portal/source/pages/transparency) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/transparency.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/transparency.routes.ts) — unresolved missing path

## machine_and_api_consumer_interface — Machine and API-consumer interface
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** interop_integrations
- **acceptance criteria:** Authorized consumers can use versioned APIs with contract, scope, errors, and audit behavior.
- **declared missing scope:** Complete consumer onboarding and external contract evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api) — path present; behavior not certified
- **Source:** [ artifacts/jawn-policy-reference/service/main.py](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-policy-reference/service/main.py) — unresolved missing path

## staff_mobile_and_field_service_experience — Staff mobile and field-service experience
- **declared status:** partial_runtime
- **declared owners:** jawn_mobile; jawn_iee
- **groups:** mobile_channel; households_cases
- **acceptance criteria:** Authorized staff can perform assigned field tasks with secure device and case scope.
- **declared missing scope:** Durable offline synchronization and complete field authorization are incomplete.
- **Source:** [artifacts/jawn-benefits-mobile/app/(staff)](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-mobile/app/(staff)) — path present; behavior not certified

## offline_and_low_connectivity_service_access — Offline and low-connectivity service access
- **declared status:** partial_runtime
- **declared owners:** jawn_mobile
- **groups:** mobile_channel; platform_operations
- **acceptance criteria:** Unsafe actions are blocked offline and authorized queued work reconciles after reconnection.
- **declared missing scope:** Durable queue, replay, conflict resolution, and recovery are not proven.
- **Source:** [artifacts/jawn-benefits-mobile/source/hooks/useOffline.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-mobile/source/hooks/useOffline.ts) — path present; behavior not certified

## camera_and_file_upload — Camera and file upload
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_mobile
- **groups:** document_intelligence; mobile_channel
- **acceptance criteria:** Supported channels upload validated files with progress, idempotency, authorization, and audit evidence.
- **declared missing scope:** Complete device, content, malware, and recovery coverage is incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/documents](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/documents) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-mobile/app/(applicant)/upload.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-mobile/app/(applicant)/upload.tsx) — unresolved missing path

## document_classification — Document classification
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** document_intelligence
- **acceptance criteria:** A submitted document is classified with confidence, provenance, and human-review fallback.
- **declared missing scope:** Complete classifier coverage and production model evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/documents](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/documents) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/documents/verifyDocument.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/documents/verifyDocument.routes.ts) — unresolved missing path

## evidence_extraction — Evidence extraction
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** document_intelligence; ai_ml_governance
- **acceptance criteria:** Extracted facts retain source location, confidence, reviewer state, and case linkage.
- **declared missing scope:** Complete OCR/model governance and extraction validation are incomplete.
- **Source:** [artifacts/jawn-iee/source/documents](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/documents) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/documents](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/documents) — unresolved missing path

## document_to_case_matching — Document-to-case matching
- **declared status:** unassessed
- **declared owners:** jawn_iee
- **groups:** document_intelligence; households_cases
- **acceptance criteria:** A document is matched to exactly one authorized case or placed in a review queue.
- **declared missing scope:** Assessment scope: searched document, case, upload, classification, extraction, and matching source and tests; no directly inspected implementation established document-to-case matching. This is not an absence or greenfield claim.

## duplicate_detection — Duplicate detection
- **declared status:** unassessed
- **declared owners:** jawn_iee
- **groups:** document_intelligence
- **acceptance criteria:** Duplicate or superseded evidence is detected without deleting the authoritative original.
- **declared missing scope:** Assessment scope: searched document, household, application, referral, and duplicate-detection source and tests; no directly inspected implementation established this capability. This is not an absence or greenfield claim.

## verification_status_tracking — Verification-status tracking
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** document_intelligence; households_cases
- **acceptance criteria:** Applicants and workers can see and update authorized evidence verification state with audit history.
- **declared missing scope:** Complete deficiency and re-verification paths are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/documents/verifyDocument.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/documents/verifyDocument.routes.ts) — path present; behavior not certified

## evidence_requests_and_deficiency_resolution — Evidence requests and deficiency resolution
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** document_intelligence; notices_due_process
- **acceptance criteria:** A deficiency creates a clear request, deadline, submission path, and resolution outcome.
- **declared missing scope:** End-to-end request-to-resolution evidence is incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/documents](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/documents) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/noticeGeneration.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/noticeGeneration.routes.ts) — unresolved missing path

## sensitive_document_controls — Sensitive-document controls
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_vita_efile_diy
- **groups:** privacy_security; document_intelligence
- **acceptance criteria:** Sensitive files are scoped, encrypted or protected, audited, retained, and denied to unauthorized roles.
- **declared missing scope:** Cross-product sensitive-file evidence is incomplete.
- **external requirements:** {"authorityType": "privacy", "requirement": "Sensitive-data controls require applicable agency and legal approval.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/infrastructure/sensitiveFileFlows.integration.test.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/infrastructure/sensitiveFileFlows.integration.test.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/compliance](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/compliance) — unresolved missing path

## tax_information_safeguards — Tax-information safeguards
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy; jawn_iee
- **groups:** privacy_security; vita
- **acceptance criteria:** FTI access, use, retention, export, and audit behavior are tested and scoped to authorized roles.
- **declared missing scope:** Production FTI authority and complete operational evidence are external.
- **external requirements:** {"authorityType": "ftI_safeguarding", "requirement": "IRS FTI safeguarding requirements must be approved and evidenced.", "status": "required", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/server/compliance](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/compliance) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/tests](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/tests) — unresolved missing path

## document_redaction — Document redaction
- **declared status:** unassessed
- **declared owners:** jawn_iee
- **groups:** document_intelligence; privacy_security
- **acceptance criteria:** Authorized exports redact protected fields while preserving auditability and source integrity.
- **declared missing scope:** Assessment scope: searched document, export, PII, privacy, redaction, and audit source and tests; no directly inspected document-specific redaction implementation established this capability. This is not an absence or greenfield claim.

## digital_mailroom — Digital mailroom
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** mailroom; document_intelligence
- **acceptance criteria:** Mailroom intake creates traceable document work with queue state, assignment, and outcome.
- **declared missing scope:** Complete external intake and queue reconciliation are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/mailroom.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/mailroom.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/eligibility-worker/DigitalMailroom.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/eligibility-worker/DigitalMailroom.tsx) — unresolved missing path

## outbound_correspondence — Outbound correspondence
- **declared status:** unassessed
- **declared owners:** jawn_iee
- **groups:** mailroom; notices_due_process
- **acceptance criteria:** Outbound correspondence is generated, delivered, acknowledged, and reconciled to the case.
- **declared missing scope:** Assessment scope: searched notice, correspondence, mailroom, document-output, and outbound-communication source and tests; no directly inspected correspondence workflow established this capability. This is not an absence or greenfield claim.

## document_queues — Document queues
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** mailroom; supervisor_workforce
- **acceptance criteria:** Documents can be assigned, prioritized, advanced, and audited through authorized queues.
- **declared missing scope:** Complete workload balancing and failure recovery are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/documentQueue.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/documentQueue.routes.ts) — path present; behavior not certified

## records_retention — Records retention
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_vita_efile_diy
- **groups:** compliance_audit; document_intelligence
- **acceptance criteria:** Retention schedules are applied to records with legal holds and audit evidence respected.
- **declared missing scope:** Cross-product schedule authority and operational deletion evidence are incomplete.
- **external requirements:** {"authorityType": "records_authority", "requirement": "Applicable records schedules must be approved by the responsible authority.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/documents/retention](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/documents/retention) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/compliance](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/compliance) — unresolved missing path

## legal_holds — Legal holds
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** compliance_audit; document_intelligence
- **acceptance criteria:** A legal hold prevents disposition and records scope, owner, release, and audit events.
- **declared missing scope:** Complete cross-product hold propagation is incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/adminLegalHolds.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/adminLegalHolds.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/compliance/legalHold](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/compliance/legalHold) — unresolved missing path

## records_disposition — Records disposition
- **declared status:** unassessed
- **declared owners:** jawn_iee
- **groups:** compliance_audit; document_intelligence
- **acceptance criteria:** Disposition is authorized, irreversible only when permitted, and independently auditable.
- **declared missing scope:** No complete runtime disposition workflow is proven.
- **external requirements:** {"authorityType": "records_disposition", "requirement": "Disposition schedules require authority approval.", "status": "identified", "evidencePaths": []}

## evidence_bundles_for_review_and_appeal — Evidence bundles for review and appeal
- **declared status:** unassessed
- **declared owners:** jawn_iee; jawn_qc
- **groups:** compliance_audit; hearings_appeals
- **acceptance criteria:** A review bundle captures complete, immutable, authorized evidence and its source history.
- **declared missing scope:** A shared runtime evidence-bundle service is not proven.

## immutable_decision_records — Immutable decision records
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc; jawn_vita_efile_diy
- **groups:** compliance_audit; households_cases
- **acceptance criteria:** Decision history is append-only or versioned with actor, evidence, policy, and timestamp provenance.
- **declared missing scope:** Uniform cross-product immutability proof is incomplete.
- **Source:** [artifacts/jawn-iee/source/api/db](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/db) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/compliance](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/compliance) — unresolved missing path

## chain_of_custody — Chain of custody
- **declared status:** unassessed
- **declared owners:** jawn_iee; jawn_qc; jawn_vita_efile_diy
- **groups:** compliance_audit; document_intelligence
- **acceptance criteria:** Every evidence transfer records source, actor, timestamp, integrity, and authorized purpose.
- **declared missing scope:** No complete shared chain-of-custody runtime is proven.

## export_and_disclosure_management — Export and disclosure management
- **declared status:** unassessed
- **declared owners:** jawn_iee
- **groups:** compliance_audit; privacy_security
- **acceptance criteria:** An authorized disclosure can be scoped, redacted, approved, delivered, and audited.
- **declared missing scope:** A complete disclosure-management runtime is not proven.
- **external requirements:** {"authorityType": "disclosure_authority", "requirement": "Disclosure rules require agency and privacy approval.", "status": "identified", "evidencePaths": []}

## secure_resident_inbox — Secure resident inbox
- **declared status:** unassessed
- **declared owners:** jawn_portal; jawn_iee
- **groups:** outreach_omnichannel; privacy_security
- **acceptance criteria:** Residents can receive and securely respond to case communications within authorized scope.
- **declared missing scope:** A complete secure-inbox runtime is not proven.

## email_communications — Email communications
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** outreach_omnichannel
- **acceptance criteria:** Authorized email is templated, delivered, tracked, and linked to the intended case or campaign.
- **declared missing scope:** Provider, bounce, and production delivery evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/outreach.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/outreach.routes.ts) — path present; behavior not certified

## sms_communications — SMS communications
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** outreach_omnichannel
- **acceptance criteria:** Authorized SMS is sent, opted out safely, and reconciled with delivery responses.
- **declared missing scope:** Complete provider and consent evidence is incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/smsWebhook.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/smsWebhook.routes.ts) — path present; behavior not certified

## push_notifications — Push notifications
- **declared status:** unassessed
- **declared owners:** jawn_mobile
- **groups:** outreach_omnichannel; mobile_channel
- **acceptance criteria:** A resident receives scoped push notices with preference, failure, and audit handling.
- **declared missing scope:** A complete push runtime is not proven.

## telephone_and_interactive_voice_response — Telephone and interactive voice response
- **declared status:** unassessed
- **declared owners:** jawn_iee; jawn_portal
- **groups:** call_center; outreach_omnichannel
- **acceptance criteria:** A caller can use authenticated or assisted telephone journeys with safe escalation.
- **declared missing scope:** Telephony and IVR runtime evidence is not proven.

## contact_center_routing — Contact-center routing
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** call_center; supervisor_workforce
- **acceptance criteria:** Interactions are routed by authorized queue, priority, language, and workload rules.
- **declared missing scope:** Live CTI and complete routing reconciliation are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/callCenter.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/callCenter.routes.ts) — path present; behavior not certified

## screen_pop_and_worker_call_context — Screen-pop and worker call context
- **declared status:** unassessed
- **declared owners:** jawn_iee; jawn_portal
- **groups:** call_center; privacy_security
- **acceptance criteria:** A worker receives only the minimum authorized case context for an interaction.
- **declared missing scope:** A complete screen-pop runtime is not proven.

## appointment_scheduling — Appointment scheduling
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** appointments_interviews
- **acceptance criteria:** An authorized participant can schedule, reschedule, cancel, and audit an appointment.
- **declared missing scope:** Complete provider calendars and jurisdiction rules are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/appointments.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/appointments.routes.ts) — path present; behavior not certified

## appointment_reminders — Appointment reminders
- **declared status:** unassessed
- **declared owners:** jawn_iee; jawn_portal
- **groups:** appointments_interviews; outreach_omnichannel
- **acceptance criteria:** Reminders respect preferences, deadlines, consent, and delivery failure handling.
- **declared missing scope:** A complete reminder runtime is not proven.

## two_way_resident_messaging — Two-way resident messaging
- **declared status:** unassessed
- **declared owners:** jawn_portal; jawn_iee
- **groups:** outreach_omnichannel; households_cases
- **acceptance criteria:** Residents and authorized workers can exchange scoped messages with immutable history.
- **declared missing scope:** A complete two-way messaging runtime is not proven.

## campaign_and_outreach_management — Campaign and outreach management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** outreach_omnichannel; cross_enrollment
- **acceptance criteria:** An authorized campaign can target eligible audiences, send approved content, and measure outcomes.
- **declared missing scope:** Complete segmentation, approval, and outcome evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/outreach.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/outreach.routes.ts) — path present; behavior not certified

## language_preference_management — Language preference management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** accessibility_language; outreach_omnichannel
- **acceptance criteria:** Language preference is collected, honored, changeable, and auditable across communications.
- **declared missing scope:** Complete channel propagation is incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/interpreter.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/interpreter.routes.ts) — path present; behavior not certified

## interpreter_scheduling — Interpreter scheduling
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** accessibility_language; appointments_interviews
- **acceptance criteria:** An interpreter is booked for the right language, appointment, participant, and authorization scope.
- **declared missing scope:** Complete provider availability and cancellation evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/interpreterBooking.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/interpreterBooking.routes.ts) — path present; behavior not certified

## communication_consent_and_opt_out — Communication consent and opt-out
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** outreach_omnichannel; privacy_security
- **acceptance criteria:** Consent and opt-out changes immediately constrain permitted communication channels and are audited.
- **declared missing scope:** Cross-channel preference enforcement is incomplete.
- **external requirements:** {"authorityType": "communication_consent", "requirement": "Applicable communications law and agency policy must approve consent and opt-out rules.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/adminSmsOptOut.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/adminSmsOptOut.routes.ts) — path present; behavior not certified

## delivery_failure_and_response_tracking — Delivery, failure, and response tracking
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** outreach_omnichannel; analytics_kpi
- **acceptance criteria:** Every outbound communication records provider response, delivery state, failure, and resident response when available.
- **declared missing scope:** Complete multi-channel reconciliation is incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/smsWebhook.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/smsWebhook.routes.ts) — path present; behavior not certified

## escalation_from_automated_to_human_assistance — Escalation from automated to human assistance
- **declared status:** unassessed
- **declared owners:** jawn_iee; jawn_portal
- **groups:** call_center; outreach_omnichannel
- **acceptance criteria:** A resident can request human help and preserve authorized context without losing place or privacy.
- **declared missing scope:** A complete automated-to-human handoff runtime is not proven.

## communication_history_reconstruction — Communication-history reconstruction
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** outreach_omnichannel; compliance_audit
- **acceptance criteria:** Authorized reviewers can reconstruct communication content, actor, channel, delivery, and response history.
- **declared missing scope:** Complete cross-provider history and export evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/audit.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/audit.routes.ts) — path present; behavior not certified

## cross_program_eligibility_identification — Cross-program eligibility identification
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** cross_enrollment; eligibility_determination
- **acceptance criteria:** Potential eligibility is identified from authorized facts without presenting an unapproved determination.
- **declared missing scope:** Complete program rules and explainability are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/crossEnrollment.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/crossEnrollment.routes.ts) — path present; behavior not certified

## automatic_or_assisted_referrals — Automatic or assisted referrals
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** cross_enrollment; navigator_referrals
- **acceptance criteria:** A referral is created with consent, destination, reason, status, and accountable handoff.
- **declared missing scope:** External provider acceptance and closed-loop evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/crossEnrollment.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/crossEnrollment.routes.ts) — path present; behavior not certified

## benefits_to_tax_referrals — Benefits-to-tax referrals
- **declared status:** unassessed
- **declared owners:** jawn_iee; jawn_vita_efile_diy
- **groups:** cross_enrollment; tax_filing
- **acceptance criteria:** An eligible household receives an authorized, consent-bound tax-service referral.
- **declared missing scope:** A complete cross-product referral contract is not proven.

## tax_to_benefits_referrals — Tax-to-benefits referrals
- **declared status:** unassessed
- **declared owners:** jawn_vita_efile_diy; jawn_iee
- **groups:** cross_enrollment; tax_filing
- **acceptance criteria:** A taxpayer can consent to a scoped benefits referral without exposing tax data unnecessarily.
- **declared missing scope:** A complete cross-product referral contract is not proven.

## health_to_social_services_referrals — Health-to-social-services referrals
- **declared status:** unassessed
- **declared owners:** jawn_iee
- **groups:** cross_enrollment; navigator_referrals
- **acceptance criteria:** A health-origin referral shares only consented data with an accountable social-service destination.
- **declared missing scope:** Health integration and authority are not proven.
- **external requirements:** {"authorityType": "health_data", "requirement": "Applicable health-data authority must approve referral data use.", "status": "required", "evidencePaths": []}

## warm_handoffs — Warm handoffs
- **declared status:** unassessed
- **declared owners:** jawn_iee; jawn_portal
- **groups:** navigator_referrals; call_center
- **acceptance criteria:** A receiving worker accepts a referral while preserving consent and relevant context.
- **declared missing scope:** A complete live handoff runtime is not proven.

## closed_loop_referral_outcomes — Closed-loop referral outcomes
- **declared status:** unassessed
- **declared owners:** jawn_iee
- **groups:** navigator_referrals; analytics_kpi
- **acceptance criteria:** Referral completion, failure, decline, and follow-up outcomes are recorded and reportable.
- **declared missing scope:** A complete closed-loop runtime is not proven.

## consent_controlled_data_sharing — Consent-controlled data sharing
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** cross_enrollment; privacy_security
- **acceptance criteria:** Data sharing is purpose-bound, minimized, revocable, and auditable.
- **declared missing scope:** External agreements and complete revocation propagation are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/consent.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/consent.routes.ts) — path present; behavior not certified

## duplicate_service_prevention — Duplicate-service prevention
- **declared status:** unassessed
- **declared owners:** jawn_iee
- **groups:** cross_enrollment; compliance_audit
- **acceptance criteria:** Potential duplicate enrollment or service is flagged for authorized review without suppressing legitimate assistance.
- **declared missing scope:** A complete runtime prevention workflow is not proven.

## household_service_plan_coordination — Household service-plan coordination
- **declared status:** unassessed
- **declared owners:** jawn_iee; jawn_portal
- **groups:** cross_enrollment; households_cases
- **acceptance criteria:** Authorized workers can coordinate a household plan with goals, services, owners, and status.
- **declared missing scope:** A complete service-plan runtime is not proven.

## proactive_outreach — Proactive outreach
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** cross_enrollment; outreach_omnichannel
- **acceptance criteria:** Proactive outreach uses approved eligibility signals, consent, channel preferences, and suppression rules.
- **declared missing scope:** Complete authorization and outcome evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/outreach.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/outreach.routes.ts) — path present; behavior not certified

## life_event_based_program_discovery — Life-event-based program discovery
- **declared status:** unassessed
- **declared owners:** jawn_iee; jawn_portal
- **groups:** cross_enrollment; public_discovery
- **acceptance criteria:** A life event presents relevant programs with source, limitations, and non-determinative guidance.
- **declared missing scope:** A complete life-event discovery runtime is not proven.

## coverage_loss_prevention — Coverage-loss prevention
- **declared status:** unassessed
- **declared owners:** jawn_iee; jawn_portal
- **groups:** cross_enrollment; renewals_lifecycle
- **acceptance criteria:** Risk of loss creates timely, accessible, authorized actions before coverage ends.
- **declared missing scope:** A complete prevention workflow is not proven.

## program_transition_management — Program transition management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** cross_enrollment; renewals_lifecycle
- **acceptance criteria:** A transition preserves facts, deadlines, notices, and continuity while recording authority.
- **declared missing scope:** Complete participating-program contracts and continuity proof are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/crossEnrollment.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/crossEnrollment.routes.ts) — path present; behavior not certified

## community_provider_network_management — Community-provider network management
- **declared status:** unassessed
- **declared owners:** jawn_iee; jawn_portal
- **groups:** navigator_referrals; program_administration
- **acceptance criteria:** Approved providers have current services, eligibility, availability, and referral status.
- **declared missing scope:** A complete provider-network runtime is not proven.

## qc_sample_intake — QC sample intake
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control
- **acceptance criteria:** Authorized QC input creates a tenant-scoped sample and auditable case intake.
- **declared missing scope:** Federal sample-universe acceptance is not proven.
- **external requirements:** {"authorityType": "qc_program", "requirement": "Program authority must approve sample universe and intake rules.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified

## statistically_valid_sample_selection — Statistically valid sample selection
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; federal_reporting
- **acceptance criteria:** Configured sample selection produces reproducible, documented samples with precision and replacement controls.
- **declared missing scope:** Statistical validity and federal acceptance are not proven.
- **external requirements:** {"authorityType": "federal_qc", "requirement": "FNS or CMS must approve the sampling methodology for applicable programs.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified

## qc_case_reconstruction — QC case reconstruction
- **declared status:** partial_runtime
- **declared owners:** jawn_qc; jawn_iee
- **groups:** quality_control; compliance_audit
- **acceptance criteria:** A reviewer can reconstruct the case facts, policy version, evidence, and decision timeline without widening access.
- **declared missing scope:** Complete historical and cross-product reconstruction is not proven.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes) — unresolved missing path

## independent_evidence_review — Independent evidence review
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; compliance_audit
- **acceptance criteria:** A reviewer separate from the original decision can inspect evidence, record findings, and preserve an audit trail.
- **declared missing scope:** Complete separation-of-duties enforcement is not proven for every role.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified
- **Source:** [ artifacts/jawn-quality-control/tests](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-quality-control/tests) — unresolved missing path

## error_classification — Error classification
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; federal_reporting
- **acceptance criteria:** Findings classify error type, cause, severity, and affected program with repeatable rules.
- **declared missing scope:** Complete approved taxonomy and reporting conformance are not proven.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified

## payment_error_calculation — Payment-error calculation
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; federal_reporting
- **acceptance criteria:** The system calculates payment-error measures from approved samples and preserves inputs and formulas.
- **declared missing scope:** Official payment-error validation is not proven.
- **external requirements:** {"authorityType": "federal_reporting", "requirement": "Applicable federal reporting authority must accept the calculation method.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified

## qc_reviewer_assignment — Reviewer assignment
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; supervisor_workforce
- **acceptance criteria:** Authorized supervisors assign and reassign review work while preserving tenant, role, and conflict constraints.
- **declared missing scope:** Complete workload and conflict-of-interest policy enforcement is not proven.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified

## qc_supervisor_and_re_review — Supervisor and re-review
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; supervisor_workforce
- **acceptance criteria:** A supervisor can return, approve, or reopen a review with reasons and immutable history.
- **declared missing scope:** Complete independent re-review evidence is not proven.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified
- **Source:** [ artifacts/jawn-quality-control/tests](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-quality-control/tests) — unresolved missing path

## federal_qc_reporting — Federal QC reporting
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; federal_reporting
- **acceptance criteria:** Reports conform to the approved federal schema and preserve source samples, calculations, and submission status.
- **declared missing scope:** Federal submission acceptance is not proven.
- **external requirements:** {"authorityType": "federal_qc", "requirement": "FNS must approve and accept applicable QC report submissions.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified

## medicaid_and_chip_eligibility_review — Medicaid and CHIP eligibility review
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; federal_reporting
- **acceptance criteria:** Reviewers can sample, reconstruct, classify, and report Medicaid and CHIP eligibility cases.
- **declared missing scope:** Full PERM/MEQC sample and submission lifecycle is not proven.
- **external requirements:** {"authorityType": "cms_perm_meqc", "requirement": "CMS or the state authority must approve review methodology and reports.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-quality-control/data](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/data) — path present; behavior not certified

## corrective_action_plans — Corrective Action Plans
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; compliance_audit
- **acceptance criteria:** A finding creates an owned corrective action with target, deadline, evidence, validation, and closure.
- **declared missing scope:** Agency acceptance and cross-program corrective-action integration are not proven.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified

## quality_root_cause_analysis — Root-cause analysis
- **declared status:** partial_runtime
- **declared owners:** jawn_qc; jawn_iee
- **groups:** quality_control; analytics_kpi
- **acceptance criteria:** Findings can be grouped by policy, data, worker, user-experience, or integration cause with evidence.
- **declared missing scope:** Validated systemic causality and feedback closure are not proven.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source) — unresolved missing path

## corrective_action_ownership_and_deadlines — Corrective-action ownership and deadlines
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; supervisor_workforce
- **acceptance criteria:** Every open corrective action has an accountable owner, deadline, escalation, and status history.
- **declared missing scope:** Escalation and agency-wide deadline enforcement are not proven.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified

## correction_validation_and_closure — Correction validation and closure
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; compliance_audit
- **acceptance criteria:** A corrective action cannot close until objective evidence and independent validation are recorded.
- **declared missing scope:** Independent production validation is not proven.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified
- **Source:** [ artifacts/jawn-quality-control/tests](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-quality-control/tests) — unresolved missing path

## qc_cross_case_pattern_detection — Cross-case pattern detection
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; ai_ml_governance
- **acceptance criteria:** Authorized analysts can identify repeatable patterns with source cases, thresholds, and explanation.
- **declared missing scope:** Production model validation and drift evidence are not proven.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified

## qc_data_source_cross_checks — Data-source cross-checking
- **declared status:** partial_runtime
- **declared owners:** jawn_qc; jawn_iee
- **groups:** quality_control; interop_integrations
- **acceptance criteria:** Cross-check results identify source, timestamp, permitted purpose, scope, mismatch, and reviewer action.
- **declared missing scope:** External source authority and complete reconciliation are not proven.
- **external requirements:** {"authorityType": "data_sharing", "requirement": "Each cross-check source requires an approved data-use basis.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified

## risk_based_review_prioritization — Risk-based review prioritization
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; ai_ml_governance
- **acceptance criteria:** Risk scores prioritize review without changing mandatory sampling or replacing human decisions.
- **declared missing scope:** Fairness, calibration, and production governance are not proven.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified

## predictive_triage — Predictive triage
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; ai_ml_governance
- **acceptance criteria:** Predictions are explainable, monitored, human-reviewable, and never silently treated as determinations.
- **declared missing scope:** Independent validation, fairness, drift, and promotion evidence are incomplete.
- **Source:** [artifacts/jawn-quality-control/source/ml](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source/ml) — path present; behavior not certified
- **Source:** [ artifacts/jawn-quality-control/tests](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-quality-control/tests) — unresolved missing path

## policy_error_versus_worker_error_separation — Policy-error versus worker-error separation
- **declared status:** partial_runtime
- **declared owners:** jawn_qc; jawn_iee
- **groups:** quality_control; policy_authority
- **acceptance criteria:** Review findings distinguish policy, rule, data, training, and individual execution causes with evidence.
- **declared missing scope:** Approved taxonomy and feedback closure are not proven.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source) — unresolved missing path

## quality_training_need_identification — Training-need identification
- **declared status:** partial_runtime
- **declared owners:** jawn_qc; jawn_iee
- **groups:** quality_control; staff_training
- **acceptance criteria:** Aggregated findings identify training needs without exposing unnecessary case or worker data.
- **declared missing scope:** Validated recommendation and training-outcome linkage are not proven.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes) — unresolved missing path

## program_level_quality_measurement — Program-level quality measurement
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; analytics_kpi
- **acceptance criteria:** Authorized users can measure quality by program, jurisdiction, period, and error class with reproducible inputs.
- **declared missing scope:** Official denominator, sample, and reporting validation are not proven.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified

## improper_payment_analysis — Improper-payment analysis
- **declared status:** partial_runtime
- **declared owners:** jawn_qc
- **groups:** quality_control; federal_reporting; analytics_kpi
- **acceptance criteria:** Improper-payment measures retain source cases, definitions, formulas, and review status.
- **declared missing scope:** Complete program and federal reporting coverage is not proven.
- **external requirements:** {"authorityType": "federal_reporting", "requirement": "Applicable reporting authority must approve definitions and measures.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-quality-control/data](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/data) — path present; behavior not certified
- **Source:** [ artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-quality-control/source) — unresolved missing path

## quality_feedback_into_policy_and_operations — Quality feedback into policy and operations
- **declared status:** partial_runtime
- **declared owners:** jawn_qc; jawn_iee; jawn_policy_reference
- **groups:** quality_control; policy_authority; analytics_kpi
- **acceptance criteria:** Validated QC findings can produce governed policy, training, or workflow changes with traceable disposition.
- **declared missing scope:** Closed-loop approval and production impact evidence are not proven.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes) — unresolved missing path

## taxpayer_eligibility_and_scope_screening — Taxpayer eligibility and scope screening
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** tax_filing; vita
- **acceptance criteria:** Taxpayer and return complexity are screened before preparation begins.
- **declared missing scope:** Complete federal and state scope matrix is not proven.
- **external requirements:** {"authorityType": "irs_vita_scope", "requirement": "IRS VITA scope rules must approve eligibility and complexity gates.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/source/pages/VitaIntake.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/source/pages/VitaIntake.tsx) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server) — unresolved missing path

## diy_tax_filing — DIY filing
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** tax_filing; efile
- **acceptance criteria:** An eligible taxpayer can prepare, sign, transmit, and track a return without volunteer intervention.
- **declared missing scope:** The current release is primarily assisted and complete DIY production flow is not proven.
- **external requirements:** {"authorityType": "irs_mef", "requirement": "IRS must authorize taxpayer and transmitter paths.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/source/App.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/source/App.tsx) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server) — unresolved missing path

## remote_assisted_filing — Remote assisted filing
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** tax_filing; vita
- **acceptance criteria:** A taxpayer and authorized preparer can exchange intake, evidence, consent, review, and status remotely.
- **declared missing scope:** Complete remote document exchange and operational messaging are incomplete.
- **Source:** [artifacts/jawn-vita-efile-diy/source/pages/TaxpayerDashboard.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/source/pages/TaxpayerDashboard.tsx) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/intake](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/intake) — unresolved missing path

## in_person_vita_filing — In-person VITA filing
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** vita; tax_filing
- **acceptance criteria:** A VITA site can intake, prepare, quality-review, consent, and track an in-person return.
- **declared missing scope:** Site operation and sponsor administration are incomplete.
- **external requirements:** {"authorityType": "irs_vita", "requirement": "The IRS VITA program must approve site operating controls.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/source/pages/VitaIntake.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/source/pages/VitaIntake.tsx) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/source/pages/ReviewQueue.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/source/pages/ReviewQueue.tsx) — unresolved missing path

## taxpayer_intake — Taxpayer intake
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** tax_filing; vita
- **acceptance criteria:** Taxpayer household, contact, income, and scope data are validated and persisted.
- **declared missing scope:** Document and full taxpayer identity coverage are incomplete.
- **Source:** [artifacts/jawn-vita-efile-diy/source/pages/VitaIntake.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/source/pages/VitaIntake.tsx) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/intake](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/intake) — unresolved missing path

## tax_document_exchange — Tax-document exchange
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** tax_filing; document_intelligence
- **acceptance criteria:** Tax documents can be securely uploaded, reviewed, requested, and linked to the return.
- **declared missing scope:** Complete document exchange and classification are not proven.
- **external requirements:** {"authorityType": "fti", "requirement": "FTI safeguarding authority must approve storage and access controls.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/server/intake](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/intake) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/source/pages](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/source/pages) — unresolved missing path

## volunteer_assignment — Volunteer assignment
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** vita; supervisor_workforce
- **acceptance criteria:** A coordinator can assign eligible volunteers to returns while respecting certification and workload rules.
- **declared missing scope:** Capacity and scheduling evidence are incomplete.
- **Source:** [artifacts/jawn-vita-efile-diy/source/pages](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/source/pages) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server) — unresolved missing path

## volunteer_certification_verification — Volunteer certification verification
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** vita; identity_access
- **acceptance criteria:** Preparation access is gated by current volunteer certification, scope, and expiration.
- **declared missing scope:** Live IRS certification verification is not proven.
- **external requirements:** {"authorityType": "irs_certification", "requirement": "IRS training and certification authority must approve verification method.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/server/tax/vitaCertificationValidation.service.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/tax/vitaCertificationValidation.service.ts) — path present; behavior not certified

## return_scope_and_complexity_gating — Return-scope and complexity gating
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** vita; tax_filing
- **acceptance criteria:** A return is blocked or escalated when facts exceed the preparer or program scope.
- **declared missing scope:** Complete form and complexity catalog is not proven.
- **external requirements:** {"authorityType": "irs_scope", "requirement": "IRS VITA scope publications must approve complexity rules.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/server/tax/vitaCertificationValidation.service.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/tax/vitaCertificationValidation.service.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/tax](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/tax) — unresolved missing path

## federal_return_preparation — Federal return preparation
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** tax_filing; vita
- **acceptance criteria:** Supported federal forms calculate, validate, render, and preserve the exact inputs and rule version.
- **declared missing scope:** Complete IRS form catalog and production parity are not proven.
- **external requirements:** {"authorityType": "irs_forms", "requirement": "IRS form and tax-rule authority must approve supported federal preparation.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/server/tax/form1040Generator.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/tax/form1040Generator.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/tax](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/tax) — unresolved missing path

## state_and_local_return_preparation — State and local return preparation
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** tax_filing; vita
- **acceptance criteria:** Supported state and local forms calculate and render using effective jurisdiction rules.
- **declared missing scope:** Current coverage is not proven for every intended jurisdiction.
- **external requirements:** {"authorityType": "state_tax_authority", "requirement": "Each state or local authority must approve supported forms and rules.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/server/tax/form502Generator.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/tax/form502Generator.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/tax/authority](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/tax/authority) — unresolved missing path

## tax_calculation_and_diagnostics — Tax calculation and diagnostics
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** tax_filing; rules_formal_verification
- **acceptance criteria:** Calculations and diagnostic errors are reproducible from versioned inputs and rules.
- **declared missing scope:** Complete forms, edge cases, and independent tax validation are incomplete.
- **Source:** [artifacts/jawn-vita-efile-diy/server/tax](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/tax) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/tests](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/tests) — unresolved missing path

## independent_tax_quality_review — Independent quality review
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** vita; quality_control
- **acceptance criteria:** A separate qualified reviewer can inspect and approve or return a return before filing.
- **declared missing scope:** Complete site-level separation and review evidence are not proven.
- **external requirements:** {"authorityType": "irs_quality_review", "requirement": "IRS VITA quality-review procedures must approve the workflow.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/source/pages/ReviewQueue.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/source/pages/ReviewQueue.tsx) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server) — unresolved missing path

## taxpayer_consent — Taxpayer consent
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** vita; identity_access; compliance_audit
- **acceptance criteria:** Taxpayer consent is explicit, purpose-bound, content-bound, revocable where allowed, and auditable.
- **declared missing scope:** External identity proof and all required jurisdiction forms are incomplete.
- **external requirements:** {"authorityType": "irs_consent", "requirement": "IRS e-file consent rules must approve the consent form and evidence.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/server/filing/consent.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/filing/consent.routes.ts) — path present; behavior not certified

## electronic_signature — Electronic signature
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** vita; efile; identity_access
- **acceptance criteria:** A signature binds signer, document digest, timestamp, purpose, and verification evidence.
- **declared missing scope:** Production signer identity and IRS acceptance are not proven.
- **external requirements:** {"authorityType": "irs_signature", "requirement": "IRS must approve the signature method and Form 8879 evidence.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/server/filing/consentSignature.service.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/filing/consentSignature.service.ts) — path present; behavior not certified

## preparer_attestation — Preparer attestation
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** vita; efile; compliance_audit
- **acceptance criteria:** The preparer attests to scope, review, and return content before transmission.
- **declared missing scope:** Complete certification and attestation authority is not proven.
- **external requirements:** {"authorityType": "irs_preparer", "requirement": "IRS preparer-attestation requirements must approve the workflow.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/server/filing/consent.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/filing/consent.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/filing](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/filing) — unresolved missing path

## efile_readiness — E-file readiness
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** efile; vita
- **acceptance criteria:** Only complete, consented, reviewed, valid, and authorized returns enter transmission.
- **declared missing scope:** Complete IRS validation and credential gates are not proven.
- **external requirements:** {"authorityType": "irs_mef", "requirement": "IRS must authorize transmitter readiness controls.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/server/filing/efile.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/filing/efile.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/filing](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/filing) — unresolved missing path

## irs_mef_transmission — IRS MeF transmission
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** efile; interop_integrations
- **acceptance criteria:** An authorized transmitter can submit a valid package and preserve endpoint, credential, response, and audit evidence.
- **declared missing scope:** Production EFIN, certificates, endpoint, and IRS acceptance are absent or unproven.
- **external requirements:** {"authorityType": "irs_mef", "requirement": "IRS transmitter authorization, EFIN, certificates, and endpoint are required.", "status": "required", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/server/filing/mefTransmission.service.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/filing/mefTransmission.service.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/filing/efile.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/filing/efile.routes.ts) — unresolved missing path

## efile_acknowledgement_handling — Acknowledgement handling
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** efile; tax_filing
- **acceptance criteria:** Acknowledgements are authenticated, classified, persisted, linked to the submission, and surfaced to authorized users.
- **declared missing scope:** Live IRS response validation is not proven.
- **external requirements:** {"authorityType": "irs_mef", "requirement": "IRS acknowledgement protocol must be authorized and accepted.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/server/filing/mefTransmission.service.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/filing/mefTransmission.service.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/filing](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/filing) — unresolved missing path

## efile_reject_correction_and_retransmission — Reject correction and retransmission
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** efile; tax_filing
- **acceptance criteria:** A rejected return creates a bounded correction path that preserves prior submissions and revalidates consent and readiness.
- **declared missing scope:** Production reject-code coverage and IRS acceptance are not proven.
- **external requirements:** {"authorityType": "irs_mef", "requirement": "IRS reject and retransmission rules must approve correction handling.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/server/filing/mefTransmission.service.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/filing/mefTransmission.service.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/tests](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/tests) — unresolved missing path

## refund_status_assistance — Refund-status assistance
- **declared status:** unassessed
- **declared owners:** jawn_vita_efile_diy; jawn_portal
- **groups:** tax_filing; outreach_omnichannel
- **acceptance criteria:** An authorized taxpayer can see current refund status from an approved source with clear freshness and limitation indicators.
- **declared missing scope:** No complete authoritative refund-status integration is evidenced.
- **external requirements:** {"authorityType": "irs_refund_status", "requirement": "IRS or state tax authority must authorize status access.", "status": "required", "evidencePaths": []}

## vita_site_and_sponsor_administration — VITA site and sponsor administration
- **declared status:** declared_only
- **declared owners:** jawn_vita_efile_diy
- **groups:** vita; tenant_jurisdiction
- **acceptance criteria:** Authorized sponsors can configure sites, roles, hours, capacity, and controls with audit history.
- **declared missing scope:** The site-administration API and complete audit workflow are not proven.
- **external requirements:** {"authorityType": "irs_vita", "requirement": "IRS VITA site and sponsor requirements must approve the administration model.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/product-boundary.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/product-boundary.json) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/source/pages/VitaSiteAdmin.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/source/pages/VitaSiteAdmin.tsx) — unresolved missing path

## volunteer_and_capacity_management — Volunteer and capacity management
- **declared status:** declared_only
- **declared owners:** jawn_vita_efile_diy
- **groups:** vita; supervisor_workforce
- **acceptance criteria:** Sites can manage volunteer availability, certification, assignments, and capacity without exceeding authorized scope.
- **declared missing scope:** Complete volunteer scheduling and capacity APIs are not proven.
- **Source:** [artifacts/jawn-vita-efile-diy/product-boundary.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/product-boundary.json) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/source/pages](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/source/pages) — unresolved missing path

## fti_security_and_auditing — FTI security and auditing
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy
- **groups:** privacy_security; compliance_audit
- **acceptance criteria:** Every FTI access is purpose-bound, authorized, audited, retained, and reviewable.
- **declared missing scope:** Independent FTI safeguard certification is not proven.
- **external requirements:** {"authorityType": "fti_safeguarding", "requirement": "IRS FTI safeguarding authority must approve controls and operating environment.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/server/compliance](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/compliance) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/filing](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/filing) — unresolved missing path

## benefits_and_tax_credit_discovery — Benefits and tax-credit discovery
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy; jawn_iee; jawn_portal
- **groups:** tax_filing; cross_enrollment; public_discovery
- **acceptance criteria:** A taxpayer receives explainable, consent-bound opportunities for applicable credits and benefits.
- **declared missing scope:** Complete rules, jurisdiction coverage, and enrollment handoff are not proven.
- **external requirements:** {"authorityType": "tax_benefit_authority", "requirement": "Tax and benefit authorities must approve opportunity rules and data use.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/taxpayerBenefitOpportunities.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/taxpayerBenefitOpportunities.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/taxpayer](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/taxpayer) — unresolved missing path

## tax_filing_to_benefits_enrollment — Tax-filing-to-benefits enrollment
- **declared status:** declared_only
- **declared owners:** jawn_vita_efile_diy; jawn_iee
- **groups:** tax_filing; cross_enrollment
- **acceptance criteria:** A taxpayer can opt into a typed, consent-bound handoff from tax filing to benefits screening or enrollment.
- **declared missing scope:** Complete contract, consent, and enrollment outcome are not proven.
- **external requirements:** {"authorityType": "data_sharing", "requirement": "Tax and benefits authorities must approve the referral and permitted data fields.", "status": "required", "evidencePaths": []}
- **Source:** [governance/jawn-product-topology.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-topology.json) — path present; behavior not certified

## resident_identity — Resident identity
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_mobile
- **groups:** identity_access
- **acceptance criteria:** Residents can establish, authenticate, recover, and terminate identity without cross-tenant exposure.
- **declared missing scope:** Portfolio-wide identity authority and production proofing are incomplete.
- **external requirements:** {"authorityType": "identity_proofing", "requirement": "Responsible agencies must approve resident identity-proofing methods.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/users/auth](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/users/auth) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/auth](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/auth) — unresolved missing path

## workforce_identity — Workforce identity
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_qc
- **groups:** identity_access; supervisor_workforce
- **acceptance criteria:** Workforce principals authenticate with role, agency, jurisdiction, and assurance appropriate to their access.
- **declared missing scope:** Unified workforce identity and lifecycle integration are incomplete.
- **external requirements:** {"authorityType": "workforce_identity", "requirement": "Employing agencies must authorize workforce identity and role assignment.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/users/auth](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/users/auth) — path present; behavior not certified
- **Source:** [ artifacts/jawn-quality-control/source/security](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-quality-control/source/security) — unresolved missing path

## partner_identity — Partner identity
- **declared status:** declared_only
- **declared owners:** jawn_iee; jawn_portal
- **groups:** identity_access; navigator_referrals
- **acceptance criteria:** A partner principal can be onboarded, scoped, reviewed, suspended, and audited without resident-role elevation.
- **declared missing scope:** Complete partner identity proofing and lifecycle are not proven.
- **external requirements:** {"authorityType": "partner_authorization", "requirement": "Partner agencies must approve identity and permitted-use terms.", "status": "identified", "evidencePaths": []}
- **Source:** [governance/jawn-product-authorization-catalogs.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-authorization-catalogs.json) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/partnerPortal.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/partnerPortal.routes.ts) — unresolved missing path

## machine_identity_and_api_keys — Machine identity and API keys
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc
- **groups:** identity_access; interop_integrations
- **acceptance criteria:** Machine principals use scoped, rotatable, revocable credentials with audit and tenant enforcement.
- **declared missing scope:** Portfolio-wide credential lifecycle and rotation proof are incomplete.
- **Source:** [artifacts/jawn-iee/source/api](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api) — path present; behavior not certified
- **Source:** [ artifacts/jawn-quality-control/source/security](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-quality-control/source/security) — unresolved missing path

## multi_factor_authentication — Multi-factor authentication
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_qc
- **groups:** identity_access
- **acceptance criteria:** Configured roles require appropriate MFA assurance and fail closed when challenge state is invalid.
- **declared missing scope:** Uniform policy and independent deployment evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/users/auth](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/users/auth) — path present; behavior not certified
- **Source:** [ artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-quality-control/source) — unresolved missing path

## webauthn_and_passkeys — WebAuthn and passkeys
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** identity_access
- **acceptance criteria:** A principal can register, authenticate, revoke, and recover passkeys with origin and user-verification enforcement.
- **declared missing scope:** Complete cross-product enrollment and recovery are not proven.
- **Source:** [artifacts/jawn-iee/source/users](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/users) — path present; behavior not certified

## biometric_mobile_reauthentication — Biometric mobile reauthentication
- **declared status:** partial_runtime
- **declared owners:** jawn_mobile
- **groups:** mobile_channel; identity_access
- **acceptance criteria:** A device-local biometric unlock protects a valid session without replacing server revocation or identity proof.
- **declared missing scope:** Device trust, revocation, and platform coverage are incomplete.
- **Source:** [artifacts/jawn-benefits-mobile/source/hooks/useBiometricLock.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-mobile/source/hooks/useBiometricLock.ts) — path present; behavior not certified

## role_and_attribute_based_authorization — Role- and attribute-based authorization
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_qc
- **groups:** identity_access
- **acceptance criteria:** Every protected action evaluates principal, role, tenant, jurisdiction, program, resource, and purpose as applicable.
- **declared missing scope:** Complete route and service parity across all products is not proven.
- **Source:** [governance/jawn-product-authorization-catalogs.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-authorization-catalogs.json) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api) — unresolved missing path

## tenant_and_jurisdiction_isolation — Tenant and jurisdiction isolation
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc; jawn_vita_efile_diy
- **groups:** identity_access; tenant_jurisdiction; privacy_security
- **acceptance criteria:** Cross-tenant and cross-jurisdiction reads, writes, exports, and indirect leaks are denied and tested.
- **declared missing scope:** Complete database and product-wide isolation proof is incomplete.
- **Source:** [governance/jawn-product-topology.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-topology.json) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api) — unresolved missing path
- **Source:** [ artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-quality-control/source) — unresolved missing path

## program_scoped_access — Program-scoped access
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_qc
- **groups:** identity_access; program_administration
- **acceptance criteria:** A principal can access only the programs assigned by an authorized administrator and purpose.
- **declared missing scope:** Complete program-route and database enforcement coverage is not proven.
- **Source:** [governance/jawn-product-authorization-catalogs.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-authorization-catalogs.json) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api) — unresolved missing path

## case_scoped_access — Case-scoped access
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_qc
- **groups:** identity_access; households_cases
- **acceptance criteria:** A principal can read or mutate only cases permitted by assignment, relationship, tenant, and purpose.
- **declared missing scope:** Complete object-level policy coverage is not proven.
- **Source:** [artifacts/jawn-iee/source/api](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api) — path present; behavior not certified
- **Source:** [ artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-quality-control/source) — unresolved missing path

## delegation_and_authorized_representation — Delegation and authorized representation
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** identity_access; households_cases
- **acceptance criteria:** Delegated access is scoped, time-bound where required, reviewable, and revocable.
- **declared missing scope:** Complete resident and representative lifecycle evidence is incomplete.
- **external requirements:** {"authorityType": "representation", "requirement": "Program authority must approve representation rules and evidence.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/delegations.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/delegations.routes.ts) — path present; behavior not certified
- **Source:** [ governance/jawn-product-authorization-catalogs.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ governance/jawn-product-authorization-catalogs.json) — unresolved missing path

## separation_of_duties — Separation of duties
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc; jawn_vita_efile_diy
- **groups:** identity_access; compliance_audit
- **acceptance criteria:** Conflicting roles cannot approve, review, transmit, or alter their own restricted actions.
- **declared missing scope:** Complete cross-product enforcement and negative test coverage are incomplete.
- **Source:** [governance/jawn-product-authorization-catalogs.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-authorization-catalogs.json) — path present; behavior not certified
- **Source:** [ artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-quality-control/source) — unresolved missing path

## privilege_elevation_and_approval — Privilege elevation and approval
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc
- **groups:** identity_access; compliance_audit
- **acceptance criteria:** Temporary elevation requires authorized approval, scope, expiration, reason, and audit evidence.
- **declared missing scope:** Complete runtime elevation workflow is not proven.
- **Source:** [governance/jawn-product-authorization-catalogs.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-authorization-catalogs.json) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api) — unresolved missing path

## session_security — Session security
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_qc
- **groups:** identity_access; privacy_security
- **acceptance criteria:** Sessions enforce expiration, revocation, CSRF protection, secure cookies or tokens, and replay resistance.
- **declared missing scope:** Cross-product session and deployment proof are incomplete.
- **Source:** [artifacts/jawn-iee/source/users/auth](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/users/auth) — path present; behavior not certified
- **Source:** [ artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-quality-control/source) — unresolved missing path

## consent_management — Consent management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_vita_efile_diy
- **groups:** identity_access; privacy_security; compliance_audit
- **acceptance criteria:** Consent records purpose, data scope, principal, version, timestamp, revocation, and downstream effect.
- **declared missing scope:** Portfolio-wide consent receipts and revocation propagation are incomplete.
- **external requirements:** {"authorityType": "privacy", "requirement": "Applicable privacy and program authorities must approve consent purposes and fields.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/consent.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/consent.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/filing/consent.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/filing/consent.routes.ts) — unresolved missing path

## data_minimization — Data minimization
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc; jawn_vita_efile_diy
- **groups:** privacy_security; compliance_audit
- **acceptance criteria:** Each workflow collects and exposes only data necessary for its authorized purpose.
- **declared missing scope:** Complete field-level portfolio inventory and enforcement are not proven.
- **external requirements:** {"authorityType": "privacy", "requirement": "Privacy authority must approve collection and use purposes.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/compliance](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/compliance) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/compliance](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/compliance) — unresolved missing path

## purpose_limitation — Purpose limitation
- **declared status:** declared_only
- **declared owners:** jawn_iee; jawn_qc; jawn_vita_efile_diy
- **groups:** privacy_security; compliance_audit
- **acceptance criteria:** Data access is denied when the principal purpose is not approved for the record and action.
- **declared missing scope:** Complete purpose enforcement and access-review evidence are not proven.
- **external requirements:** {"authorityType": "privacy", "requirement": "Responsible authorities must approve permitted purposes.", "status": "identified", "evidencePaths": []}
- **Source:** [governance/jawn-product-authorization-catalogs.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-authorization-catalogs.json) — path present; behavior not certified

## sensitive_data_segmentation — Sensitive-data segmentation
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc; jawn_vita_efile_diy
- **groups:** privacy_security; compliance_audit
- **acceptance criteria:** PII, FTI, and other sensitive records are segmented by authority, access, storage, export, and audit policy.
- **declared missing scope:** Complete cross-product segmentation and deployment proof are incomplete.
- **external requirements:** {"authorityType": "protected_data", "requirement": "Applicable PII, FTI, HIPAA, or other protected-data authorities must approve controls.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/compliance](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/compliance) — path present; behavior not certified
- **Source:** [ artifacts/jawn-vita-efile-diy/server/compliance](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-vita-efile-diy/server/compliance) — unresolved missing path

## privacy_preserving_analytics — Privacy-preserving analytics
- **declared status:** declared_only
- **declared owners:** jawn_iee; jawn_qc
- **groups:** privacy_security; analytics_kpi
- **acceptance criteria:** Aggregates prevent unauthorized re-identification and preserve documented suppression and access rules.
- **declared missing scope:** Production privacy-preserving analytics implementation is not proven.
- **external requirements:** {"authorityType": "privacy", "requirement": "Privacy authority must approve aggregate release and re-identification controls.", "status": "identified", "evidencePaths": []}
- **Source:** [governance/jawn-product-authorization-catalogs.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-authorization-catalogs.json) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api) — unresolved missing path

## access_review_and_recertification — Access review and recertification
- **declared status:** declared_only
- **declared owners:** jawn_iee; jawn_qc
- **groups:** identity_access; compliance_audit
- **acceptance criteria:** Owners periodically review access, record decisions, revoke stale access, and preserve evidence.
- **declared missing scope:** Operational recertification workflow is not proven.
- **Source:** [governance/jawn-product-authorization-catalogs.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-authorization-catalogs.json) — path present; behavior not certified
- **Source:** [ governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ governance/product-readiness.json) — unresolved missing path

## security_posture_monitoring — Security posture monitoring
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc
- **groups:** privacy_security; analytics_kpi
- **acceptance criteria:** Authorized security users can inspect current controls, exceptions, evidence age, and unresolved risk.
- **declared missing scope:** Complete portfolio and deployment telemetry are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/adminSecurityPosture.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/adminSecurityPosture.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-quality-control/source/security](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-quality-control/source/security) — unresolved missing path

## incident_evidence_and_investigation — Incident evidence and investigation
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc
- **groups:** privacy_security; compliance_audit
- **acceptance criteria:** Security incidents preserve actor, event, affected scope, evidence, containment, remediation, and notification decisions.
- **declared missing scope:** Complete incident workflow and independent response evidence are not proven.
- **external requirements:** {"authorityType": "incident_reporting", "requirement": "Applicable privacy and program authorities must approve incident response and reporting.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/compliance](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/compliance) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api) — unresolved missing path

## jurisdiction_onboarding — Jurisdiction onboarding
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** tenant_jurisdiction; program_administration
- **acceptance criteria:** An authorized administrator can onboard a jurisdiction with authority, programs, contacts, configuration, and readiness evidence.
- **declared missing scope:** End-to-end approval and staged activation are incomplete.
- **external requirements:** {"authorityType": "jurisdiction_authority", "requirement": "The jurisdiction must approve operation, data, policy, and accountable owners.", "status": "required", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/admin](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/admin) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes) — unresolved missing path

## tenant_onboarding — Tenant onboarding
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc; jawn_vita_efile_diy
- **groups:** tenant_jurisdiction; identity_access
- **acceptance criteria:** A tenant is created with isolated data, identities, policies, integrations, and accountable owner.
- **declared missing scope:** Complete cross-product tenant provisioning and recovery are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes) — path present; behavior not certified
- **Source:** [ governance/jawn-product-topology.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ governance/jawn-product-topology.json) — unresolved missing path

## program_configuration — Program configuration
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** program_administration; policy_authority
- **acceptance criteria:** Authorized administrators configure program scope, parameters, workflow, and effective dates without bypassing policy authority.
- **declared missing scope:** Complete approval and release binding are incomplete.
- **external requirements:** {"authorityType": "program_authority", "requirement": "Each program owner must approve configuration and effective dates.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes) — path present; behavior not certified

## office_and_service_area_configuration — Office and service-area configuration
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** tenant_jurisdiction; program_administration
- **acceptance criteria:** Service areas, offices, hours, languages, and assignment rules are configurable and audited.
- **declared missing scope:** Complete geographic and assignment validation are not proven.
- **external requirements:** {"authorityType": "jurisdiction_authority", "requirement": "Jurisdiction must approve service-area boundaries and accountable offices.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/admin/adminJurisdictions.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/admin/adminJurisdictions.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/admin](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/admin) — unresolved missing path

## staff_and_role_administration — Staff and role administration
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** tenant_jurisdiction; identity_access
- **acceptance criteria:** Authorized administrators provision, change, suspend, and review staff roles with separation-of-duties controls.
- **declared missing scope:** Complete lifecycle and recertification are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/admin](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/admin) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/admin](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/admin) — unresolved missing path

## partner_organization_administration — Partner-organization administration
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** tenant_jurisdiction; navigator_referrals
- **acceptance criteria:** Partners are onboarded, scoped, verified, suspended, and audited with permitted-use agreements.
- **declared missing scope:** Complete partner lifecycle and data-sharing controls are not proven.
- **external requirements:** {"authorityType": "partner_authorization", "requirement": "Partner and agency owners must approve relationship and data-use terms.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/partnerPortal.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/partnerPortal.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/partner](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/partner) — unresolved missing path

## feature_and_capability_configuration — Feature and capability configuration
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** tenant_jurisdiction; platform_operations
- **acceptance criteria:** Features are enabled by approved tenant, jurisdiction, role, and release configuration with history.
- **declared missing scope:** Complete staged activation and rollback are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/featureFlags.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/featureFlags.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/admin](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/admin) — unresolved missing path

## policy_release_assignment — Policy-release assignment
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** policy_authority; tenant_jurisdiction
- **acceptance criteria:** Each tenant and jurisdiction executes only an approved effective policy release assigned to it.
- **declared missing scope:** Approved release authority and runtime binding are incomplete.
- **external requirements:** {"authorityType": "policy_authority", "requirement": "The policy owner must approve release contents and assignment.", "status": "required", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/policyParams.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/policyParams.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-policy-reference/service/main.py](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-policy-reference/service/main.py) — unresolved missing path

## jurisdiction_specific_notices — Jurisdiction-specific notices
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** tenant_jurisdiction; notices_due_process
- **acceptance criteria:** Notices use jurisdiction-approved templates, language, deadlines, and delivery rules.
- **declared missing scope:** Complete jurisdiction template approval and coverage are not proven.
- **external requirements:** {"authorityType": "notice_authority", "requirement": "Each jurisdiction must approve required notice language and delivery.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/noticeGeneration.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/noticeGeneration.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages) — unresolved missing path

## language_and_accessibility_configuration — Language and accessibility configuration
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_mobile
- **groups:** accessibility_language; tenant_jurisdiction
- **acceptance criteria:** Jurisdictions configure supported languages, interpretation, accessible formats, and content review.
- **declared missing scope:** Complete language and accessibility coverage is not proven.
- **external requirements:** {"authorityType": "language_access", "requirement": "Jurisdiction language-access authorities must approve supported services.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/interpreter.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/interpreter.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/settings](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/settings) — unresolved missing path

## service_level_and_deadline_configuration — Service-level and deadline configuration
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** tenant_jurisdiction; platform_operations
- **acceptance criteria:** Approved service levels, deadlines, holidays, and escalation rules are effective-dated and enforced.
- **declared missing scope:** Complete jurisdiction deadline and escalation coverage are incomplete.
- **external requirements:** {"authorityType": "program_deadlines", "requirement": "Program authorities must approve deadlines and service-level rules.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/config.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/config.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/casework](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/casework) — unresolved missing path

## data_sharing_agreement_controls — Data-sharing agreement controls
- **declared status:** declared_only
- **declared owners:** jawn_iee; jawn_qc; jawn_vita_efile_diy
- **groups:** tenant_jurisdiction; privacy_security; interop_integrations
- **acceptance criteria:** Every external data exchange is bound to an approved agreement, fields, purpose, tenant, expiry, and audit record.
- **declared missing scope:** A complete operational agreement registry and enforcement workflow are not proven.
- **external requirements:** {"authorityType": "data_sharing", "requirement": "Each data owner must approve agreement and permitted use.", "status": "required", "evidencePaths": []}
- **Source:** [governance/jawn-product-authorization-catalogs.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-authorization-catalogs.json) — path present; behavior not certified
- **Source:** [ governance/jawn-product-topology.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ governance/jawn-product-topology.json) — unresolved missing path

## pilot_controls — Pilot controls
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc; jawn_vita_efile_diy
- **groups:** tenant_jurisdiction; platform_operations
- **acceptance criteria:** A pilot is limited to approved tenants, capabilities, data, users, duration, rollback, and evidence owners.
- **declared missing scope:** Complete runtime gating and rollback are not proven.
- **Source:** [governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/product-readiness.json) — path present; behavior not certified

## operational_readiness_certification — Operational readiness certification
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc; jawn_vita_efile_diy
- **groups:** tenant_jurisdiction; compliance_audit
- **acceptance criteria:** Owners certify controls, evidence, unresolved blockers, external dependencies, and operating responsibility for a defined release.
- **declared missing scope:** No product is currently certified production-ready.
- **Source:** [governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/product-readiness.json) — path present; behavior not certified

## delegated_administration — Delegated administration
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** tenant_jurisdiction; identity_access
- **acceptance criteria:** Delegated administrators can manage only assigned configuration and cannot elevate beyond delegated scope.
- **declared missing scope:** Complete runtime delegation and recertification are not proven.
- **Source:** [governance/jawn-product-authorization-catalogs.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-authorization-catalogs.json) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages/admin](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages/admin) — unresolved missing path

## configuration_history_and_approval — Configuration history and approval
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** tenant_jurisdiction; compliance_audit
- **acceptance criteria:** Configuration changes record before/after values, actor, approval, effective date, and rollback path.
- **declared missing scope:** Complete configuration approval and rollback evidence are not proven.
- **Source:** [artifacts/jawn-iee/source/api/routes/config.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/config.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/db](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/db) — unresolved missing path

## multi_jurisdiction_comparison — Multi-jurisdiction comparison
- **declared status:** declared_only
- **declared owners:** jawn_policy_reference; jawn_iee
- **groups:** tenant_jurisdiction; policy_authority; analytics_kpi
- **acceptance criteria:** Authorized users can compare effective policies, configurations, outcomes, and limitations across jurisdictions.
- **declared missing scope:** Complete normalized cross-jurisdiction dataset and comparison service are not proven.
- **external requirements:** {"authorityType": "jurisdiction_policy", "requirement": "Participating jurisdictions must approve comparative publication and data use.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-policy-reference/source/App.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-policy-reference/source/App.tsx) — path present; behavior not certified

## standards_based_api_publication — Standards-based API publication
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_architecture_review
- **groups:** interop_integrations; architecture_design
- **acceptance criteria:** Published API contracts are generated, validated, versioned, and consumable by authorized clients.
- **declared missing scope:** Complete lifecycle ownership and consumer compatibility evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/contracts/openapi.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/contracts/openapi.json) — path present; behavior not certified

## partner_apis — Partner APIs
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc; jawn_vita_efile_diy
- **groups:** interop_integrations
- **acceptance criteria:** Authorized partners can invoke versioned APIs with tenant, scope, audit, and failure controls.
- **declared missing scope:** Complete partner onboarding, contract compatibility, and production consumer evidence are incomplete.
- **external requirements:** {"authorityType": "partner_data_sharing", "requirement": "Each partner must have an approved permitted-use agreement.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/partnerPortal.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/partnerPortal.routes.ts) — path present; behavior not certified

## government_data_source_verification — Government data-source verification
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** interop_integrations; compliance_audit
- **acceptance criteria:** External government data is authenticated, provenance-bound, freshness-checked, and reconciled before use.
- **declared missing scope:** Live source authority, freshness evidence, and end-to-end reconciliation are incomplete.
- **external requirements:** {"authorityType": "government_data_agreement", "requirement": "Each source requires an approved agency data agreement.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/integrations](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/integrations) — path present; behavior not certified

## income_and_employment_verification — Income and employment verification
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** interop_integrations; eligibility_determination
- **acceptance criteria:** Income and employment responses are linked to the correct household, purpose, source, timestamp, and decision.
- **declared missing scope:** Production source credentials, permitted use, and error reconciliation are not proven.
- **external requirements:** {"authorityType": "income_verification", "requirement": "Source agencies or vendors must authorize access and use.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/integrations](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/integrations) — path present; behavior not certified

## identity_verification_services — Identity-verification services
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** interop_integrations; identity_access
- **acceptance criteria:** Identity-service responses are protected, scoped, recorded, and never treated as proof beyond their approved assurance level.
- **declared missing scope:** External identity provider authority and production assurance mapping are incomplete.
- **external requirements:** {"authorityType": "identity_provider", "requirement": "Identity providers and agencies must approve assurance and permitted use.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/integrations](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/integrations) — path present; behavior not certified

## address_and_residency_verification — Address and residency verification
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** interop_integrations; eligibility_determination
- **acceptance criteria:** Address and residency results are source-attributed, time-bound, reviewable, and linked to the household.
- **declared missing scope:** Complete authoritative source coverage and dispute handling are incomplete.
- **external requirements:** {"authorityType": "residency_source", "requirement": "The responsible program authority must approve residency evidence sources.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/integrations](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/integrations) — path present; behavior not certified

## vital_record_and_household_verification — Vital-record and household verification
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** interop_integrations; households_cases
- **acceptance criteria:** Vital and household responses are consent- or authority-bound and produce an auditable verification outcome.
- **declared missing scope:** No complete production vital-record contract and reconciliation evidence is proven.
- **external requirements:** {"authorityType": "vital_records", "requirement": "Vital-record authorities must approve access and permitted use.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/integrations](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/integrations) — path present; behavior not certified

## asset_and_resource_verification — Asset and resource verification
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** interop_integrations; eligibility_determination
- **acceptance criteria:** Asset and resource evidence is source-bound, current, protected, and incorporated only by approved policy rules.
- **declared missing scope:** Production source agreements and complete program rule coverage are incomplete.
- **external requirements:** {"authorityType": "asset_verification", "requirement": "Each asset source requires an approved legal and program-use basis.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/integrations](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/integrations) — path present; behavior not certified

## tax_data_exchange — Tax data exchange
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_vita_efile_diy
- **groups:** interop_integrations; tax_filing
- **acceptance criteria:** Tax data exchange is consent-bound, purpose-limited, encrypted, reconciled, and auditable.
- **declared missing scope:** Production tax-data authority and complete exchange contracts are not proven.
- **external requirements:** {"authorityType": "tax_data", "requirement": "Tax authorities must authorize data exchange and FTI handling.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/taxCrossEnrollment.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/taxCrossEnrollment.routes.ts) — path present; behavior not certified

## health_program_exchange — Health-program exchange
- **declared status:** declared_only
- **declared owners:** jawn_iee
- **groups:** interop_integrations; cross_enrollment
- **acceptance criteria:** Authorized health-program exchange produces a contract-tested, consented, reconciled service outcome.
- **declared missing scope:** No qualifying current runtime health-program exchange was proven in this inventory pass.
- **external requirements:** {"authorityType": "health_data", "requirement": "Health-program authorities must approve exchange, privacy, and permitted use.", "status": "required", "evidencePaths": []}
- **Source:** [governance/jawn-product-topology.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-topology.json) — path present; behavior not certified

## ebt_and_benefit_delivery_integration — EBT and benefit-delivery integration
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** interop_integrations; benefit_delivery
- **acceptance criteria:** Issuer instructions and status responses are authenticated, idempotent, reconciled, and visible at the permitted scope.
- **declared missing scope:** Production EBT issuer integration and settlement evidence are incomplete.
- **external requirements:** {"authorityType": "ebt_issuer", "requirement": "The EBT issuer and program authority must authorize interfaces and claims.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/ebtTheftClaim.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/ebtTheftClaim.routes.ts) — path present; behavior not certified

## document_and_object_storage — Document and object storage
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_vita_efile_diy
- **groups:** interop_integrations; document_intelligence
- **acceptance criteria:** Objects are stored with tenant, case, sensitivity, retention, integrity, and access metadata.
- **declared missing scope:** Complete cross-product storage authority and disaster-recovery evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/documents](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/documents) — path present; behavior not certified

## email_sms_voice_and_push_providers — Email, SMS, voice, and push providers
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** interop_integrations; outreach_omnichannel
- **acceptance criteria:** Provider delivery, failure, consent, retry, and audit events reconcile to the resident communication record.
- **declared missing scope:** Complete provider coverage and delivery reconciliation are incomplete.
- **Source:** [artifacts/jawn-iee/source/communications](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/communications) — path present; behavior not certified

## electronic_signature_services — Electronic-signature services
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_vita_efile_diy
- **groups:** interop_integrations; compliance_audit
- **acceptance criteria:** Signature requests and results bind signer, purpose, document digest, timestamp, revocation, and audit evidence.
- **declared missing scope:** External signature-provider integration and jurisdiction-specific acceptance are incomplete.
- **external requirements:** {"authorityType": "electronic_signature", "requirement": "Each program must approve electronic-signature methods.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/signature.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/signature.routes.ts) — path present; behavior not certified

## irs_and_tax_system_integration — IRS and tax-system integration
- **declared status:** partial_runtime
- **declared owners:** jawn_vita_efile_diy; jawn_iee
- **groups:** interop_integrations; tax_filing; efile
- **acceptance criteria:** Tax transmissions, acknowledgements, rejects, corrections, credentials, and audit records reconcile end to end.
- **declared missing scope:** Production IRS credentials, endpoint, EFIN, and acceptance are not proven.
- **external requirements:** {"authorityType": "irs_mef", "requirement": "IRS MeF authorization and transmitter credentials are required.", "status": "required", "evidencePaths": []}
- **Source:** [artifacts/jawn-vita-efile-diy/server/filing/mefTransmission.service.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-vita-efile-diy/server/filing/mefTransmission.service.ts) — path present; behavior not certified

## community_resource_platforms — Community-resource platforms
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** interop_integrations; navigator_referrals
- **acceptance criteria:** Community resources synchronize with source, freshness, consent, referral, and outcome metadata.
- **declared missing scope:** Provider-network contracts and closed-loop synchronization are incomplete.
- **external requirements:** {"authorityType": "provider_network", "requirement": "Providers must authorize directory and referral data use.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/communityReferrals.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/communityReferrals.routes.ts) — path present; behavior not certified

## event_and_webhook_exchange — Event and webhook exchange
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc; jawn_vita_efile_diy
- **groups:** interop_integrations
- **acceptance criteria:** Events are authenticated, versioned, idempotent, replayable, and observable across producer and consumer boundaries.
- **declared missing scope:** Complete event registry, replay controls, and consumer evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/integrations.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/integrations.routes.ts) — path present; behavior not certified

## bulk_file_exchange — Bulk file exchange
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** interop_integrations
- **acceptance criteria:** Bulk files are encrypted, schema-validated, virus-checked, reconciled, retained, and independently auditable.
- **declared missing scope:** A complete operational bulk-file pipeline is not proven.
- **external requirements:** {"authorityType": "bulk_data_exchange", "requirement": "Each receiving authority must approve file format and transfer controls.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/externalIntegration.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/externalIntegration.routes.ts) — path present; behavior not certified

## integration_monitoring_and_reconciliation — Integration monitoring and reconciliation
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** interop_integrations; analytics_kpi
- **acceptance criteria:** Every integration exposes health, latency, failure, retry, reconciliation, and unresolved-item evidence.
- **declared missing scope:** Portfolio-wide monitoring and authoritative reconciliation reports are incomplete.
- **Source:** [artifacts/jawn-iee/source/integrations](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/integrations) — path present; behavior not certified

## data_agreement_and_permitted_use_enforcement — Data-agreement and permitted-use enforcement
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** interop_integrations; privacy_security; compliance_audit
- **acceptance criteria:** Every external data access is denied unless an effective agreement, purpose, scope, and retention rule are present.
- **declared missing scope:** Complete agreement registry binding and expiry enforcement are incomplete.
- **external requirements:** {"authorityType": "data_sharing", "requirement": "Data owners must approve purpose, scope, retention, and permitted use.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/compliance](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/compliance) — path present; behavior not certified

## public_program_information — Public program information
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_policy_reference
- **groups:** public_discovery; research_transparency
- **acceptance criteria:** The public can retrieve current program information with source, effective-date, and limitation metadata.
- **declared missing scope:** Complete jurisdiction coverage and publication approval are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/transparency.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/transparency.routes.ts) — path present; behavior not certified

## public_policy_and_rule_publication — Public policy and rule publication
- **declared status:** partial_runtime
- **declared owners:** jawn_policy_reference; jawn_portal
- **groups:** policy_authority; research_transparency
- **acceptance criteria:** Approved policy and rule versions are published with effective dates, citations, and revision history.
- **declared missing scope:** Authoritative release approval and complete rule coverage are incomplete.
- **external requirements:** {"authorityType": "policy_publication", "requirement": "Policy owners must approve public publication.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-policy-reference/source/App.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-policy-reference/source/App.tsx) — path present; behavior not certified

## source_and_citation_visibility — Source and citation visibility
- **declared status:** partial_runtime
- **declared owners:** jawn_policy_reference; jawn_portal
- **groups:** policy_authority; research_transparency
- **acceptance criteria:** Published claims expose stable primary-source citations and locators that reviewers can inspect.
- **declared missing scope:** Citation completeness and source validation are incomplete.
- **Source:** [artifacts/jawn-policy-reference/source/App.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-policy-reference/source/App.tsx) — path present; behavior not certified

## decision_explainability — Decision explainability
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** eligibility_determination; research_transparency
- **acceptance criteria:** A permitted recipient can inspect the facts, rule version, calculation, and reason supporting a decision.
- **declared missing scope:** Complete cross-program explanation and public-safe redaction are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/eligibilityDeterminations.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/eligibilityDeterminations.routes.ts) — path present; behavior not certified

## public_performance_measures — Public performance measures
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** research_transparency; analytics_kpi
- **acceptance criteria:** Public measures have defined numerators, denominators, periods, suppression rules, and revision history.
- **declared missing scope:** Public methodology approval and complete measure coverage are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## processing_time_reporting — Processing-time reporting
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** research_transparency; analytics_kpi
- **acceptance criteria:** Processing times are calculated from documented lifecycle events and published with cohort and limitation context.
- **declared missing scope:** End-to-end event completeness and public validation are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## access_and_language_equity_reporting — Access and language-equity reporting
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** research_transparency; accessibility_language
- **acceptance criteria:** Access measures can be disaggregated safely by language and channel without exposing protected individuals.
- **declared missing scope:** Equity definitions, suppression review, and complete data coverage are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## error_rate_reporting — Error-rate reporting
- **declared status:** partial_runtime
- **declared owners:** jawn_qc; jawn_iee
- **groups:** research_transparency; quality_control
- **acceptance criteria:** Published error rates identify population, sampling, classification, confidence, and correction status.
- **declared missing scope:** Statistical validation and public publication controls are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## appeal_and_reversal_reporting — Appeal and reversal reporting
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc
- **groups:** research_transparency; hearings_appeals
- **acceptance criteria:** Appeal and reversal outcomes are linked to decisions, remedies, periods, and safe aggregate publication.
- **declared missing scope:** Complete appeal population and publication methodology are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/research.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/research.routes.ts) — path present; behavior not certified

## corrective_action_transparency — Corrective-action transparency
- **declared status:** partial_runtime
- **declared owners:** jawn_qc; jawn_portal
- **groups:** research_transparency; quality_control
- **acceptance criteria:** Corrective actions expose owner, deadline, status, validation, and closure evidence at an approved public scope.
- **declared missing scope:** Public redaction and closure validation are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## program_coverage_reporting — Program coverage reporting
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** research_transparency; program_administration
- **acceptance criteria:** Coverage reports identify included programs, jurisdictions, populations, exclusions, and reporting period.
- **declared missing scope:** Authoritative denominator and jurisdiction completeness are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/analytics.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/analytics.routes.ts) — path present; behavior not certified

## publication_and_revision_history — Publication and revision history
- **declared status:** partial_runtime
- **declared owners:** jawn_policy_reference; jawn_portal
- **groups:** research_transparency; compliance_audit
- **acceptance criteria:** Every public artifact records version, publication actor, effective time, supersession, and immutable history.
- **declared missing scope:** Independent publication audit evidence is incomplete.
- **Source:** [artifacts/jawn-policy-reference/source/App.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-policy-reference/source/App.tsx) — path present; behavior not certified

## machine_readable_public_data — Machine-readable public data
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_iee
- **groups:** research_transparency; interop_integrations
- **acceptance criteria:** Approved aggregate public datasets expose documented schemas, versions, provenance, and safe access controls.
- **declared missing scope:** Dataset governance and complete export contracts are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/transparency.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/transparency.routes.ts) — path present; behavior not certified

## research_safe_aggregate_data — Research-safe aggregate data
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** research_transparency; privacy_security
- **acceptance criteria:** Research extracts enforce aggregation, minimization, disclosure review, provenance, and permitted-use controls.
- **declared missing scope:** Disclosure-risk testing and external researcher governance are incomplete.
- **external requirements:** {"authorityType": "research_data", "requirement": "Data owners must approve research use and disclosure controls.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/research.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/research.routes.ts) — path present; behavior not certified

## public_accessibility_statements — Public accessibility statements
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_canvas
- **groups:** research_transparency; accessibility_language
- **acceptance criteria:** Public accessibility statements identify supported standards, known barriers, contact path, and remediation status.
- **declared missing scope:** Independent conformance assessment is incomplete.
- **Source:** [artifacts/jawn-benefits-portal/source/pages/transparency](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-portal/source/pages/transparency) — path present; behavior not certified

## known_limitation_disclosure — Known-limitation disclosure
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_policy_reference
- **groups:** research_transparency; compliance_audit
- **acceptance criteria:** Public claims disclose data gaps, scope limits, stale sources, unsupported journeys, and correction plans.
- **declared missing scope:** Complete limitation inventory and owner approval are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/transparency.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/transparency.routes.ts) — path present; behavior not certified

## reproducible_public_evidence_packages — Reproducible public evidence packages
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_architecture_review
- **groups:** research_transparency; compliance_audit
- **acceptance criteria:** A public package reproduces its reported measures from versioned inputs, methods, citations, and integrity evidence.
- **declared missing scope:** End-to-end reproducibility and publication review are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/transparency.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/transparency.routes.ts) — path present; behavior not certified

## software_catalog — Software catalog
- **declared status:** partial_runtime
- **declared owners:** jawn_architecture_review
- **groups:** architecture_design
- **acceptance criteria:** Owners can discover every current product and service with source-linked evidence.
- **declared missing scope:** Catalog ingestion and freshness enforcement remain incomplete.
- **Source:** [artifacts/jawn-architecture-review/server/review-catalog.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-architecture-review/server/review-catalog.ts) — path present; behavior not certified

## product_and_service_ownership — Product and service ownership
- **declared status:** partial_runtime
- **declared owners:** jawn_architecture_review
- **groups:** architecture_design
- **acceptance criteria:** Each cataloged product and service has one accountable owner and an auditable ownership change.
- **declared missing scope:** Ownership is not yet enforced by an operational catalog workflow.
- **Source:** [governance/jawn-product-topology.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-topology.json) — path present; behavior not certified

## api_catalog — API catalog
- **declared status:** partial_runtime
- **declared owners:** jawn_architecture_review; jawn_iee
- **groups:** architecture_design; interop_integrations
- **acceptance criteria:** Published APIs expose current contracts, owners, versions, and consumers.
- **declared missing scope:** Portfolio-wide automated API ingestion and freshness are incomplete.
- **Source:** [artifacts/jawn-architecture-review/server/index.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-architecture-review/server/index.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/contracts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/contracts) — unresolved missing path

## database_and_data_store_inventory — Database and data-store inventory
- **declared status:** partial_runtime
- **declared owners:** jawn_architecture_review
- **groups:** architecture_design; tenant_jurisdiction
- **acceptance criteria:** Every product data store has an owner, authority domain, migration identity, and evidence link.
- **declared missing scope:** Inventory is governance-backed rather than continuously discovered.
- **Source:** [governance/jawn-product-topology.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-topology.json) — path present; behavior not certified
- **Source:** [ governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ governance/product-readiness.json) — unresolved missing path

## dependency_mapping — Dependency mapping
- **declared status:** partial_runtime
- **declared owners:** jawn_architecture_review
- **groups:** architecture_design
- **acceptance criteria:** Product, service, API, and data dependencies are queryable and source-linked.
- **declared missing scope:** Live dependency ingestion and drift alerts are incomplete.
- **Source:** [artifacts/jawn-architecture-review/server/review-catalog.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-architecture-review/server/review-catalog.ts) — path present; behavior not certified

## capability_to_implementation_mapping — Capability-to-implementation mapping
- **declared status:** unassessed
- **declared owners:** jawn_architecture_review
- **groups:** architecture_design
- **acceptance criteria:** Each capability maps to evidence, owner, service, data authority, and acceptance criteria.
- **declared missing scope:** The catalog is being populated and does not yet cover every source label.

## architecture_decision_records — Architecture decision records
- **declared status:** partial_runtime
- **declared owners:** jawn_architecture_review
- **groups:** architecture_design
- **acceptance criteria:** Architecture decisions preserve context, alternatives, decision, owner, and supersession history.
- **declared missing scope:** A complete review and supersession workflow is incomplete.
- **Source:** [governance/jawn-product-topology.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-topology.json) — path present; behavior not certified

## architecture_review_workflow — Architecture review workflow
- **declared status:** partial_runtime
- **declared owners:** jawn_architecture_review
- **groups:** architecture_design
- **acceptance criteria:** Reviewers can submit, assess, decide, and audit architecture reviews.
- **declared missing scope:** Write workflow, approval gates, and durable review persistence are incomplete.
- **Source:** [artifacts/jawn-architecture-review/source/App.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-architecture-review/source/App.tsx) — path present; behavior not certified
- **Source:** [ artifacts/jawn-architecture-review/server/index.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-architecture-review/server/index.ts) — unresolved missing path

## standards_and_scorecards — Standards and scorecards
- **declared status:** declared_only
- **declared owners:** jawn_architecture_review
- **groups:** architecture_design; analytics_kpi
- **acceptance criteria:** Products receive reproducible standards scores from current evidence.
- **declared missing scope:** A runtime scorecard evaluator and owner workflow are not proven.
- **Source:** [governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/product-readiness.json) — path present; behavior not certified

## security_and_privacy_evidence — Security and privacy evidence
- **declared status:** partial_runtime
- **declared owners:** jawn_architecture_review; jawn_iee
- **groups:** architecture_design; privacy_security
- **acceptance criteria:** Security and privacy claims link to current controls, tests, and unresolved limitations.
- **declared missing scope:** Evidence freshness and independent review are incomplete.
- **Source:** [governance/jawn-product-authorization-catalogs.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-authorization-catalogs.json) — path present; behavior not certified
- **Source:** [ governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ governance/product-readiness.json) — unresolved missing path

## runtime_health — Runtime health
- **declared status:** partial_runtime
- **declared owners:** jawn_architecture_review; jawn_iee
- **groups:** platform_operations; architecture_design
- **acceptance criteria:** Each running service reports dependency-aware health and readiness without exposing secrets.
- **declared missing scope:** Portfolio-wide health ingestion and operational proof are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/health.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/health.routes.ts) — path present; behavior not certified

## metrics_traces_and_logs — Metrics, traces, and logs
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_architecture_review
- **groups:** platform_operations; analytics_kpi
- **acceptance criteria:** Authorized operators can correlate request, metric, trace, and audit evidence.
- **declared missing scope:** Unified telemetry and retention policy are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/infrastructure](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/infrastructure) — path present; behavior not certified

## release_evidence — Release evidence
- **declared status:** partial_runtime
- **declared owners:** jawn_architecture_review
- **groups:** architecture_design; compliance_audit
- **acceptance criteria:** A release binds exact artifacts, checks, evidence, limitations, and reviewers.
- **declared missing scope:** Complete cross-product release packages are incomplete.
- **Source:** [governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/product-readiness.json) — path present; behavior not certified

## deployment_readiness — Deployment readiness
- **declared status:** declared_only
- **declared owners:** jawn_architecture_review
- **groups:** architecture_design; platform_operations
- **acceptance criteria:** Readiness status remains unverified unless required dependencies and evidence have been evaluated.
- **declared missing scope:** The staged-launch readiness evaluator has been removed; no product currently has full production readiness evidence.
- **Source:** [governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/product-readiness.json) — path present; behavior not certified

## incident_and_recovery_records — Incident and recovery records
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_architecture_review
- **groups:** platform_operations; compliance_audit
- **acceptance criteria:** Incidents, decisions, recovery actions, and residual risk are reconstructable.
- **declared missing scope:** Portfolio-wide incident and recovery workflow is incomplete.
- **Source:** [artifacts/jawn-iee/source/api/infrastructure](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/infrastructure) — path present; behavior not certified
- **Source:** [ governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ governance/product-readiness.json) — unresolved missing path

## business_continuity_evidence — Business-continuity evidence
- **declared status:** declared_only
- **declared owners:** jawn_architecture_review
- **groups:** platform_operations; architecture_design
- **acceptance criteria:** Each critical service has exercised continuity objectives and evidence.
- **declared missing scope:** Exercised continuity evidence is not proven.
- **Source:** [governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/product-readiness.json) — path present; behavior not certified

## contract_compatibility — Contract compatibility
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_architecture_review
- **groups:** interop_integrations; architecture_design
- **acceptance criteria:** Provider and consumer contract changes are checked for compatibility before release.
- **declared missing scope:** All product contracts are not yet represented in one compatibility workflow.
- **Source:** [governance/jawn-product-topology.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-topology.json) — path present; behavior not certified
- **Source:** [ scripts/ci/check-shared-source-boundaries.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ scripts/ci/check-shared-source-boundaries.ts) — unresolved missing path

## technical_debt_and_exception_management — Technical-debt and exception management
- **declared status:** partial_runtime
- **declared owners:** jawn_architecture_review
- **groups:** architecture_design; compliance_audit
- **acceptance criteria:** Exceptions record risk, owner, expiry, mitigation, and approval.
- **declared missing scope:** A complete operational exception lifecycle is not proven.
- **Source:** [governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/product-readiness.json) — path present; behavior not certified

## portability_verification — Portability verification
- **declared status:** partial_runtime
- **declared owners:** jawn_architecture_review
- **groups:** architecture_design; platform_operations
- **acceptance criteria:** Products can be checked for runtime and data portability without hidden workspace coupling.
- **declared missing scope:** Full independent deployment rehearsal remains incomplete.
- **Source:** [scripts/source/check-portability.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/scripts/source/check-portability.ts) — path present; behavior not certified

## lifecycle_and_decommissioning_governance — Lifecycle and decommissioning governance
- **declared status:** declared_only
- **declared owners:** jawn_architecture_review
- **groups:** architecture_design
- **acceptance criteria:** Products and capabilities have lifecycle states, retention, migration, and decommission decisions.
- **declared missing scope:** Operational decommission workflow is not proven.
- **Source:** [governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/product-readiness.json) — path present; behavior not certified

## shared_design_tokens — Shared design tokens
- **declared status:** partial_runtime
- **declared owners:** jawn_canvas; jawn_portal
- **groups:** architecture_design; accessibility_language
- **acceptance criteria:** Shared tokens render consistently across supported products and have documented ownership.
- **declared missing scope:** Token publication, export, and cross-product conformance are incomplete.
- **Source:** [artifacts/jawn-canvas/source/index.css](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-canvas/source/index.css) — path present; behavior not certified

## reusable_component_library — Reusable component library
- **declared status:** partial_runtime
- **declared owners:** jawn_canvas; jawn_portal
- **groups:** architecture_design
- **acceptance criteria:** Components are discoverable, versioned, accessible, and reusable in product builds.
- **declared missing scope:** Versioned publication and complete documentation are incomplete.
- **Source:** [artifacts/jawn-canvas/source/components](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-canvas/source/components) — path present; behavior not certified

## component_states_and_variants — Component states and variants
- **declared status:** partial_runtime
- **declared owners:** jawn_canvas
- **groups:** architecture_design
- **acceptance criteria:** Each component exposes tested states, variants, error states, and loading states.
- **declared missing scope:** Systematic controls and state-test metadata are incomplete.
- **Source:** [artifacts/jawn-canvas/source/components](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-canvas/source/components) — path present; behavior not certified
- **Source:** [ artifacts/jawn-canvas/source/PreviewRenderer.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-canvas/source/PreviewRenderer.tsx) — unresolved missing path

## responsive_previews — Responsive previews
- **declared status:** partial_runtime
- **declared owners:** jawn_canvas
- **groups:** architecture_design
- **acceptance criteria:** Components can be inspected at supported viewport and device profiles.
- **declared missing scope:** Selectable viewport profiles and comparison evidence are incomplete.
- **Source:** [artifacts/jawn-canvas/source/hooks/use-mobile.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-canvas/source/hooks/use-mobile.tsx) — path present; behavior not certified

## interaction_scenarios — Interaction scenarios
- **declared status:** partial_runtime
- **declared owners:** jawn_canvas
- **groups:** architecture_design
- **acceptance criteria:** Representative interactions are executable and produce reviewable results.
- **declared missing scope:** Scenario metadata and recorded interaction tests are incomplete.
- **Source:** [artifacts/jawn-canvas/source/PreviewRenderer.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-canvas/source/PreviewRenderer.tsx) — path present; behavior not certified

## accessibility_testing — Accessibility testing
- **declared status:** declared_only
- **declared owners:** jawn_canvas; jawn_portal
- **groups:** accessibility_language; architecture_design
- **acceptance criteria:** All supported journeys pass automated and manual accessibility checks.
- **declared missing scope:** Portfolio-wide automated and assistive-technology evidence is not proven.
- **external requirements:** {"authorityType": "accessibility", "requirement": "Applicable accessibility standards and agency requirements must be approved.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-canvas/source/index.css](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-canvas/source/index.css) — path present; behavior not certified

## keyboard_navigation_verification — Keyboard-navigation verification
- **declared status:** declared_only
- **declared owners:** jawn_canvas; jawn_portal
- **groups:** accessibility_language
- **acceptance criteria:** All interactive component and product journeys are keyboard operable with visible focus.
- **declared missing scope:** No complete keyboard regression suite is proven.
- **Source:** [artifacts/jawn-canvas/source/components](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-canvas/source/components) — path present; behavior not certified

## screen_reader_guidance — Screen-reader guidance
- **declared status:** declared_only
- **declared owners:** jawn_canvas; jawn_portal
- **groups:** accessibility_language; plain_language
- **acceptance criteria:** Components and journeys expose correct names, roles, states, and announcements.
- **declared missing scope:** Screen-reader guidance and manual evidence are incomplete.
- **Source:** [artifacts/jawn-canvas/source/components](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-canvas/source/components) — path present; behavior not certified

## plain_language_content_standards — Plain-language content standards
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_canvas
- **groups:** plain_language; architecture_design
- **acceptance criteria:** User-facing content is checked against approved plain-language terminology and comprehension criteria.
- **declared missing scope:** Complete content governance and UX review are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/plainLanguage.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/plainLanguage.routes.ts) — path present; behavior not certified

## multilingual_content_management — Multilingual content management
- **declared status:** partial_runtime
- **declared owners:** jawn_portal; jawn_iee
- **groups:** accessibility_language; plain_language
- **acceptance criteria:** Supported content has translated, versioned, accessible, and effective-date-bound variants.
- **declared missing scope:** Translation lifecycle and complete language coverage are incomplete.
- **external requirements:** {"authorityType": "language_access", "requirement": "Jurisdiction authorities must approve supported languages and translation requirements.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/interpreter.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/interpreter.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-portal/source/pages](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-portal/source/pages) — unresolved missing path

## visual_regression_testing — Visual regression testing
- **declared status:** partial_runtime
- **declared owners:** jawn_canvas
- **groups:** architecture_design
- **acceptance criteria:** Approved component and journey baselines detect visual regressions across supported viewports.
- **declared missing scope:** Screenshot baselines, diffs, and approval gates are not implemented.
- **Source:** [artifacts/jawn-canvas/source/PreviewRenderer.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-canvas/source/PreviewRenderer.tsx) — path present; behavior not certified

## design_review_and_approval — Design review and approval
- **declared status:** declared_only
- **declared owners:** jawn_canvas; jawn_architecture_review
- **groups:** architecture_design
- **acceptance criteria:** Design changes have review evidence, approver, scope, and release linkage.
- **declared missing scope:** Operational review persistence and approval workflow are incomplete.
- **Source:** [governance/jawn-product-topology.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/jawn-product-topology.json) — path present; behavior not certified

## component_documentation — Component documentation
- **declared status:** partial_runtime
- **declared owners:** jawn_canvas
- **groups:** architecture_design
- **acceptance criteria:** Each reusable component documents usage, states, accessibility, and version.
- **declared missing scope:** Complete design-system documentation is not proven.
- **Source:** [artifacts/jawn-canvas/source/Gallery.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-canvas/source/Gallery.tsx) — path present; behavior not certified

## designer_developer_handoff — Designer/developer handoff
- **declared status:** declared_only
- **declared owners:** jawn_canvas
- **groups:** architecture_design
- **acceptance criteria:** Reviewers can inspect component implementation, dimensions, tokens, and approved design references.
- **declared missing scope:** Inspection and handoff metadata are not implemented.
- **Source:** [artifacts/jawn-canvas/source/PreviewRenderer.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-canvas/source/PreviewRenderer.tsx) — path present; behavior not certified

## prototype_and_usability_review — Prototype and usability review
- **declared status:** partial_runtime
- **declared owners:** jawn_canvas; jawn_portal
- **groups:** architecture_design
- **acceptance criteria:** Prototypes can be reviewed against representative user tasks and findings are retained.
- **declared missing scope:** Usability study workflow and finding persistence are incomplete.
- **Source:** [artifacts/jawn-canvas/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-canvas/source) — path present; behavior not certified

## production_implementation_comparison — Production implementation comparison
- **declared status:** unassessed
- **declared owners:** jawn_canvas; jawn_architecture_review
- **groups:** architecture_design
- **acceptance criteria:** Approved designs can be compared to production implementation with documented variances.
- **declared missing scope:** Automated comparison and review evidence are not proven.

## interface_release_evidence — Interface release evidence
- **declared status:** declared_only
- **declared owners:** jawn_canvas; jawn_architecture_review
- **groups:** architecture_design
- **acceptance criteria:** Interface releases bind component versions, visual evidence, accessibility results, and approvers.
- **declared missing scope:** Complete release evidence package is not proven.
- **Source:** [governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/product-readiness.json) — path present; behavior not certified

## audience_specific_design_patterns — Audience-specific design patterns
- **declared status:** partial_runtime
- **declared owners:** jawn_canvas; jawn_portal
- **groups:** architecture_design; accessibility_language
- **acceptance criteria:** Resident, worker, partner, and admin patterns preserve audience-specific accessibility and authorization needs.
- **declared missing scope:** Cross-product pattern governance is incomplete.
- **Source:** [artifacts/jawn-benefits-portal/source/components](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-portal/source/components) — path present; behavior not certified
- **Source:** [ artifacts/jawn-canvas/source/components](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-canvas/source/components) — unresolved missing path

## low_connectivity_and_device_testing — Low-connectivity and device testing
- **declared status:** partial_runtime
- **declared owners:** jawn_mobile; jawn_canvas
- **groups:** mobile_channel; architecture_design
- **acceptance criteria:** Supported devices and low-connectivity states preserve safe recovery and prevent data loss.
- **declared missing scope:** Device matrix and durable offline test evidence are incomplete.
- **Source:** [artifacts/jawn-benefits-mobile/source/hooks/useOffline.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-benefits-mobile/source/hooks/useOffline.ts) — path present; behavior not certified

## service_health_and_readiness — Service health and readiness
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_architecture_review
- **groups:** platform_operations
- **acceptance criteria:** Services expose dependency-aware health and readiness with safe failure states.
- **declared missing scope:** All eight products are not covered by one operational health contract.
- **Source:** [artifacts/jawn-iee/source/api/routes/health.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/health.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/infrastructure/healthCheck.service.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/infrastructure/healthCheck.service.ts) — unresolved missing path

## configuration_management — Configuration management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_architecture_review
- **groups:** platform_operations; tenant_jurisdiction
- **acceptance criteria:** Configuration is validated, scoped, audited, and cannot silently widen authority.
- **declared missing scope:** Portfolio-wide configuration governance is incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/config.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/config.routes.ts) — path present; behavior not certified

## feature_release_controls — Feature-release controls
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** platform_operations
- **acceptance criteria:** Features can be staged, scoped, audited, disabled, and safely restored.
- **declared missing scope:** Cross-product release control and approval are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/featureFlags.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/featureFlags.routes.ts) — path present; behavior not certified

## migration_management — Migration management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** platform_operations
- **acceptance criteria:** Migrations are ordered, repeatable, audited, reversible where possible, and bound to release evidence.
- **declared missing scope:** Portfolio-wide migration rehearsal is incomplete.
- **Source:** [artifacts/jawn-iee/source/api/db/lifecycle](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/db/lifecycle) — path present; behavior not certified

## backup_and_recovery — Backup and recovery
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_architecture_review
- **groups:** platform_operations; compliance_audit
- **acceptance criteria:** Authorized operators can restore each critical data authority and verify integrity.
- **declared missing scope:** Complete exercised backup and restoration evidence is not proven.
- **Source:** [artifacts/jawn-iee/source/api/db/lifecycle](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/db/lifecycle) — path present; behavior not certified
- **Source:** [ governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ governance/product-readiness.json) — unresolved missing path

## disaster_recovery — Disaster recovery
- **declared status:** declared_only
- **declared owners:** jawn_architecture_review
- **groups:** platform_operations
- **acceptance criteria:** Each critical product has tested recovery objectives, runbooks, dependencies, and evidence.
- **declared missing scope:** No complete portfolio disaster-recovery exercise is evidenced.
- **Source:** [governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/product-readiness.json) — path present; behavior not certified

## continuity_of_government_operations — Continuity of government operations
- **declared status:** declared_only
- **declared owners:** jawn_architecture_review
- **groups:** platform_operations
- **acceptance criteria:** Critical public services continue through declared outage scenarios with tested alternatives.
- **declared missing scope:** Continuity-of-government operating authority and exercises are not evidenced.
- **external requirements:** {"authorityType": "government_continuity", "requirement": "The responsible jurisdiction must approve continuity objectives and alternate operations.", "status": "identified", "evidencePaths": []}
- **Source:** [governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/product-readiness.json) — path present; behavior not certified

## capacity_and_performance_management — Capacity and performance management
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_architecture_review
- **groups:** platform_operations; analytics_kpi
- **acceptance criteria:** Capacity limits, latency, queueing, and degradation are measured and acted upon before service failure.
- **declared missing scope:** Load baselines and portfolio-scale performance evidence are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/infrastructure](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/infrastructure) — path present; behavior not certified

## integration_failure_recovery — Integration-failure recovery
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** platform_operations; interop_integrations
- **acceptance criteria:** External failures are classified, retried safely, reconciled, and surfaced without duplicate authority.
- **declared missing scope:** Every external integration lacks complete recovery evidence.
- **Source:** [artifacts/jawn-iee/source/integrations](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/integrations) — path present; behavior not certified

## data_reconciliation — Data reconciliation
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_qc
- **groups:** compliance_audit; interop_integrations
- **acceptance criteria:** Internal and external records reconcile with differences, owners, and disposition.
- **declared missing scope:** Portfolio-wide reconciliation workflows are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/db/lifecycle](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/db/lifecycle) — path present; behavior not certified
- **Source:** [ artifacts/jawn-quality-control/server](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-quality-control/server) — unresolved missing path

## audit_log_integrity — Audit-log integrity
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** compliance_audit; privacy_security
- **acceptance criteria:** Audit events are append-only or tamper-evident, actor-bound, timestamped, and reconstructable.
- **declared missing scope:** Independent integrity verification across all products is incomplete.
- **Source:** [artifacts/jawn-iee/source/compliance/audit](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/compliance/audit) — path present; behavior not certified

## security_event_response — Security-event response
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_architecture_review
- **groups:** privacy_security; platform_operations
- **acceptance criteria:** Security events create scoped evidence, triage, containment, notification, and closure records.
- **declared missing scope:** Complete incident-response operations and exercises are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/adminSecurityPosture.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/adminSecurityPosture.routes.ts) — path present; behavior not certified

## release_approval — Release approval
- **declared status:** declared_only
- **declared owners:** jawn_architecture_review
- **groups:** platform_operations; compliance_audit
- **acceptance criteria:** A release cannot be approved without exact artifact, evidence, authority, and reviewer binding.
- **declared missing scope:** No signed code-revision approval gate remains; the owner declined that separate check.
- **Source:** [governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/product-readiness.json) — path present; behavior not certified

## staged_rollout — Staged rollout
- **declared status:** declared_only
- **declared owners:** jawn_architecture_review
- **groups:** platform_operations
- **acceptance criteria:** Releases can be piloted, monitored, paused, expanded, and rolled back with explicit owners.
- **declared missing scope:** A complete rollout controller and exercised evidence are not proven.
- **Source:** [governance/product-readiness.json](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/governance/product-readiness.json) — path present; behavior not certified

## rollback_and_restoration — Rollback and restoration
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_architecture_review
- **groups:** platform_operations
- **acceptance criteria:** Authorized operators can restore a prior safe release or data state and verify post-rollback integrity.
- **declared missing scope:** Complete cross-product rollback rehearsal is incomplete.
- **Source:** [artifacts/jawn-iee/source/api/infrastructure/resilience.primitives.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/infrastructure/resilience.primitives.ts) — path present; behavior not certified

## data_retention_and_deletion — Data retention and deletion
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** compliance_audit; privacy_security
- **acceptance criteria:** Retention, legal hold, deletion, and exceptions are enforced by authority and auditable.
- **declared missing scope:** All products and record classes are not covered.
- **Source:** [artifacts/jawn-iee/source/documents/retention/documentRetentionScheduler.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/documents/retention/documentRetentionScheduler.ts) — path present; behavior not certified

## operational_runbooks — Operational runbooks
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_architecture_review
- **groups:** platform_operations
- **acceptance criteria:** Operators have current, tested procedures for startup, outage, recovery, and escalation.
- **declared missing scope:** Complete runbooks and exercises for all products are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/db/runbookChecklist.schema.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/db/runbookChecklist.schema.ts) — path present; behavior not certified

## service_level_monitoring — Service-level monitoring
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_architecture_review
- **groups:** platform_operations; analytics_kpi
- **acceptance criteria:** Service objectives, errors, latency, availability, and breach response are measured.
- **declared missing scope:** Portfolio-wide service objectives and alert operations are incomplete.
- **Source:** [artifacts/jawn-iee/source/api/routes/health.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/health.routes.ts) — path present; behavior not certified

## external_dependency_monitoring — External dependency monitoring
- **declared status:** partial_runtime
- **declared owners:** jawn_iee
- **groups:** platform_operations; interop_integrations
- **acceptance criteria:** External dependency health, contract drift, credentials, and outage effects are monitored.
- **declared missing scope:** Complete dependency registry and monitoring coverage are incomplete.
- **Source:** [artifacts/jawn-iee/source/integrations](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/integrations) — path present; behavior not certified

## fail_closed_operation_where_authority_is_missing — Fail-closed operation where authority is missing
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference; jawn_vita_efile_diy
- **groups:** platform_operations; policy_authority; privacy_security
- **acceptance criteria:** Missing policy, identity, or external authority prevents unsafe decisions and exposes an explicit actionable state.
- **declared missing scope:** Portfolio-wide fail-closed contract and test coverage are incomplete.
- **Source:** [artifacts/jawn-policy-reference/source/App.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-policy-reference/source/App.tsx) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/engine/policy](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/engine/policy) — unresolved missing path

## life_event_service_orchestration — Life-event service orchestration
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** cross_enrollment; outreach_omnichannel
- **acceptance criteria:** An authorized life event can coordinate discovery, consent, referral, tasks, and continuity across services.
- **declared missing scope:** No complete end-to-end life-event orchestration exists.
- **external requirements:** {"authorityType": "data_use_authorization", "requirement": "Each life-event source and action requires approved legal basis and program authority.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/integrations/employer/externalDataSources/lifeEventMonitor.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/integrations/employer/externalDataSources/lifeEventMonitor.ts) — path present; behavior not certified

## no_wrong_door_public_service_intake — No-wrong-door public-service intake
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** public_discovery; intake_screening; cross_enrollment
- **acceptance criteria:** One intake routes a resident to authorized benefits, tax, health, housing, and community next steps without duplicate submission.
- **declared missing scope:** Complete multi-domain routing and external service contracts are absent.
- **Source:** [artifacts/jawn-iee/source/api/routes/unifiedIntake.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/unifiedIntake.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/crossEnrollment.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/crossEnrollment.routes.ts) — unresolved missing path

## proactive_benefits_delivery — Proactive benefits delivery
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** cross_enrollment; outreach_omnichannel
- **acceptance criteria:** Potential eligibility generates a lawful, explainable, consent-aware path to enrollment without treating a signal as a determination.
- **declared missing scope:** Complete legal basis, source agreements, enrollment, and opt-out flow are missing.
- **external requirements:** {"authorityType": "program_authority", "requirement": "Proactive enrollment requires agency approval and lawful data use.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/outreach.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/outreach.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/crossEnrollmentTrigger.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/crossEnrollmentTrigger.routes.ts) — unresolved missing path

## portable_household_evidence_wallet — Portable household evidence wallet
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal; jawn_mobile
- **groups:** document_intelligence; identity_access
- **acceptance criteria:** A resident can consent to reuse valid evidence across authorized programs without duplicating or widening access.
- **declared missing scope:** No complete portable wallet, revocation, issuer trust, or cross-program contract exists.
- **external requirements:** {"authorityType": "privacy_data_sharing", "requirement": "Evidence reuse requires explicit consent, purpose limitation, and participating authority.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/documents](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/documents) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-mobile/app/(applicant)/upload.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-mobile/app/(applicant)/upload.tsx) — unresolved missing path

## cross_jurisdiction_policy_laboratory — Cross-jurisdiction policy laboratory
- **declared status:** partial_runtime
- **declared owners:** jawn_policy_reference; jawn_iee
- **groups:** policy_authority; research_transparency
- **acceptance criteria:** Authorized analysts can compare effective policies and simulate differences without changing production authority.
- **declared missing scope:** No complete cross-jurisdiction simulation and governance workflow exists.
- **Source:** [artifacts/jawn-policy-reference/source/App.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-policy-reference/source/App.tsx) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/engine/policy](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/engine/policy) — unresolved missing path

## decision_provenance_ledger — Decision provenance ledger
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_policy_reference
- **groups:** compliance_audit; policy_authority
- **acceptance criteria:** A determination can be reconstructed from source, rule revision, inputs, evidence, actor actions, and notice.
- **declared missing scope:** No unified immutable cross-product ledger and replay service exists.
- **Source:** [artifacts/jawn-iee/source/compliance](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/compliance) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/engine/policy/research/dataProvenance.service.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/engine/policy/research/dataProvenance.service.ts) — unresolved missing path

## public_service_digital_identity_wallet — Public-service digital identity wallet
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_mobile
- **groups:** identity_access; privacy_security
- **acceptance criteria:** A person can present scoped identity, representation, and consent credentials without exposing unrelated records.
- **declared missing scope:** No interoperable wallet, issuer, revocation, or cross-product credential contract exists.
- **external requirements:** {"authorityType": "identity_authority", "requirement": "Identity issuers and jurisdictions must approve credential trust and recovery.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/users/auth/webauthn.service.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/users/auth/webauthn.service.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-benefits-mobile/source/hooks/useBiometricLock.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-benefits-mobile/source/hooks/useBiometricLock.ts) — unresolved missing path

## benefits_continuity_network — Benefits continuity network
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_portal
- **groups:** renewals_lifecycle; cross_enrollment; benefit_delivery
- **acceptance criteria:** Authorized transitions preserve eligible coverage and evidence across programs and jurisdictions.
- **declared missing scope:** No network-wide transition, issuance, and continuity contract exists.
- **external requirements:** {"authorityType": "program_authority", "requirement": "Participating programs must approve continuity and transition rules.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/routes/crossEnrollment.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/crossEnrollment.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/api/routes/exParteRenewal.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/api/routes/exParteRenewal.routes.ts) — unresolved missing path

## policy_to_production_compiler — Policy-to-production compiler
- **declared status:** partial_runtime
- **declared owners:** jawn_policy_reference; jawn_iee
- **groups:** policy_authority; rules_formal_verification
- **acceptance criteria:** Approved policy source becomes tested, verified, explainable executable rules without bypassing review.
- **declared missing scope:** No complete source-to-approved-release compiler and rollback workflow exists.
- **external requirements:** {"authorityType": "policy_approval", "requirement": "Policy owners must approve source interpretation and executable release.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/engine/policy/translation/racTranslationPipeline.service.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/engine/policy/translation/racTranslationPipeline.service.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/engine/z3](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/engine/z3) — unresolved missing path

## continuous_quality_feedback_system — Continuous quality feedback system
- **declared status:** partial_runtime
- **declared owners:** jawn_qc; jawn_iee; jawn_policy_reference
- **groups:** quality_control; analytics_kpi; policy_authority
- **acceptance criteria:** QC, appeals, reversals, and user difficulty produce governed policy, training, and service-design feedback.
- **declared missing scope:** No complete closed-loop feedback, owner assignment, and effect measurement exists.
- **Source:** [artifacts/jawn-quality-control/source](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-quality-control/source) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/quality-control/prediction](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/quality-control/prediction) — unresolved missing path

## government_service_interoperability_layer — Government service interoperability layer
- **declared status:** partial_runtime
- **declared owners:** jawn_iee; jawn_architecture_review
- **groups:** interop_integrations; architecture_design
- **acceptance criteria:** Consent-controlled contracts connect benefits, tax, health, workforce, and community services with reconciliation.
- **declared missing scope:** No complete cross-domain contract, registry, consent, and reconciliation layer exists.
- **external requirements:** {"authorityType": "data_sharing", "requirement": "Each participating agency must approve data-sharing, permitted-use, and security terms.", "status": "identified", "evidencePaths": []}
- **Source:** [artifacts/jawn-iee/source/api/contracts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/contracts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-iee/source/integrations](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-iee/source/integrations) — unresolved missing path

## public_policy_observatory — Public policy observatory
- **declared status:** partial_runtime
- **declared owners:** jawn_policy_reference; jawn_architecture_review; jawn_iee
- **groups:** research_transparency; analytics_kpi; policy_authority
- **acceptance criteria:** The public can inspect rules in force, implementation status, affected programs, errors, limitations, and corrective action from reproducible evidence.
- **declared missing scope:** No complete public observatory joining policy, implementation, outcomes, and corrective action exists.
- **Source:** [artifacts/jawn-iee/source/api/routes/transparency.routes.ts](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/routes/transparency.routes.ts) — path present; behavior not certified
- **Source:** [ artifacts/jawn-policy-reference/source/App.tsx](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/ artifacts/jawn-policy-reference/source/App.tsx) — unresolved missing path
