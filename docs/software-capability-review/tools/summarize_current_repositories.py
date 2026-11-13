#!/usr/bin/env python3
"""Summarize explicitly discovered current repositories, not an account inventory."""
import collections
import datetime
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[1]
names = ["jawnarch", "qc_platform", "JAWNmono1", "income-verification-screens", "og2"]
records, counts, references = [], collections.Counter(), {}
for name in names:
    ref = f"current-{name}-source.json"
    record = json.loads((OUT / ref).read_text())
    assert record["repository"] == f"Nash0984/{name}"
    assert sum(record["per_file_status_counts"].values()) == record["tracked_files"]
    records.append({
        "repository": record["repository"], "branch": record["branch"],
        "observed_at_utc": record["observed_at_utc"], "register": ref,
        "tracked_files": record["tracked_files"],
        "historical_exact_identity_matches": record["per_file_sha256_matches"],
        "citation_index": f"current-{name}-sources.md",
    })
    counts.update(record["per_file_status_counts"])
    references[record["repository"]] = ref
summary = {
    "created_at_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
    "review_basis": "Current default branches of five explicitly known in-scope repositories; not old commits.",
    "repositories": records,
    "tracked_file_occurrences": sum(record["tracked_files"] for record in records),
    "per_file_status_counts": dict(counts),
    "account_wide_github_inventory": False,
    "account_wide_replit_inventory": False,
    "excluded_repository_not_queried": "Nash0984/ogqc1",
    "excluded_archive": {
        "repository": "Nash0984/og2", "path": "jawn-qc-sidecar.tar.gz",
        "handling": "sparse checkout excludes its body; unchanged Git tree preserves prior verified identity without reopening it",
    },
    "semantic_review_complete": False,
}
(OUT / "current-repository-summary.json").write_text(json.dumps(summary, indent=2) + "\n")
coverage = json.loads((OUT / "coverage-state.json").read_text())
coverage["current_branch_registers"] = references
coverage["current_repository_summary"] = "current-repository-summary.json"
coverage["current_tracked_file_occurrences"] = summary["tracked_file_occurrences"]
coverage["current_per_file_status_counts"] = dict(counts)
coverage["source_universe_status"] = (
    "Current default branches of five known in-scope repositories have file inventories; "
    "prior findings are reused only on exact identity. This is not account-wide enumeration. "
    "Workspace sources, archives, other scopes and most semantic assessment remain incomplete.")
# Never overwrite an accepted limitation, pause, or precise resume instruction.
(OUT / "coverage-state.json").write_text(json.dumps(coverage, indent=2) + "\n")
print(json.dumps({
    "repositories": len(records), "files": summary["tracked_file_occurrences"],
    "per_file_status_counts": dict(counts), "semantic_review_complete": False,
}))
