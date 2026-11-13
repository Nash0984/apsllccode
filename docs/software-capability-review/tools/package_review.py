#!/usr/bin/env python3
"""Package retained research without re-querying integrations or executing source apps."""
import base64
import csv
from collections import Counter
import hashlib
import html
import io
import json
import pathlib
import re
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parents[3]
OUT = ROOT / "docs/software-capability-review"
CACHE = ROOT / "generated-artifacts/repository-review"
DATE = "2026-11-12"
REPOS = [
    ("jawnarch", "jawnarch-at-a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89", "a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89", "evidence/manifest.json"),
    ("qc_platform", "qc_platform-full", "d605b31cdedf801409908c7721b84c933fe98e2f", "evidence/qc_platform/manifest.json"),
    ("JAWNmono1", "JAWNmono1-full", "09aaa591140bddbbc02ff50018860e80388f34c4", "evidence/JAWNmono1/manifest.json"),
    ("income-verification-screens", "income-verification-screens-full", "0e00bf4b95c84a1f46c39fe9ca4471e2c8f2ed7b", "evidence/income-verification-screens/manifest.json"),
    ("og2", "og2-full", "584310cb36bb774e987e2658d8c7f95f871de42f", "evidence/og2/manifest.json"),
    ("ogqc1", "ogqc1-full", "a34c03c635994bfea9819d8865ae0508f0827074", "evidence/ogqc1/manifest.json"),
]
WORKSPACE_ARTIFACTS = [
    {"artifact_id": "3B4_FFSkEVBkAeYMFRJ2e", "kind": "api", "title": "API Server",
     "directory": "artifacts/api-server"},
    {"artifact_id": "artifacts/applied-policy-systems", "kind": "web", "title": "Applied Policy Systems",
     "directory": "artifacts/applied-policy-systems"},
    {"artifact_id": "artifacts/personal-portfolio", "kind": "web", "title": "Graham O’Neill — Portfolio",
     "directory": "artifacts/personal-portfolio"},
    {"artifact_id": "XegfDyZt7HqfW2Bb8Ghoy", "kind": "design", "title": "Canvas",
     "directory": "artifacts/mockup-sandbox"},
]

def write(name, text):
    p = OUT / name
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(text)

def dump(name, data):
    write(name, json.dumps(data, ensure_ascii=False, indent=2) + "\n")

def digest(data):
    return hashlib.sha256(data).hexdigest()

def sanitize(text):
    text = re.sub(r"\b[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}\b", "[email omitted]", text)
    text = re.sub(r"\b\d{3}-\d{2}-\d{4}\b", "[sample identifier omitted]", text)
    text = re.sub(r"https?://[^\s/@:]+:[^\s/@]+@", "https://[credentials omitted]@", text)
    return text

scope_exclusions = json.loads((OUT / "scope-exclusions.json").read_text())
access_limits = json.loads((OUT / "access-limitations.json").read_text())
excluded_repositories = {entry["repository"] for entry in scope_exclusions["exclusions"]}
preserved_evidence = {entry["id"]: entry for entry in json.loads((OUT / "source-evidence.json").read_text())}
sources = [
 ("S01","jawnarch","governance/jawn-product-topology.json",1,170,"Current product boundaries and contract statuses","direct selective inspection"),
 ("S02","jawnarch","README.md",1,None,"Current architecture and readiness qualifications","direct document inspection"),
 ("S03","jawnarch","artifacts/jawn-iee/source/programs/crossEnrollment/crossEnrollmentCalculator.service.ts",1,285,"Governed benefit screening and threshold scenarios","direct source inspection; earlier five-test result recorded separately"),
 ("S04","jawnarch","artifacts/jawn-iee/source/cases/applications/benefitsCrossEnrollment.service.ts",430,569,"Household screening and VITA consent gate","direct selective inspection; full-file model-assisted navigation"),
 ("S05","jawnarch","artifacts/jawn-vita-efile-diy/server/filing/mefTransmission.service.ts",1,627,"Transmission implementation and missing IRS A2A transport","direct source inspection"),
 ("S06","jawnarch","artifacts/jawn-vita-efile-diy/server/filing/eFileQueueService.ts",432,567,"Tenant-bound queue claim, approval checks and uncertain-send handling","direct selective inspection"),
 ("S07","jawnarch","artifacts/jawn-vita-efile-diy/server/filing/consentSignature.service.ts",1,497,"Consent purposes, filing-document signatures, approval invalidation and separate reviewer","direct selective inspection"),
 ("S08","jawnarch","artifacts/jawn-vita-efile-diy/server/compliance/operations.routes.ts",1,371,"VITA site, volunteer, certification and assignment operations","direct selective inspection"),
 ("S09","jawnarch","artifacts/jawn-iee/source/quality-control/prediction/predictiveAnalytics.service.ts",1,178,"Partial/unavailable prediction branches","direct source inspection"),
 ("S10","jawnarch","artifacts/jawn-iee/source/quality-control/prediction/administrativeChurnIndex.service.ts",1,890,"Hand-weighted index and query-failure defaults","direct source inspection; model-assisted cross-check"),
 ("S11","income-verification-screens","src/calculation/calculateSnapBenefit.js",1,287,"Transparent SNAP calculation and input validation","direct source inspection"),
 ("S12","income-verification-screens","tests/calculation.test.js",1,145,"Calculation, boundary, effective-date and fixture assertions","direct inspection and executed 26-test pass"),
 ("S13","income-verification-screens","src/calculation/snapRules.js",1,82,"Rule-shape validation and effective-date selection","direct source inspection"),
 ("S14","qc_platform","server/domain/second_look_service.ts",1,545,"Review suggestions, unavailable states and comparison-worklist construction","direct selective inspection"),
 ("S15","qc_platform","server/domain/second_look_train.ts",1,401,"Readable learned rules, later-period confirmation and model cards","direct source inspection"),
 ("S16","qc_platform","docs/REAL_DATA_READINESS.md",1,116,"Newer source-check record and synthetic-only restrictions","direct document inspection; legal sources not independently re-fetched"),
 ("S17","qc_platform","test/workflow.test.ts",1,None,"Reviewer/supervisor/director workflow assertions","prior selective inspection; tests not executed here"),
 ("S18","JAWNmono1","docs/vision/CURRENT-STATE-BRIDGE.md",1,215,"Earlier current-state and strategy gaps","direct document inspection"),
 ("S19","JAWNmono1","docs/open-standards/rules-format/SPEC.md",1,None,"Community-draft rule format and metadata conventions","selective document inspection; not adoption evidence"),
 ("S20","ogqc1","README.md",1,None,"QC sidecar scope, omissions and stubs","direct document inspection"),
 ("S21","og2","jawn-qc-sidecar.tar.gz",None,None,"Embedded source equals all 148 ogqc1 tracked files","every regular member compared by path and SHA-256; no execution"),
 ("S22","jawnarch","artifacts/jawn-iee/source/engine/policy/ontologies/ontologyPublication.service.ts",1,115,"Related publication validation/versioning, not proven catalogue replacement","direct selective inspection"),
 ("S23","jawnarch","governance/jawn-capability-catalog.json",None,None,"Complete declared capability and group inventory","catalogue reconciliation; not independent feature validation"),
 ("S24","jawnarch","artifacts/jawn-vita-efile-diy/tests/integration/efile.test.ts",1,475,"Generator and queue test assertions, including superficial assertions","direct selective inspection; not executed"),
 ("C01","ogqc1","package.json",1,81,"Separate Vite client and engine build/check scripts; no API startup or test script in this manifest","direct full-file contextual assessment; source-only; not executed"),
 ("C02","ogqc1","tsconfig.json",1,31,"Strict engine-only TypeScript boundary excludes server/api.ts and client code","direct full-file contextual assessment; source-only; not executed"),
 ("C03","ogqc1","vite.config.ts",1,29,"Client root and aliases; development /api proxy targets a separately started API on port 5174","direct full-file contextual assessment; source-only; not executed"),
 ("C04","ogqc1","server/api.ts",1,311,"Two engine-wired routes plus static mock routes and success-shaped catch-all; scan can return success with enforcementError","direct full-file contextual assessment; source-only; not executed"),
 ("C05","ogqc1","client/src/App.tsx",1,38,"Dashboard, supervisor and review routes; review view-mode callback wiring","direct full-file contextual assessment; source-only; not executed"),
 ("C06","ogqc1","client/src/main.tsx",1,30,"React bootstrap composes query, tenant, language and document providers; rejects missing root element","direct full-file contextual assessment; source-only; not executed"),
 ("C07","ogqc1","src/engine/index.ts",1,29,"Engine public exports and explicit FNS-310 risk-name collision resolution","direct full-file contextual assessment; source-only; not executed"),
 ("C08","ogqc1","src/kernel/db.ts",1,33,"Separate PostgreSQL/Drizzle pool requires DATABASE_URL at import and chooses TLS by hostname","direct full-file contextual assessment; source-only; not executed"),
 ("C09","ogqc1","src/schema.ts",1,41,"Schema export boundary includes QC overlays and engine-support infrastructure; case-management model excluded by stated design","direct full-file contextual assessment; source-only; not executed"),
 ("C10","ogqc1","src/engine/snapErrorPrediction.service.ts",1,240,"Prediction algorithm, defaults and hardcoded geo data; wired feature adapter returns null, so current case path takes zero-confidence default","direct full-file contextual assessment; source-only; not executed"),
 ("C11","ogqc1","src/engine/glassBoxEnforcer.service.ts",1,168,"Declared proof-field schema guards and response builder; no verification of solver execution or consistency of result fields","direct full-file contextual assessment; source-only; not executed"),
 ("C12","ogqc1","src/services/featureEngineering.stub.ts",1,51,"Feature-vector contract exists but extractor always returns null","direct full-file contextual assessment; source-only; not executed"),
 ("C13","ogqc1","src/services/caseAssertion.stub.ts",1,33,"Case-assertion adapter always returns an empty array; injected assertions are required for meaningful solver inputs","direct full-file contextual assessment; source-only; not executed"),
 ("C14","ogqc1","src/services/violationTrace.stub.ts",1,39,"Violation explanation contract retained but trace generator always returns an empty array","direct full-file contextual assessment; source-only; not executed"),
 ("C15","ogqc1","src/services/snapBenefitConfig.stub.ts",1,29,"Benefit configuration uses fixed deduction and utility constants, not a jurisdictional database lookup","direct full-file contextual assessment; source-only; not executed"),
 ("C16","ogqc1","src/types/hybridGateway.types.ts",1,123,"Type-only neural/symbolic/context/audit contract; not a runtime gateway or proof validator","direct full-file contextual assessment; source-only; not executed"),
 ("C17","ogqc1","src/engine/riskLogic.service.ts",1,669,"Weighted and database-backed heuristic scores, optional historic-service injection, local fixed patterns and explainability; no fitted model established","direct full-file contextual assessment; source-only; not executed"),
 ("C18","ogqc1","src/engine/fns310PolicyRules.service.ts",1,322,"Defines 22 taxonomy codes but detector emits 11 distinct codes; weighted and priority summaries are deterministic heuristics","direct full-file contextual assessment; source-only; not executed"),
 ("C19","ogqc1","src/config/riskProfiles.ts",1,101,"Six configured jurisdictions plus a default; thresholds and weights are static source data","direct full-file contextual assessment; source-only; not executed"),
 ("C20","ogqc1","src/config/federalBenefitTables.ts",1,55,"Fixed FY2025-labelled dollar tables and household-size helpers; callers' cents assumptions require separate scrutiny","direct full-file contextual assessment; source-only; not executed"),
 ("C21","ogqc1","src/types/rulesEngine.types.ts",1,22,"Type-only eligibility/rule-count result shim; no rules-engine implementation in this file","direct full-file contextual assessment; source-only; not executed"),
 ("C22","ogqc1","src/shared/executionContext.ts",1,16,"Type-only trace and optional tenant/jurisdiction/user/request context; no authorization enforcement","direct full-file contextual assessment; source-only; not executed"),
 ("C23","ogqc1","src/kernel/logger.ts",1,53,"Console JSON logger spreads caller metadata without runtime redaction despite privacy-related header comments","direct full-file contextual assessment; source-only; not executed"),
 ("C24","ogqc1","scripts/anti-coupling-guard.sh",1,78,"Static grep guard for selected TypeScript import patterns under src only; not executed or a complete dependency proof","direct full-file contextual assessment; source-only; not executed"),
 ("C25","ogqc1","src/engine/z3Solver.service.ts",1,1568,"Real Z3 wrapper, restricted rule parser, heuristic fallback/explanation mode, persistence hooks and optimization; default assertion adapter prevents case-path solving; missing seeder command referenced","direct full-file contextual assessment; source-only; not executed"),
  ("J01","jawnarch","AGENTS.md",1,6,"Repository-specific agent note links to the canonical project guidance and prohibits putting credentials or personal data in notes","direct full-file contextual assessment; pinned source only; not executed"),
  ("J02","jawnarch","replit.md",1,253,"Project guidance describes JAWN as a pre-market suite, distinguishes IEE/Portal integration from separate products, says Replit is not its production host, and contains the 389-capability requirement recorded in the count-mismatch report","direct full-file contextual assessment; pinned source only; not independently corroborated as release or operating status"),
  ("J03","jawnarch","package.json",1,50,"Root scripts build and typecheck artifact workspaces and define contract, product-boundary, QC-parity, policy-readiness and integration checks; checks were inspected, not run in this review","direct full-file contextual assessment; pinned source only; not executed"),
  ("J04","jawnarch","pnpm-workspace.yaml",1,70,"Declares nine artifact workspaces, shared libraries and scripts, with common package versions and overrides","direct full-file contextual assessment; pinned source only; not executed"),
  ("J05","jawnarch","artifacts/jawn-iee/source/api/app.ts",1,966,"JAWN IEE Express composition root wires identity, sessions, tenant context, security middleware, grouped API routes, health probes, webhook entry points and product-local QC status; source wiring is not runtime proof","direct full-file contextual assessment; pinned source only; not executed"),
  ("J06","jawnarch","artifacts/jawn-iee/source/api/routes.ts",1,84,"IEE route composition separates public, admin, eligibility, casework, tax, compliance and analytics groups and applies authentication, IEE product binding, tenant isolation, PII response masking and terminal error handling","direct full-file contextual assessment; pinned source only; not executed"),
  ("J07","jawnarch","artifacts/jawn-benefits-portal/source/main.tsx",1,64,"Portal browser entry mounts identity, tenant and impersonation contexts, React Query and route handling; accessibility checks are development-only and service-worker registration is production-only","direct full-file contextual assessment; pinned source only; not executed"),
  ("J08","jawnarch","artifacts/jawn-benefits-portal/source/App.tsx",1,208,"Portal route tree separates public paths and role-specific applicant, staff, QC, partner, VITA, administrator and other workflows beneath shared language, theme, tour, bandwidth and error providers","direct full-file contextual assessment; pinned source only; not executed"),
  ("J09","jawnarch","artifacts/jawn-vita-efile-diy/server/app.ts",1,307,"Standalone tax workflow has its own Express composition root for identity, tenant context, intake, filing, consent, operations and IEE referral routes; protected API mounts are explicitly bound to authentication, while external acceptance remains unverified","direct full-file contextual assessment; pinned source only; not executed"),
  ("J10","jawnarch","artifacts/jawn-quality-control/server.ts",1,513,"Standalone QC process combines scoped API access, primary-JAWN browser-auth proxy, QC/report/CAP endpoints, a static console, startup identity/schema/integrity checks and bounded database-pool shutdown; not executed","direct full-file contextual assessment; pinned source only; not executed"),
  ("R01","jawnarch","outputs/jawn-rule-source-inventory-2026-10-16/processing-manifest.json",1,82,"Recovered historical extraction scope, report hashes, workbook row counts, processing issue and explicit partial-completion boundary; not independent verification of underlying rule bodies","direct full-file contextual assessment; historical inventory document only; source bodies not inferred"),
  ("R02","jawnarch","outputs/jawn-rule-source-inventory-2026-10-16/validation.json",1,75,"Historical report validation and logical-versus-physical spreadsheet record counts, not application or rule-semantic validation","direct full-file contextual assessment; historical validation record only; checks not rerun"),
  ("R03","jawnarch","outputs/jawn-rule-source-inventory-2026-10-16/database-rule-source-counts.json",1,171,"Dated database inventory records 971 QC rule rows and empty or invisible other rule-table scopes; not current live database evidence","direct full-file contextual assessment; historical count record only; no live data queried"),
  ("R04","jawnarch","outputs/jawn-rule-source-inventory-2026-10-16/findings.json",1,202,"Recovered eleven rule-source findings, source-family map, decision-evidence leads and explicit incomplete-source/semantic-review boundaries; third-party PolicyEngine corpus remains distinct from JAWN authorship","direct full-file contextual assessment; prior findings document only; referenced source files remain separately pending"),
]

repo_map = {r[0]: r for r in REPOS}
records = []
for sid, repo, path, start, end, finding, status in sources:
    if sid == "S21":
        preserved = preserved_evidence[sid]
        assert (preserved["repository"], preserved["path"]) == (repo, path)
        records.append(preserved)
        continue
    _, local, sha, _ = repo_map[repo]
    if repo in excluded_repositories:
        preserved = preserved_evidence[sid]
        assert (preserved["repository"], preserved["revision"], preserved["path"], preserved["start_line"], preserved["end_line"]) == (repo, sha, path, start, end)
        records.append(preserved)
        continue
    p = CACHE / local / path
    assert p.is_file(), f"Missing citation: {p}"
    if start:
        count = len(p.read_text().splitlines())
        assert start <= count and (end is None or end <= count), (sid, count)
    url = f"https://github.com/Nash0984/{repo}/blob/{sha}/{path}"
    if start:
        url += f"#L{start}" + (f"-L{end}" if end else "")
    records.append(dict(id=sid, repository=repo, revision=sha, path=path,
                        start_line=start, end_line=end, finding=finding,
                        inspection_status=status, url=url, sha256=digest(p.read_bytes())))
dump("source-evidence.json", records)
write("sources.md", "# Current findings and immutable sources\n\n"
      "All links pin the reviewed Git commit. Private repository access may be required. "
      "Source implementations do not establish deployment, legal correctness or empirical performance.\n\n" +
      "\n\n".join(f"## {r['id']} — {r['finding']}\n\n"
                   f"[{r['repository']}/{r['path']}]({r['url']})\n\n"
                   f"Inspection: {r['inspection_status']}. Revision: `{r['revision']}`."
                   for r in records) + "\n")

identity = json.loads((OUT / "identity-verification.json").read_text())
identity_by_repo = {r["repository"]: r for r in identity["repositories"]}
evidence_by_path = {(r["repository"], r["path"]): r for r in records}
files, directories, repositories = [], [], []
for repo, local, sha, manifest_path in REPOS:
    m = json.loads((CACHE / manifest_path).read_text())
    assert m["commit"] == sha
    verified = identity_by_repo[repo]
    assert verified["revision"] == sha and verified["files"] == len(m["files"])
    for f in m["files"]:
        evidence = evidence_by_path.get((repo, f["path"]))
        if evidence:
            assert evidence["sha256"] == f["sha256"], (repo, f["path"])
        files.append({"repository": repo, "revision": sha, **f,
                      "review_meaning": "original structural inventory; content_scanned is not semantic validation",
                      "identity_verification_ref": "identity-verification.json",
                      "content_identity_group": f["sha256"],
                      "content_inspection_status": (
                          "direct_full_file_context_assessed" if evidence and evidence["inspection_status"].startswith("direct full-file contextual assessment")
                          else "prior_inspection_scope_preserved" if evidence
                          else "excluded_from_further_review_by_user_direction" if repo in excluded_repositories
                          else "content_assessment_pending"),
                      "future_review_scope": "excluded_by_user_direction" if repo in excluded_repositories else "active",
                      "scope_disposition_ref": "scope-exclusions.json" if repo in excluded_repositories else None,
                      "source_evidence_ids": [evidence["id"]] if evidence else [],
                      "inspection_scope_ref": "source-evidence.json" if evidence else None})
    for d in m["directories"]:
        directories.append({"repository": repo, "revision": sha, **d,
                            "inspection_depth": "excluded from further review by user direction; prior findings retained" if repo in excluded_repositories else "structurally indexed; selective behavior review in source index and prior notes"})
    repositories.append(dict(repository=repo, revision=sha,
                             url=f"https://github.com/Nash0984/{repo}/tree/{sha}",
                             file_count=len(m["files"]), directory_count=len(m["directories"]),
                             future_review_scope="excluded_by_user_direction" if repo in excluded_repositories else "active",
                             retained_clone=f"generated-artifacts/repository-review/{local}",
                             retention="ignored local source cache; recoverable from pinned origin; not backed up in this package"))
dump("repositories.json", repositories)
dump("workspace-artifacts.json", dict(
    review_date=DATE,
    inventory_scope="registered artifacts visible in this Replit workspace",
    account_wide=False,
    account_wide_access_status=access_limits["replit"]["latest_check_summary"],
    account_wide_access_check_ref=access_limits["replit"]["latest_check_ref"],
    content_coverage_status="registered identities recorded; workspace artifact source files have not yet been reconciled into the file-level review ledger",
    artifacts=WORKSPACE_ARTIFACTS))
write("source-files.jsonl", "".join(json.dumps(f, ensure_ascii=False) + "\n" for f in files))
previous_coverage = json.loads((OUT / "coverage-state.json").read_text())
dump("coverage-state.json", dict(
    review_date=DATE, task_complete=False, exhaustive_content_review=False,
    pinned_repository_files=len(files),
    exact_content_groups=len({f["sha256"] for f in files}),
    identity_verification="identity-verification.json",
    per_file_status_counts=dict(Counter(f["content_inspection_status"] for f in files)),
    status_meaning="Direct full-file context assessment means the entire named file was read in the stated implementation context, not executed or proven correct. Prior citations preserve their original selective/document/catalogue/identity scope.",
    prior_notes_reconciliation="32 notes retained; file-level conclusions without exact content identity and inspection scope remain leads",
    workspace_source_file_coverage="not yet reconciled; four artifact identities recorded separately",
    access_and_safety_limits="access-limitations.json",
    scope_exclusions="scope-exclusions.json",
    last_scope_amendment_date="2026-11-13",
    paused_at_gap_ref=previous_coverage["paused_at_gap_ref"],
    approved_gap_dispositions=previous_coverage["approved_gap_dispositions"],
    next_resume_point=previous_coverage["next_resume_point"]))
sqlite_observations = json.loads((OUT / "sqlite-schema-observations.json").read_text())
state_files = []
for db in sqlite_observations["databases"]:
    path = f'{sqlite_observations["root"]}/{db["path"]}'
    state_files.append(dict(path=path, bytes_at_discovery=db["bytes_at_discovery"],
        content_inspection_status="schema_columns_only; no_stored_rows_queried",
        schema_group=db["schema_group"], evidence_ref="sqlite-schema-observations.json"))
    for suffix in ("shm", "wal"):
        if f"{suffix}_bytes" in db:
            state_files.append(dict(path=f"{path}-{suffix}", bytes_at_discovery=db[f"{suffix}_bytes"],
                content_inspection_status="binary_support_body_not_inspected; user_authorized_schema_only",
                associated_database=path, evidence_ref="sqlite-schema-observations.json"))
assert len(state_files) == 27
dump("workspace-state-files.json", dict(review_date=DATE,
    revision=sqlite_observations["revision"], files=state_files))
buf = io.StringIO()
writer = csv.DictWriter(buf, fieldnames=["repository","revision","path","tracked_file_count","inspection_depth"])
writer.writeheader()
writer.writerows(directories)
write("directory-coverage.csv", buf.getvalue())
for name in ["capability-catalogue.csv", "implementation-comparisons.csv", "reconciliation-summary.json"]:
    write(name, (CACHE / name).read_text())
reconciliation = json.loads((OUT / "reconciliation-summary.json").read_text())
reconciliation["user_directed_design_dispositions"] = dict(
    count=2, evidence_ref="catalogue-source-gap.json",
    status="documented design intent retained; missing implementation evidence not repaired or promoted")
count_disposition = json.loads((OUT / "catalogue-count-inconsistency.json").read_text())
reconciliation["catalogue_count_discrepancy"] = dict(
    pinned_repository_document_says=389,
    actual_unique_records_in_catalogue_file=388,
    user_disposition=count_disposition["user_direction_interpretation"],
    rule_body_inventory_is_separate=True,
    evidence="catalogue-count-inconsistency.json")
dump("reconciliation-summary.json", reconciliation)
catalogue = json.loads((CACHE / repo_map["jawnarch"][1] / "governance/jawn-capability-catalog.json").read_text())
dump("declared-catalogue.json", catalogue)
rows = list(csv.DictReader(io.StringIO((OUT / "capability-catalogue.csv").read_text())))
assert len(rows) == 388
atlas = ["# Complete declared capability catalogue\n\n"
         "All 388 entries are retained below. Status and acceptance criteria are repository declarations, "
         "not a new independent functional certification. Every source path was checked for existence at the pinned revision. "
         "See the main atlas for independently inspected consequential examples.\n"]
for row in rows:
    atlas.append(f"\n## {row['id']} — {row['name']}\n")
    for k,v in row.items():
        if k not in ("id","name","evidence_paths") and v:
            atlas.append(f"- **{k.replace('_',' ')}:** {v}\n")
    for p in row.get("evidence_paths","").split(";"):
        if not p:
            continue
        exists = (CACHE / "jawnarch" / p).exists()
        url = f"https://github.com/Nash0984/jawnarch/tree/{REPOS[0][2]}/{p}"
        atlas.append(f"- **Source:** [{p}]({url}) — {'path present; behavior not certified' if exists else 'unresolved missing path'}\n")
write("catalogue-atlas.md", "".join(atlas))

drive_text = (ROOT / ".local/tasks/software-work-drive-source-index.md").read_text()
drive = json.loads(drive_text[drive_text.index("{"):])
archives = []
for a in drive["archives"]:
    keep = {k:v for k,v in a.items() if k in ("id","url","mimeType","bytes","size","createdTime","modifiedTime")}
    keep["filename_sha256"] = digest(a.get("name","").encode())
    keep["prior_review"] = "content review and authorship confirmed by user; detailed prior findings not recovered"
    keep["prior_findings_status"] = "unrecovered_after_targeted_replit_git_and_drive_search"
    keep["content_inspection_status"] = "historical_review_user_confirmed; archive_specific_findings_unavailable; not_reinspected"
    keep["new_body_review"] = "not repeated; no content disposition inferred from title"
    archives.append(keep)
assert len(archives) == 631
dump("drive-archive-register.json", dict(review_date=DATE, metadata_items=drive["driveItems"],
    incomplete_search=drive["incompleteSearch"], archive_count=len(archives),
    recent_count=drive["recentArchiveCount"], filename_leads_not_classifications=drive["namedSoftwareCandidateCount"],
    privacy="Names replaced by SHA-256; original private register retained separately",
    archive_review_recovery=dict(status="unrecovered", affected_records=631,
        user_confirmed_prior_content_review=True,
        search_scope=["Replit review package and preserved notes",
                      "Replit task/source-index records and prior output",
                      "Git branches, reachable history, reflog, and unreachable commits",
                      "Targeted Google Drive searches for archive review/findings phrases"],
        result="No archive-by-archive findings file was located; no per-archive content outcome is inferred.",
        next_resume_point="Continue source inventory and content review; preserve the prior-review confirmation as provenance."),
    archives=archives))

plan = (ROOT / ".local/tasks/map-software-work-for-websites.md").read_text()
write("task-plan.md", plan)
reconciliation_plan = (ROOT / ".local/tasks/task-36.md").read_text()
write("reconciliation-plan.md", reconciliation_plan)
preserved = [
    (ROOT/".agents/outputs/portfolio-repository-review.md","prior/portfolio-repository-review.md"),
    (ROOT/".agents/memory/policy-systems-opportunities.md","prior/policy-systems-opportunities.md")]
notes = sorted((CACHE/"summaries").glob("*.md"))
preserved += [(p,f"prior/notes/{p.name}") for p in notes]
changed = []
for p, dest in preserved:
    original = p.read_text()
    cleaned = sanitize(original)
    if original != cleaned:
        changed.append(dest)
    write(dest, cleaned)
write("prior/notes-index.md", "# Preserved prior analysis notes\n\n"
      "These notes are preserved, not promoted to verified facts. Some citations use line numbers from "
      "former concatenated inputs, not original files; do not use those as GitHub line anchors. "
      "Raw input bundles were not retained durably. Consult current pinned source and source-evidence.json "
      "before reusing a consequential claim. Email/sample identifiers are omitted where detected.\n\n"+
      "\n".join(f"- [{p.stem}](notes/{p.name})" for p in notes)+"\n")

CSS = """body{font:17px/1.6 system-ui,sans-serif;color:#172b3a;background:#f4f6f8;margin:0}
main{max-width:900px;margin:auto;padding:40px 26px;background:white}h1{line-height:1.15;font-size:2.2em}
h2{margin-top:2em;border-top:1px solid #ccd6df;padding-top:20px}a{color:#005ea2;overflow-wrap:anywhere}
pre{white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.6 ui-monospace,monospace}
li{margin-bottom:.5em}.note{padding:16px;background:#e7f2f8}table{border-collapse:collapse;font-size:14px}
td,th{padding:8px;border:1px solid #ccd6df;text-align:left;vertical-align:top}code{overflow-wrap:anywhere}
@media(max-width:600px){main{padding:24px 18px}h1{font-size:1.7em}table{display:block;overflow-x:auto}}
"""
def inline(text, local_links=True):
    text=html.escape(text)
    def link(m):
        label,href=m.groups()
        return f'<a href="{href}">{label}</a>' if href.startswith(("https://","http://")) or local_links else label
    text=re.sub(r"\[([^\]]+)\]\(([^)]+)\)",link,text)
    text=re.sub(r"\*\*([^*]+)\*\*",r"<strong>\1</strong>",text)
    return re.sub(r"`([^`]+)`",r"<code>\1</code>",text)
def render(text, local_links=True):
    out=[]; list_open=False
    for line in text.splitlines():
        if line.startswith(("- ","1. ","2. ","3. ","4. ")):
            if not list_open:out.append("<ul>");list_open=True
            out.append("<li>"+inline(re.sub(r"^(?:-|\d+\.) ","",line),local_links)+"</li>");continue
        if list_open:out.append("</ul>");list_open=False
        match=re.match(r"^(#{1,6}) (.*)",line)
        if match:
            level=len(match[1]);out.append(f"<h{level}>"+inline(match[2],local_links)+f"</h{level}>")
        elif line.strip():out.append("<p>"+inline(line,local_links)+"</p>")
    if list_open:out.append("</ul>")
    return "\n".join(out)
def document(title, body):
    return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+html.escape(title)+'</title><style>'+CSS+"</style><main>"+body+"</main></html>"

report=(OUT/"report.md").read_text()
visible=re.sub(r"\[([^\]]+)\]\([^)]+\)",r"\1",report)
word_count=len(re.findall(r"\S+",visible))
assert word_count < 1500, word_count
write("report.html",document("Software work — findings for both websites",render(report,False)+
    '<p class="note">Supporting records are retained in the workspace under <code>docs/software-capability-review/</code>.</p>'))

checks=dict(review_date=DATE, report_word_count=word_count,
    word_count_method="whitespace-separated visible Markdown words; link labels included, link destinations excluded",
    report_below_1500=True, repository_count=len(repositories), inventoried_files=len(files),
    inventoried_directories=len(directories), declared_capabilities=len(rows), drive_archive_records=len(archives),
    preserved_analysis_notes=len(notes), source_citations_checked=len(records),
    exact_task_plan_copy=digest(plan.encode()), sanitized_prior_files=changed,
    exact_reconciliation_plan_copy=digest(reconciliation_plan.encode()),
    identity_verified_files=identity["total_files"], schema_only_databases=len(sqlite_observations["databases"]),
    workspace_state_files=len(state_files),
    local_link_check="pending", files={})
class MainText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.inside=False
        self.parts=[]
    def handle_starttag(self,tag,attrs):
        if tag=="main": self.inside=True
    def handle_endtag(self,tag):
        if tag=="main": self.inside=False
    def handle_data(self,data):
        if self.inside: self.parts.append(data)
parser=MainText()
parser.feed((OUT/"report.html").read_text())
checks["report_html_visible_word_count"]=len(re.findall(r"\S+"," ".join(parser.parts)))
assert checks["report_html_visible_word_count"] < 1500
dump("package-checks.json",checks)
# Validate new local documentation links; historical notes are preserved, not rewritten.
bad=[]
for p in [OUT/n for n in ["README.md","report.md","atlas.md","review-record.md","sources.md","change-log.md","components/ogqc1.md","prior/notes-index.md"]]:
    for href in re.findall(r"\]\(([^)]+)\)",p.read_text()):
        if not href.startswith(("http:","https:","#")) and not (p.parent/href.split("#")[0]).exists():
            bad.append(f"{p.name}: {href}")
assert not bad,bad
checks["local_link_check"]="passed"
checks["files"]={str(p.relative_to(OUT)):digest(p.read_bytes()) for p in sorted(OUT.rglob("*"))
                 if p.is_file() and p.name!="package-checks.json"}
dump("package-checks.json",checks)

# Self-contained downloadable handbook; large generated output stays outside Git.
delivery=ROOT/"generated-artifacts/software-review"
delivery.mkdir(parents=True,exist_ok=True)
parts=["<h1>Software capability review — retained evidence handbook</h1>",
       "<p>Base review: 12 November 2026. Scope/access amendments: 13 November 2026. Content reconciliation remains incomplete; this is not an application certification.</p>",
       "<h2>Download the underlying records</h2><ul>"]
for p in sorted(OUT.rglob("*")):
    if not p.is_file() or p.suffix==".py" or p.name.endswith(".html"):
        continue
    relative=str(p.relative_to(OUT))
    encoded=base64.b64encode(p.read_bytes()).decode()
    parts.append(f'<li><a download="{html.escape(relative.replace("/","--"))}" href="data:application/octet-stream;base64,{encoded}">{html.escape(relative)}</a></li>')
parts.append("</ul>")
for name in ["report.md","atlas.md","sources.md","review-record.md","task-plan.md","catalogue-atlas.md"]:
    parts.append("<section><h2>"+html.escape(name)+"</h2>"+render((OUT/name).read_text(),False)+"</section>")
for p in sorted((OUT/"prior").rglob("*.md")):
    parts.append("<section><h2>"+html.escape(str(p.relative_to(OUT)))+"</h2><pre>"+html.escape(p.read_text())+"</pre></section>")
(delivery/"evidence-handbook.html").write_text(document("Software capability review — full evidence", "\n".join(parts)))
print(json.dumps({k:v for k,v in checks.items() if k!="files"},indent=2))
