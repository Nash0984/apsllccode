#!/usr/bin/env python3
"""Verify preservation integrity and scope accounting, not application behavior."""
import collections
import datetime
import hashlib
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[3]
BASE = ROOT / "docs/software-capability-review"
HANDOFF = BASE / "handoff"


def load(name):
    return json.loads((HANDOFF / name).read_text())


def rows(name):
    return [json.loads(line) for line in (HANDOFF / name).read_text().splitlines()]


manifest = load("preservation-manifest.json")
checked_payloads = set()
privacy_limited_copies = []
for item in manifest["entries"]:
    if item.get("status") == "missing_expected_input":
        raise AssertionError(f'Missing expected original input: {item["source"]}')
    payload = ROOT / item["payload"]
    assert hashlib.sha256(payload.read_bytes()).hexdigest() == item["payload_sha256"], item["source"]
    checked_payloads.add(item["payload"])
    if item.get("redactions"):
        privacy_limited_copies.append({
            "source": item["source"], "redactions": item["redactions"],
            "original_sha256": item["original_sha256"]})
    if "/payloads/current/" in item["payload"]:
        source = ROOT / item["source"]
        assert hashlib.sha256(source.read_bytes()).hexdigest() == item["original_sha256"], item["source"]

parents = {row["id"]: row for row in rows("finding-parents.jsonl")}
assert len(parents) == len(rows("finding-parents.jsonl"))
fragments = collections.defaultdict(list)
atom_rows = rows("finding-atoms.jsonl")
assert len({row["id"] for row in atom_rows}) == len(atom_rows)
for atom in atom_rows:
    parent = parents[atom["parent_id"]]
    assert parent["text"][atom["start"]:atom["end"]] == atom["text"], atom["id"]
    fragments[atom["parent_id"]].append(atom)
for identity, parent in parents.items():
    parts = sorted(fragments[identity], key=lambda item: item["start"])
    assert "".join(part["text"] for part in parts) == parent["text"], identity
    assert parts[0]["start"] == 0 and parts[-1]["end"] == len(parent["text"])
    assert all(left["end"] == right["start"] for left, right in zip(parts, parts[1:]))

history = load("history-index.json")
recovered_inspection_ids = {
    row["context"]["id"] for row in parents.values()
    if row["kind"] == "source_inspection_finding"}
historical_inspections = json.loads((BASE / "source-evidence.json").read_text())
assert all(row["id"] in recovered_inspection_ids for row in historical_inspections)
assert {"LIVE-GROUP-D-REEXPORT", "LIVE-MONO-GROUP-D-SEED"} <= recovered_inspection_ids
new_session_ids = {
    row["id"]
    for path in (BASE / "assessments").glob("*.json")
    for session in [json.loads(path.read_text())]
    if isinstance(session, dict)
    and session.get("schema_kind") == "direct_source_content_review_session"
    for row in session["files"]
}
assert new_session_ids <= recovered_inspection_ids

queue = rows("remaining-work.jsonl")
assert len({row["id"] for row in queue}) == len(queue)
queued_files = {(row["repository"], row["path"]) for row in queue if row["kind"] == "file_occurrence"}
queued_archives = {row["archive_id"] for row in queue if row["kind"] == "archive_record"}
summary = json.loads((BASE / "current-repository-summary.json").read_text())
expected = set()
all_occurrences = 0
for repository in summary["repositories"]:
    register = json.loads((BASE / repository["register"]).read_text())
    for line in (BASE / register["per_file_ledger"]).read_text().splitlines():
        row = json.loads(line)
        all_occurrences += 1
        if row["content_inspection_status"] not in {
                "direct_full_file_context_assessed", "excluded_archive_origin_no_body_reopened"}:
            expected.add((repository["repository"], row["path"]))
assert queued_files == expected
archives = json.loads((BASE / "drive-archive-register.json").read_text())["archives"]
assert queued_archives == {row["id"] for row in archives}
assert all_occurrences == summary["tracked_file_occurrences"] == 11401
assert len(queued_archives) == len(archives) == 631
completed_count = summary["per_file_status_counts"]["direct_full_file_context_assessed"]
assert completed_count >= 23
coverage = json.loads((BASE / "coverage-state.json").read_text())
assert completed_count == coverage["current_per_file_status_counts"]["direct_full_file_context_assessed"]
assert coverage["task_complete"] is False and coverage["exhaustive_content_review"] is False
assert coverage["paused_at_gap_ref"] is None
assert load("resume.json")["scope_reduced"] is False
assert json.loads((BASE / "alabama-source-reference-gap.json").read_text())["user_direction_needed"] is False
assert not summary["account_wide_github_inventory"] and not summary["account_wide_replit_inventory"]

missing_links = []
for document in [HANDOFF / "README.md", BASE / "README.md", BASE / "report.md", BASE / "prior/notes-index.md"]:
    for target in re.findall(r"\]\(([^)]+)\)", document.read_text()):
        if re.match(r"(?:https?://|mailto:|#)", target):
            continue
        if document.parent == HANDOFF and target in {"package.json", "verification.json"}:
            continue  # This validator and the bundle phase emit their own records.
        if not (document.parent / target.split("#")[0]).exists():
            missing_links.append([str(document.relative_to(ROOT)), target])
assert not missing_links, missing_links
report = (BASE / "report.md").read_bytes()
word_count = len(report.decode().split())
assert word_count < 1500
assert f'data-markdown-sha256="{hashlib.sha256(report).hexdigest()}"' in (BASE / "report.html").read_text()

result = {
    "verified_at_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
    "result": "preservation_checks_passed_not_original_audit_completion",
    "unique_payloads_checked": len(checked_payloads),
    "reachable_research_commits": len(history["reachable_research_commits"]),
    "historical_path_versions": len(history["versions"]),
    "finding_parents": len(parents), "finding_fragments": len(atom_rows),
    "exact_parent_text_reconstruction": True,
    "historical_source_findings_preserved": len(historical_inspections),
    "latest_session_source_findings_preserved": len(new_session_ids),
    "current_file_occurrences": all_occurrences,
    "current_full_context_assessments": completed_count,
    "remaining_file_occurrences": len(queued_files),
    "archive_occurrences": len(queued_archives),
    "remaining_work_records": len(queue),
    "report_word_count": word_count, "report_count_method": "whitespace-delimited Markdown",
    "report_sha256": hashlib.sha256(report).hexdigest(),
    "report_html_identity_synchronized": True,
    "privacy_limited_copies": privacy_limited_copies,
    "checks": [
        "all manifest payloads have matching SHA-256 digests",
        "current original-file identities still match the preservation manifest",
        "all fragments reproduce their exact complete parents without gaps",
        "all 63 historical source findings, both seeds and every latest session finding are represented",
        "every unfinished current-file occurrence and every archive has a distinct queued record",
        "original incomplete status, full scope and accepted seed-gap resolution retained",
        "handoff navigation links resolve and report formats match the measured under-1500-word Markdown",
    ],
    "application_code_executed": False, "new_source_review_claimed": False,
    "account_wide_discovery_claimed": False, "original_audit_complete": False,
}
(HANDOFF / "verification.json").write_text(json.dumps(result, indent=2) + "\n")
print(json.dumps({key: value for key, value in result.items() if key != "privacy_limited_copies"}))
