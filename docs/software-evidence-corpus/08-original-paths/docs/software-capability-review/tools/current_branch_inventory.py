#!/usr/bin/env python3
"""Reconcile the live-branch checkout with prior file evidence, without running it."""
import argparse
import collections
import datetime
import hashlib
import json
import pathlib
import re
import subprocess
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parents[3]
OUT = ROOT / "docs/software-capability-review"
parser = argparse.ArgumentParser()
parser.add_argument("--repository", default="Nash0984/jawnarch", choices=[
    "Nash0984/jawnarch", "Nash0984/qc_platform", "Nash0984/JAWNmono1",
    "Nash0984/income-verification-screens", "Nash0984/og2",
])
parser.add_argument("--branch", default="main")
parser.add_argument("--reuse-recorded-identities", action="store_true",
                    help="Apply recorded assessment overlays without reading source bodies.")
args = parser.parse_args()
REPOSITORY = args.repository
NAME = REPOSITORY.split("/")[1]
BRANCH = args.branch
SOURCE = ROOT / "generated-artifacts/repository-review/current" / NAME
REGISTER = f"current-{NAME}-source.json"
LEDGER = f"current-{NAME}-files.jsonl"
CITATIONS = f"current-{NAME}-sources.md"


def git(*args):
    return subprocess.check_output(
        ["git", "-c", "core.hooksPath=/dev/null", "-c", "maintenance.auto=false",
         "-C", str(SOURCE), *args], text=True).strip()


remote = git("config", "--get", "remote.origin.url").rstrip("/").removesuffix(".git")
assert remote in {
    f"https://github.com/{REPOSITORY}", f"git@github.com:{REPOSITORY}",
}, "STOP: source origin does not match the named repository"
upstream = git("rev-parse", "--abbrev-ref", "@{upstream}")
assert upstream == f"origin/{BRANCH}", upstream
assert not git("status", "--porcelain"), "Current source checkout is dirty"
observed_head = git("rev-parse", "HEAD")
observed_tree = git("rev-parse", "HEAD^{tree}")
paths = subprocess.check_output(
    ["git", "-C", str(SOURCE), "ls-files", "-z"]).decode().split("\0")[:-1]
prior = {
    row["path"]: row
    for row in map(json.loads, (OUT / "source-files.jsonl").read_text().splitlines())
    if row["repository"] == NAME
}
excluded_archive = (
    "jawn-qc-sidecar.tar.gz" if NAME == "og2" else None)
tree = {}
for entry in subprocess.check_output(
        ["git", "-C", str(SOURCE), "ls-tree", "-rz", "HEAD"]).split(b"\0"):
    if entry:
        metadata, name = entry.decode().split("\t", 1)
        mode, kind, blob = metadata.split()
        tree[name] = {"mode": mode, "kind": kind, "blob": blob}
current = {}
recorded = None
if args.reuse_recorded_identities:
    previous_register = json.loads((OUT / REGISTER).read_text())
    assert previous_register["observed_head_for_traceability_only"] == observed_head
    assert previous_register["observed_tree_for_identity_only"] == observed_tree
    recorded = {
        row["path"]: row for row in map(json.loads, (OUT / LEDGER).read_text().splitlines())}
    assert set(recorded) == set(paths)
for path in paths:
    if recorded is not None:
        current[path] = recorded[path]
        continue
    target = SOURCE / path
    old = prior.get(path)
    is_database_state = bool(re.search(r"\.(?:db|sqlite|sqlite3)(?:-(?:wal|shm))?$", path))
    do_not_reopen = path == excluded_archive or is_database_state
    same_recorded_tree = bool(old and old["revision"] == observed_head)
    if do_not_reopen and same_recorded_tree:
        # Git object identity reuses the previous verified SHA-256 without
        # reopening an excluded archive or inspecting database rows.
        content_hash = old["sha256"]
        size = old["bytes"]
        identity_method = "same Git tree object and prior verified per-file SHA-256; body not reopened"
    elif path == excluded_archive:
        raise ValueError(f"STOP: excluded archive identity needs reconciliation: {path}")
    else:
        assert not target.is_symlink() and target.is_file(), path
        if is_database_state:
            content_hash = None
            identity_method = "current Git blob identity only; schema-only assessment pending"
        else:
            content_hash = hashlib.sha256(target.read_bytes()).hexdigest()
            identity_method = "current file SHA-256"
        size = target.stat().st_size
    matches = bool(old and old["sha256"] == content_hash)
    current[path] = {
        "path": path, "sha256": content_hash, "bytes": size,
        "git_blob": tree[path]["blob"], "identity_method": identity_method,
        "kind": old["kind"] if matches else "unclassified_pending",
        "historical_identity_match": matches,
        "content_inspection_status": (
            "excluded_archive_origin_no_body_reopened"
            if path == excluded_archive else
            old["content_inspection_status"] if matches else
            "schema_only_assessment_pending" if is_database_state else
            "content_assessment_pending"),
        "historical_evidence_ref": "source-files.jsonl" if matches else None,
    }

evidence = [
    row for row in json.loads((OUT / "source-evidence.json").read_text())
    if row["repository"] == NAME and row["path"] in current
    and row["sha256"] == current[row["path"]]["sha256"]
]
historical_evidence_ids = [row["id"] for row in evidence]
assessment_refs = collections.defaultdict(list)
for row in evidence:
    assessment_refs[row["path"]].append({
        "file": "source-evidence.json", "record_id": row["id"],
        "sha256": row["sha256"],
    })
overrides_path = OUT / (
    "current-content-assessments.json" if NAME == "jawnarch"
    else f"current-{NAME}-assessments.json")
overrides = (
    json.loads(overrides_path.read_text())["files"]
    if overrides_path.exists() else [])
override_sources = {row["id"]: overrides_path.name for row in overrides}
manual_review_refs = []
for session_path in sorted((OUT / "assessments").glob("*.json")):
    session = json.loads(session_path.read_text())
    if (session.get("schema_kind") == "direct_source_content_review_session"
            and session.get("repository") == REPOSITORY):
        manual_review_refs.append(str(session_path.relative_to(OUT)))
        overrides.extend(session["files"])
        override_sources.update({
            row["id"]: str(session_path.relative_to(OUT))
            for row in session["files"]
        })
workbooks_path = OUT / "workbook-content-inspection.json"
if NAME == "jawnarch" and workbooks_path.exists():
    for book in json.loads(workbooks_path.read_text())["workbooks"]:
        rows = sum(sheet["data_rows"] for sheet in book["sheets"])
        embedded = sum(sheet.get("embedded_sources", {}).get("logical_records", 0)
                       for sheet in book["sheets"])
        overrides.append({
            "id": "WORKBOOK-" + pathlib.Path(book["path"]).stem,
            "path": book["path"], "sha256": book["sha256"],
            "ledger_status": "workbook_cells_parsed_semantic_assessment_pending",
            "inspection_status": "all worksheet cells decoded; embedded texts reconstructed where present; semantic assessment pending",
            "finding": (
                f'All {len(book["sheets"])} sheets and {rows} data rows decoded without '
                f'execution; {embedded} embedded logical records reconstructed. '
                "Source-text digest checks are separately recorded in the workbook "
                "inspection ledger. No blanket semantic, authorial or runtime conclusion."),
        })
        override_sources["WORKBOOK-" + pathlib.Path(book["path"]).stem] = workbooks_path.name
stale_overrides = []
for row in overrides:
    if row["path"] not in current or row["sha256"] != current[row["path"]]["sha256"]:
        stale_overrides.append(row["path"])
        continue
    assessment_refs[row["path"]].append({
        "file": override_sources[row["id"]], "record_id": row["id"],
        "sha256": row["sha256"],
    })
    current[row["path"]]["content_inspection_status"] = row.get("ledger_status") or (
        "direct_full_file_context_assessed"
        if row["inspection_status"].startswith("direct full-file contextual assessment")
        else "structured_payload_content_parsed_semantic_assessment_pending")
    evidence = [existing for existing in evidence if existing["path"] != row["path"]]
    evidence.append(row)
for row in evidence:
    assert row["sha256"] == current[row["path"]]["sha256"], row["id"]
for path, row in current.items():
    row["assessment_history_refs"] = assessment_refs[path]
    if row["content_inspection_status"] == "direct_full_file_context_assessed":
        assert assessment_refs[path], f"STOP: full-review status without retained finding: {path}"

record = {
    "observed_at_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
    "review_basis": "current default branch; no historical commit selected as a constraint",
    "repository": REPOSITORY,
    "branch": BRANCH,
    "tracking_ref": upstream,
    "observed_head_for_traceability_only": observed_head,
    "observed_tree_for_identity_only": observed_tree,
    "current_checkout": str(SOURCE.relative_to(ROOT)),
    "branch_url": f"https://github.com/{REPOSITORY}/tree/{urllib.parse.quote(BRANCH, safe='')}",
    "tracked_files": len(paths),
    "per_file_sha256_matches": sum(row["historical_identity_match"] for row in current.values()),
    "per_file_ledger": LEDGER,
    "per_file_current_overrides": (
        [overrides_path.name] + manual_review_refs + (["workbook-content-inspection.json"] if NAME == "jawnarch" else [])
        if overrides else []),
    "origin_mapping": "Every current file occurrence is recorded. Historical findings are reused only for exact matching content; new/changed files remain pending.",
    "new_paths": sorted(set(current) - set(prior)),
    "modified_paths": sorted(path for path in current if path in prior and not current[path]["historical_identity_match"]),
    "historical_paths_absent_from_current_branch": sorted(set(prior) - set(current)),
    "stale_current_assessments_not_reused": stale_overrides,
    "per_file_status_counts": dict(collections.Counter(
        row["content_inspection_status"] for row in current.values())),
    "reused_historical_source_evidence_ids": [
        row["id"] for row in evidence if row["id"] in historical_evidence_ids],
    "current_source_evidence_ids": [row["id"] for row in evidence],
    "code_executed": False,
    "identity_mode": (
        "recorded SHA-256 reused under unchanged local Git tree; no network freshness or source-body recheck"
        if args.reuse_recorded_identities else "current checkout identity inspection"),
    "all_repository_currentness_claim": False,
    "refresh_rule": f"Refresh from {BRANCH} before the next source-review unit; reconcile changes rather than continuing at an old revision.",
}
(OUT / LEDGER).write_text("".join(
    json.dumps(row, ensure_ascii=False) + "\n" for row in current.values()))
(OUT / REGISTER).write_text(json.dumps(record, indent=2) + "\n")
lines = [
    f"# Current-branch {REPOSITORY} sources\n",
    f"These links follow `{REPOSITORY}` **{BRANCH}**, not a pinned commit. "
    "The observed identity and exact per-file reuse check are recorded in "
    f"[the current-source register]({REGISTER}). "
    "A branch may change later; old evidence is not automatically evidence of later changes.\n",
]
for row in evidence:
    url = (f"https://github.com/{REPOSITORY}/blob/{urllib.parse.quote(BRANCH, safe='')}/" +
           urllib.parse.quote(row["path"], safe="/"))
    if row.get("start_line"):
        url += f'#L{row["start_line"]}'
        if row.get("end_line"):
            url += f'-L{row["end_line"]}'
    lines.append(f'## {row["id"]}\n\n[{row["path"]}]({url})\n\n'
                 f'{row["finding"]}\n\nScope: {row["inspection_status"]}.\n')
(OUT / CITATIONS).write_text("\n".join(lines))
print(json.dumps({
    "repository": record["repository"], "branch": record["branch"],
    "tracked_files": len(paths), "exact_content_matches": record["per_file_sha256_matches"],
    "current_citations": len(evidence),
    "reused_historical_citations": len(record["reused_historical_source_evidence_ids"]),
    "review_counts": record["per_file_status_counts"],
}))
