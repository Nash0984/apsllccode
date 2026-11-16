import collections
import csv
import hashlib
import json
import pathlib
import re

ROOT = pathlib.Path("generated-artifacts/repository-review/jawnarch")
OUT = pathlib.Path("generated-artifacts/repository-review")
manifest = json.loads((OUT / "evidence/manifest.json").read_text())
catalog = json.loads((ROOT / "governance/jawn-capability-catalog.json").read_text())
rows = []
for cap in catalog["capabilities"]:
    paths = cap.get("evidencePaths", [])
    rows.append({
        "id": cap["id"],
        "name": cap.get("sourceLabel", ""),
        "declared_status": cap.get("status", ""),
        "declared_owners": "; ".join(cap.get("ownerProductIds", [])),
        "groups": "; ".join(cap.get("capabilityGroupIds", [])),
        "evidence_paths": "; ".join(paths),
        "missing_paths": "; ".join(p for p in paths if not (ROOT / p).exists()),
        "acceptance_criteria": " | ".join(cap.get("acceptanceCriteria", [])),
        "declared_missing_scope": " | ".join(cap.get("missingScope", [])),
        "external_requirements": " | ".join(
            x if isinstance(x, str) else json.dumps(x, ensure_ascii=False)
            for x in cap.get("externalAuthorityRequirements", [])),
    })
with (OUT / "capability-catalogue.csv").open("w") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0]))
    w.writeheader()
    w.writerows(rows)

# Preserve every corresponding implementation instead of deduplicating it.
iee = [f for f in manifest["files"] if f["path"].startswith("artifacts/jawn-iee/source/")]
by_base = collections.defaultdict(list)
for f in iee:
    by_base[pathlib.PurePosixPath(f["path"]).name].append(f)
comparisons = []
for f in manifest["files"]:
    path = f["path"]
    if not path.startswith(("artifacts/jawn-quality-control/source/",
                            "artifacts/jawn-vita-efile-diy/server/")):
        continue
    if f["kind"] != "source":
        continue
    matches = by_base.get(pathlib.PurePosixPath(path).name, [])
    for match in matches:
        a = (ROOT / path).read_text(errors="replace")
        b = (ROOT / match["path"]).read_text(errors="replace")
        # A heuristic comparison only, not an AST or behavioral equivalence proof.
        clean = lambda t: re.sub(
            r"^\s*(?:import\b[\s\S]*?;|export\s+(?:\*|\{[\s\S]*?\})\s+from\s+[^;]+;)",
            "", t, flags=re.M
        ).strip()
        comparisons.append({
            "standalone_path": path,
            "integrated_path": match["path"],
            "same_file_bytes": f["sha256"] == match["sha256"],
            "same_after_import_removal_heuristic": clean(a) == clean(b),
            "standalone_lines": f.get("lines", 0),
            "integrated_lines": match.get("lines", 0),
        })
with (OUT / "implementation-comparisons.csv").open("w") as f:
    w = csv.DictWriter(f, fieldnames=list(comparisons[0]))
    w.writeheader()
    w.writerows(comparisons)

summary = {
    "commit": manifest["commit"],
    "catalogue_capabilities": len(rows),
    "catalogue_groups": len(catalog["capabilityGroups"]),
    "declared_status_counts": dict(collections.Counter(r["declared_status"] for r in rows)),
    "rows_with_missing_evidence_paths": sum(bool(r["missing_paths"]) for r in rows),
    "missing_evidence": [{"id": r["id"], "paths": r["missing_paths"]}
                         for r in rows if r["missing_paths"]],
    "overlap_pairs": len(comparisons),
    "byte_identical_pairs": sum(r["same_file_bytes"] for r in comparisons),
    "import_normalized_equal_pairs": sum(r["same_after_import_removal_heuristic"] for r in comparisons),
    "artifact_files": dict(collections.Counter(
        f["path"].split("/")[1] for f in manifest["files"]
        if f["path"].startswith("artifacts/"))),
}
(OUT / "reconciliation-summary.json").write_text(json.dumps(summary, indent=2))
print(json.dumps(summary, indent=2))
print("\nCAPABILITY GROUP COUNTS")
counts = collections.Counter(g for c in catalog["capabilities"] for g in c.get("capabilityGroupIds", []))
for g in catalog["capabilityGroups"]:
    print(g["name"], counts[g["id"]])
print("\nSAMPLE IMPLEMENTATION CONTRASTS")
for base in ["predictiveAnalytics.service.ts", "crossEnrollmentCalculator.service.ts",
             "churnRetraining.service.ts", "neuroSymbolicHybridGateway.ts",
             "fairnessAnalysis.service.ts", "qcEvaluator.ts"]:
    for r in comparisons:
        if pathlib.PurePosixPath(r["standalone_path"]).name == base:
            print(json.dumps(r))
