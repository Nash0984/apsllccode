#!/usr/bin/env python3
"""Validate the current research unit, not any reviewed application's behavior."""
import collections
import datetime
import hashlib
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[3]
OUT = ROOT / "docs/software-capability-review"


def load(name):
    return json.loads((OUT / name).read_text())


source = load("current-jawnarch-source.json")
repository_summary = load("current-repository-summary.json")
aggregate = collections.Counter()
aggregate_files = 0
for repository in repository_summary["repositories"]:
    register = load(repository["register"])
    occurrence_rows = [
        json.loads(line) for line in (OUT / register["per_file_ledger"]).read_text().splitlines()]
    assert len(occurrence_rows) == register["tracked_files"]
    assert len({row["path"] for row in occurrence_rows}) == len(occurrence_rows)
    assert dict(collections.Counter(
        row["content_inspection_status"] for row in occurrence_rows)) == register["per_file_status_counts"]
    aggregate.update(register["per_file_status_counts"])
    aggregate_files += len(occurrence_rows)
assert aggregate_files == repository_summary["tracked_file_occurrences"]
assert dict(aggregate) == repository_summary["per_file_status_counts"]
assert not repository_summary["account_wide_github_inventory"]
assert not repository_summary["account_wide_replit_inventory"]
assert not (ROOT / "generated-artifacts/repository-review/current/og2/jawn-qc-sidecar.tar.gz").exists()
files = [json.loads(line) for line in (OUT / "current-jawnarch-files.jsonl").read_text().splitlines()]
assert len(files) == source["tracked_files"]
assert len({row["path"] for row in files}) == len(files)
assert dict(collections.Counter(row["content_inspection_status"] for row in files)) == source["per_file_status_counts"]
hashes = {row["path"]: row["sha256"] for row in files}
exports = load("rule-export-inspection.json")
records = [json.loads(line) for line in (OUT / "rule-export-records.jsonl").read_text().splitlines()]
assert len(records) == exports["record_occurrences"] == sum(file["records"] for file in exports["files"])
assert len({(row["file"], row["json_pointer"]) for row in records}) == len(records)
assert all(hashes[row["file"]] == row["file_sha256"] for row in records)
assert dict(collections.Counter(row["body_type"] for row in records)) == exports["body_types"]
assert all(row["manual_review_boundary"] for row in records if row["body_type"] == "empty_formal_body")
assert all(row["export_payload_digest_matches"] for row in records if "export_payload_digest_matches" in row)
assert not any(row.get("syntax_error") for row in records)
assert not re.search(r"[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}", json.dumps(records))

workbooks = load("workbook-content-inspection.json")
embedded_counts = collections.Counter()
sheet_count = data_rows = 0
for book in workbooks["workbooks"]:
    assert book["sha256"] == hashes[book["path"]]
    for sheet in book["sheets"]:
        sheet_count += 1
        data_rows += sheet["data_rows"]
        embedded = sheet.get("embedded_sources")
        if not embedded:
            continue
        statuses = embedded["record_statuses_in_logical_order"]
        assert len(statuses) == embedded["logical_records"]
        assert dict(collections.Counter(statuses)) == embedded["status_counts"]
        assert "M" not in statuses
        extra_rows = 0
        for split in embedded["split_records"]:
            assert split["first_physical_row"] == 2 + split["logical_record_index"] + extra_rows
            extra_rows += split["parts"] - 1
        assert len(statuses) + extra_rows == sheet["data_rows"]
        embedded_counts.update(statuses)

report = (OUT / "report.md").read_bytes()
word_count = len(report.decode().split())
assert 0 < word_count < 1500
documents = [
    "README.md", "report.md", "current-review-change-record.md",
    "rule-export-inspection.md", "current-jawnarch-sources.md",
    "jawnarch-component-map.md", "rule-body-recovery.md",
    "rule-source-context.md",
]
documents.extend(repository["citation_index"] for repository in repository_summary["repositories"]
                 if repository["citation_index"] not in documents)
for name in documents:
    for target in re.findall(r"\]\(([^)]+)\)", (OUT / name).read_text()):
        if re.match(r"(?:https?://|mailto:|#)", target):
            continue
        if target == "current-review-verification.json":
            continue  # This script writes its own linked result only after success.
        assert ((OUT / name).parent / target.split("#")[0]).exists(), (name, target)

result = {
    "verified_at_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
    "checks_passed": [
        "all five current repository inventories and aggregate status totals",
        "excluded sidecar archive absent from sparse working tree",
        "current per-file count, uniqueness and status totals",
        "export record identity, occurrence preservation, body-shape totals and saved digest agreement",
        "empty formal bodies explicitly remain manual-review boundaries",
        "no reviewer contact values in generated export ledger",
        "workbook identities, all logical/physical segment mappings and recovered-text digest statuses",
        "current Markdown report strictly below 1500 whitespace-delimited words",
        "local links in current review documents",
    ],
    "repository": "Nash0984/jawnarch", "branch": "main",
    "files": len(files), "per_file_status_counts": source["per_file_status_counts"],
    "known_current_repository_files": aggregate_files,
    "known_current_repository_count": len(repository_summary["repositories"]),
    "saved_export_records": len(records),
    "workbook_sheets": sheet_count, "workbook_data_rows": data_rows,
    "reconstructed_embedded_json_payloads": embedded_counts["J"],
    "reconstructed_yaml_texts_matching_saved_digest": embedded_counts["T"],
    "report": "report.md", "report_sha256": hashlib.sha256(report).hexdigest(),
    "report_word_count": word_count, "word_count_method": "whitespace-delimited",
    "application_code_executed": False,
    "semantic_or_runtime_validation_claimed": False,
    "whole_task_complete": False,
}
(OUT / "current-review-verification.json").write_text(json.dumps(result, indent=2) + "\n")
print(json.dumps(result))
