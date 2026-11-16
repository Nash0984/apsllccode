#!/usr/bin/env python3
"""Read every saved rule record as data. Never import or execute source modules."""
import collections
import datetime
import hashlib
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[3]
OUT = ROOT / "docs/software-capability-review"
SOURCE = ROOT / "generated-artifacts/repository-review/current/jawnarch"
PREFIX = pathlib.Path("outputs/jawn-rule-source-inventory-2026-10-16")
TOKEN = re.compile(r'\s+|;[^\n]*|"(?:[^"]|"")*"|\|[^|]*\||[()]|[^\s();"|]+')


def digest(data):
    return hashlib.sha256(data).hexdigest()


def canonical(value):
    return json.dumps(value, sort_keys=True, ensure_ascii=False,
                      separators=(",", ":"), allow_nan=False)


def smt_forms(text):
    """Parse S-expression structure only; no solver, evaluator or source execution."""
    root, stack, position = [], [], 0
    stack.append(root)
    for match in TOKEN.finditer(text):
        if match.start() != position:
            raise ValueError(f"Unrecognized SMT token at offset {position}")
        position = match.end()
        token = match.group()
        if token.isspace() or token.startswith(";"):
            continue
        if token == "(":
            form = []
            stack[-1].append(form)
            stack.append(form)
        elif token == ")":
            if len(stack) == 1:
                raise ValueError("Unmatched closing parenthesis")
            stack.pop()
        else:
            stack[-1].append(token)
    if position != len(text) or len(stack) != 1:
        raise ValueError("Unterminated SMT token or form")
    return root


def inspect_tree(value, operators, references, keys):
    if isinstance(value, dict):
        keys.update(value.keys())
        if isinstance(value.get("op"), str):
            operators[value["op"]] += 1
        for key in ("fact", "ref"):
            if isinstance(value.get(key), str):
                references.add(f"{key}:{value[key]}")
        for child in value.values():
            inspect_tree(child, operators, references, keys)
    elif isinstance(value, list):
        for child in value:
            inspect_tree(child, operators, references, keys)


def smt_operators(value, result):
    if isinstance(value, list):
        if value and isinstance(value[0], str):
            result[value[0]] += 1
        for child in value:
            smt_operators(child, result)


assessment_path = OUT / "current-content-assessments.json"
previous = json.loads(assessment_path.read_text()) if assessment_path.exists() else {"files": []}
assessments = {entry["path"]: entry for entry in previous["files"]}
ledger, file_reports = [], []
for folder, count, array_key in [("jawn-iee", 6, "rules"), ("qc-platform", 10, "records")]:
    for part in range(1, count + 1):
        relative = PREFIX / folder / f"rules-{part:03}.json"
        raw = (SOURCE / relative).read_bytes()
        document = json.loads(raw)
        records = document[array_key]
        assert isinstance(records, list)
        report = {
            "path": str(relative), "sha256": digest(raw), "bytes": len(raw),
            "records": len(records), "body_types": collections.Counter(),
            "body_syntax_errors": 0,
            "inspection_status": "all structured records and bodies parsed; semantic and runtime review pending",
        }
        for index, record in enumerate(records):
            operators, references, node_keys = collections.Counter(), set(), collections.Counter()
            entry = {
                "file": str(relative), "file_sha256": report["sha256"],
                "json_pointer": f"/{array_key}/{index}",
                "inspection_status": "body_content_parsed; legal_semantics_and_execution_not_validated",
            }
            if folder == "jawn-iee":
                origin = pathlib.PurePosixPath(record["sourcePath"])
                assert not origin.is_absolute() and ".." not in origin.parts
                origin = pathlib.Path("artifacts/jawn-iee") / origin
                if not (SOURCE / origin).is_file():
                    raise FileNotFoundError(
                        f"STOP: {relative} /{array_key}/{index} expects {origin}")
                logic = record["z3Logic"]
                assert isinstance(logic, str)
                body_type = "smt_expression" if logic.strip() else "empty_formal_body"
                syntax_error = None
                try:
                    forms = smt_forms(logic)
                    smt_operators(forms, operators)
                except ValueError as error:
                    syntax_error = str(error)
                    report["body_syntax_errors"] += 1
                entry.update({
                    "rule_id": record["id"], "source_key": record["sourceKey"],
                    "origin_path": str(origin),
                    "origin_status": "file exists; full defining-body review pending",
                    "body_type": body_type, "body_sha256": digest(logic.encode()),
                    "body_hash_definition": "exact UTF-8 z3Logic string",
                    "rule_type": record["ruleType"],
                    "program": record["programCode"],
                    "jurisdiction": record["jurisdictionCode"],
                    "syntax_error": syntax_error,
                    "citation_present": bool(record.get("statutoryCitation")),
                    "effective_date_present": bool(record.get("effectiveDate")),
                    "export_payload_digest_matches": (
                        record["sourceDigest"] == "sha256:" +
                        digest(canonical(record["payload"]).encode())),
                    "saved_payload_contains_owner_approved_tier": "ownerApprovedTier" in record["payload"],
                    "manual_review_boundary": record["ruleType"] == "manual_review_required",
                })
            else:
                body = record["record"]
                body_type = "expression_tree" if "expr" in body else "parameter_value"
                selected = body["expr"] if "expr" in body else body["value"]
                inspect_tree(selected, operators, references, node_keys)
                entry.update({
                    "rule_id": body["id"], "body_type": body_type,
                    "kind": body["kind"], "unit": body["unit"],
                    "body_sha256": digest(canonical(selected).encode()),
                    "body_hash_definition": "canonical JSON value of expr or value; comparison only, not source-file identity",
                    "program": body.get("program"),
                    "jurisdiction": body.get("jurisdiction"),
                    "citation_present": bool(body.get("source", {}).get("citation")),
                    "effective_date_present": bool(body.get("effective", {}).get("from")),
                    "expression_references": sorted(references),
                    "expression_node_keys": dict(node_keys),
                    "privacy": "reviewer contacts, database IDs, and organizational metadata omitted",
                })
            entry["operators"] = dict(operators)
            report["body_types"][entry["body_type"]] += 1
            ledger.append(entry)
        report["body_types"] = dict(report["body_types"])
        file_reports.append(report)
        assessments[str(relative)] = {
            "id": f"EXPORT-{folder}-{part:03}",
            "path": str(relative), "sha256": report["sha256"],
            "start_line": 1, "end_line": len(raw.splitlines()),
            "inspection_status": "structured_payload_content_parsed; semantic_assessment_pending",
            "finding": (
                f'All {len(records)} saved records parsed as data, with per-record body type, '
                "identity and syntax/shape observations. This is not a completed contextual "
                "semantic, legal, runtime, status or reuse assessment."),
        }

# Manually assessed source findings already in the ledger remain identity-bound.
# Never replace their hashes with later branch contents during regeneration:
# only a new actual source read can establish a new contextual assessment.

summary = {
    "observed_at_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
    "source_repository": "Nash0984/jawnarch", "source_branch": "main",
    "scope": "all records in sixteen retained export files; not all rules in the repository",
    "files": file_reports, "record_occurrences": len(ledger),
    "body_types": dict(collections.Counter(row["body_type"] for row in ledger)),
    "body_comparison_groups": {
        kind: len({row["body_sha256"] for row in ledger if row["body_type"] == kind})
        for kind in sorted({row["body_type"] for row in ledger})
    },
    "identities_do_not_merge_origins": True,
    "semantic_assessment_complete": False,
    "current_runtime_or_approval_status_established": False,
    "stored_exports_are_not_live_database_queries": True,
    "privacy": "No reviewer contact values or agency/database row IDs are included.",
}
(OUT / "rule-export-records.jsonl").write_text(
    "".join(json.dumps(row, ensure_ascii=False) + "\n" for row in ledger))
(OUT / "rule-export-inspection.json").write_text(json.dumps(summary, indent=2) + "\n")
assessment_path.write_text(json.dumps({
    "repository": "Nash0984/jawnarch", "branch": "main",
    "files": list(assessments.values()),
}, indent=2) + "\n")
print(json.dumps({
    "files": len(file_reports), "records": len(ledger),
    "body_types": summary["body_types"],
    "body_comparison_groups": summary["body_comparison_groups"],
    "syntax_errors": sum(row["body_syntax_errors"] for row in file_reports),
    "semantic_assessment_complete": False,
}))
