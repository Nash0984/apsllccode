#!/usr/bin/env python3
"""Assemble/restore retained research; never executes reviewed source applications."""
import argparse
import concurrent.futures
import datetime
import hashlib
import json
import os
from pathlib import Path
import re
import urllib.error
import urllib.parse
import urllib.request

ROOT = Path(__file__).resolve().parents[3]
CORPUS = ROOT / "docs/software-evidence-corpus"
SIDECAR = "http://127.0.0.1:1106/object-storage/signed-object-url"
SECTIONS = {
    "01-products-and-components": "Products, components and interfaces",
    "02-cross-project-analysis": "Cross-project relationships and comparisons",
    "03-assessments": "Contextual implementation assessments",
    "04-source-and-coverage": "Source identities, coverage, catalogues and archives",
    "05-plans-and-decisions": "Requirements, plans, directions and dispositions",
    "06-preserved-work": "Prior findings, working outputs and workspace context",
    "07-methods-and-verification": "Methods, provenance and verification",
}
REVIEW = "docs/software-capability-review/"


def digest(data):
    return hashlib.sha256(data).hexdigest()


def encoded_path(path):
    return urllib.parse.quote(str(path), safe="/")


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n")


def safe_relative(path):
    value = Path(path)
    if value.is_absolute() or ".." in value.parts:
        raise ValueError("Unsafe relative corpus path")
    return value


def sign(bucket, name, method):
    expires = datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(minutes=15)
    data = json.dumps({
        "bucket_name": bucket, "object_name": name, "method": method,
        "expires_at": expires.isoformat(),
    }).encode()
    request = urllib.request.Request(
        SIDECAR, data=data, headers={"Content-Type": "application/json"}, method="POST"
    )
    with urllib.request.urlopen(request, timeout=45) as response:
        return json.load(response)["signed_url"]


def object_parts(uri):
    parsed = urllib.parse.urlsplit(uri)
    if parsed.scheme != "gs" or not parsed.netloc or not parsed.path.strip("/"):
        raise ValueError("Invalid private object identity")
    return parsed.netloc, parsed.path.lstrip("/")


def read_object(uri):
    bucket, name = object_parts(uri)
    with urllib.request.urlopen(sign(bucket, name, "GET"), timeout=90) as response:
        return response.read()


def store_object(data, bucket, prefix):
    sha = digest(data)
    name = f"{prefix}/software-evidence-corpus/sha256/{sha}"
    uri = f"gs://{bucket}/{name}"
    request = urllib.request.Request(
        sign(bucket, name, "PUT"), data=data, method="PUT",
        headers={"Content-Type": "application/octet-stream"},
    )
    with urllib.request.urlopen(request, timeout=90) as response:
        if response.status not in (200, 201):
            raise RuntimeError("Private object upload failed")
    if digest(read_object(uri)) != sha:
        raise RuntimeError("Private object read-back hash mismatch")
    return uri


def collection(source):
    """Navigation taxonomy only; this never establishes semantic assessment."""
    name = Path(source).name.lower()
    if source.startswith(REVIEW + "assessments/"):
        return "03-assessments"
    if "/tools/" in source or name in ("inventory.py", "reconcile.py"):
        return "07-methods-and-verification"
    if any(word in name for word in ("atlas", "component-map", "software-design")) or "/components/" in source:
        return "01-products-and-components"
    if "comparison" in name:
        return "02-cross-project-analysis"
    if source.startswith(".local/tasks/") or any(
        word in name for word in ("plan", "direction", "exclusion", "gap.", "limitations", "requirements")
    ):
        return "05-plans-and-decisions"
    if source.startswith(REVIEW + "prior/") or source.startswith("generated-artifacts/") or "/handoff/" in source:
        return "06-preserved-work"
    if source.startswith(REVIEW) and any(
        word in name for word in ("source", "coverage", "catalogue", "register", "identity",
                                  "repositor", "discovery", "inspection", "artifact", "listing", "reconciliation")
    ):
        return "04-source-and-coverage"
    return "06-preserved-work"


def gather():
    found = set()
    for path in (ROOT / "docs").rglob("*"):
        if path.is_file() and not path.is_relative_to(CORPUS):
            found.add(path)
    work = ROOT / "generated-artifacts/repository-review"
    found.update(path for path in work.glob("*") if path.is_file())
    for base in (work / "evidence", work / "summaries", ROOT / "generated-artifacts/software-review",
                 ROOT / ".agents/outputs"):
        found.update(path for path in base.rglob("*") if path.is_file())
    tasks = ROOT / ".local/tasks"
    for path in tasks.glob("*.md"):
        if any(word in path.name for word in ("software", "evidence", "task-94", "task-36")):
            found.add(path)
    historical_references = []
    # Reuse exact retained indices; no Git/Drive/history recovery or repository traversal.
    for name in ("external-input-index.json", "cache-output-index.json", "preservation-manifest.json"):
        index = json.loads((ROOT / REVIEW / "handoff" / name).read_text())
        for item in index["entries"]:
            for key in ("source", "payload"):
                if not item.get(key):
                    continue
                relative = safe_relative(item[key])
                path = ROOT / relative
                if path.is_file():
                    found.add(path)
                else:
                    historical_references.append({
                        "index": REVIEW + "handoff/" + name,
                        "reference_field": key, "path": str(relative),
                        "historical_sha256": item.get("payload_sha256" if key == "payload" else "original_sha256"),
                        "disposition": "Historical reference is not a delivered original file. Preserve retained findings and the existing delivery/decision records; no recovery attempted.",
                    })
    # Exclude interpreter caches, never evidence or unrecognized source content.
    found = {path for path in found if "__pycache__" not in path.parts and path.suffix != ".pyc"}
    for path in found:
        if path.is_symlink() or not path.resolve().is_relative_to(ROOT):
            raise RuntimeError("Unexpected link in selected research inputs: " + str(path.relative_to(ROOT)))
    return sorted(found), historical_references


def navigation(entries):
    for section, title in SECTIONS.items():
        selected = [entry for entry in entries if entry["collection"] == section]
        lines = [f"# {title}", "", "Preserved records keep their original content and evidence qualifications.",
                 "These groupings organize documents; they do not promote inventories or declarations into assessed behavior.",
                 "Use the original-path view when following legacy relative links.", "",
                 "| Retained record | Original location |", "| --- | --- |"]
        for entry in selected:
            relative = os.path.relpath(CORPUS / entry["mirror_path"], CORPUS / section)
            label = Path(entry["source"]).name.replace("|", "\\|")
            lines.append(f"| [{label}]({encoded_path(relative)}) | `{entry['source']}` |")
        path = CORPUS / section / "index.md"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text("\n".join(lines) + "\n")


def materialize(entry, data):
    if digest(data) != entry["sha256"] or len(data) != entry["bytes"]:
        raise RuntimeError("Payload identity mismatch: " + entry["source"])
    for key in ("canonical_path", "mirror_path"):
        path = CORPUS / safe_relative(entry[key])
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)


def assemble():
    if not (ROOT / REVIEW).exists():
        raise SystemExit(
            "assemble needs the removed " + REVIEW + " folder. Restore it first with: "
            "git checkout 9b0cb4f -- docs/software-capability-review "
            "(all operations also need the Replit object-storage sidecar at " + SIDECAR + ")"
        )
    inputs, references = gather()
    private = os.environ.get("PRIVATE_OBJECT_DIR", "").strip("/")
    if not private or "/" not in private:
        raise RuntimeError("Private App Storage must be configured before corpus assembly.")
    bucket, prefix = private.split("/", 1)
    entries, bodies = [], {}
    sensitive = re.compile(rb"(?:-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|ghp_[A-Za-z0-9]{36}\b|AKIA[A-Z0-9]{16}\b)")
    for path in inputs:
        data = path.read_bytes()
        if sensitive.search(data):
            raise RuntimeError("Credential-shaped content requires safe handling: " + str(path.relative_to(ROOT)))
        source = path.relative_to(ROOT).as_posix()
        sha = digest(data)
        bodies.setdefault(sha, data)
        section = collection(source)
        entries.append({
            "source": source, "collection": section, "sha256": sha, "bytes": len(data),
            "canonical_path": f"{section}/records/{source}",
            "mirror_path": "08-original-paths/" + source,
            "evidence_status": "Preserved at original inspection depth; navigation does not confer assessment credit.",
        })
    identities = {}
    previous_manifest = CORPUS / "07-methods-and-verification/manifest.json"
    previous_receipt = CORPUS / "07-methods-and-verification/storage-receipt.json"
    if previous_manifest.is_file() and previous_receipt.is_file():
        previous_bytes = previous_manifest.read_bytes()
        receipt = json.loads(previous_receipt.read_text())
        if digest(previous_bytes) != receipt["manifest_sha256"]:
            raise RuntimeError("Prior corpus receipt no longer matches its manifest")
        for entry in json.loads(previous_bytes)["entries"]:
            if entry["sha256"] in bodies:
                identities[entry["sha256"]] = entry["private_object_uri"]
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as executor:
        futures = {executor.submit(store_object, data, bucket, prefix): sha
                   for sha, data in bodies.items() if sha not in identities}
        for future in concurrent.futures.as_completed(futures):
            identities[futures[future]] = future.result()
    for entry in entries:
        entry["private_object_uri"] = identities[entry["sha256"]]
        materialize(entry, bodies[entry["sha256"]])
    for reference in references:
        historical_sha = reference["historical_sha256"]
        if historical_sha in identities:
            reference["exact_bytes_retained_at"] = identities[historical_sha]
            reference["disposition"] = (
                "Historical pathname is absent, but exact recorded bytes are retained in the corpus. "
                "This is content-identity reuse, not a claim that the historical path or context was recovered."
            )
    navigation(entries)
    timestamp = datetime.datetime.now(datetime.timezone.utc).isoformat()
    manifest = {
        "schema_version": 1, "assembled_at_utc": timestamp,
        "scope": "Collection and reorganization of existing retained work only; not completion of the original exhaustive software assessment.",
        "classification": "Private research, source excerpts and planning context; not approved for public release.",
        "source_roots": ["docs (excluding this corpus)", "generated-artifacts/repository-review top-level work files, evidence and summaries",
                         "generated-artifacts/software-review", ".agents/outputs", "relevant .local/tasks and exact retained-index inputs"],
        "excluded": ["Raw repository checkouts and source bundles", "Interpreter caches", "New source/Drive/Git-history recovery",
                     "Credentials and real database records", "Unrelated generated website/build/test assets"],
        "entries": entries,
        "file_occurrences": len(entries), "unique_payloads": len(bodies),
        "total_occurrence_bytes": sum(entry["bytes"] for entry in entries),
        "unique_payload_bytes": sum(map(len, bodies.values())),
        "historical_reference_dispositions": references,
        "semantic_review_complete": False,
        "known_unavailable_historical_payloads": json.loads(
            (ROOT / REVIEW / "handoff/delivery-status.json").read_text()
        )["unavailable_historical_payloads"],
    }
    encoded = (json.dumps(manifest, indent=2, ensure_ascii=False) + "\n").encode()
    manifest_path = CORPUS / "07-methods-and-verification/manifest.json"
    manifest_path.write_bytes(encoded)
    manifest_uri = store_object(encoded, bucket, prefix)
    write_json(CORPUS / "07-methods-and-verification/storage-receipt.json", {
        "manifest_sha256": digest(encoded), "manifest_private_object_uri": manifest_uri,
        "payload_verification": "Every distinct payload was uploaded and downloaded again; SHA-256 matched.",
        "public_access": "Not granted; no public route or ACL was created.",
        "restore": "python docs/software-evidence-corpus/07-methods-and-verification/corpus.py restore",
    })
    print(json.dumps({key: manifest[key] for key in
                      ("file_occurrences", "unique_payloads", "total_occurrence_bytes", "unique_payload_bytes")}))


def verify():
    manifest = json.loads((CORPUS / "07-methods-and-verification/manifest.json").read_text())
    receipt = json.loads((CORPUS / "07-methods-and-verification/storage-receipt.json").read_text())
    if digest((CORPUS / "07-methods-and-verification/manifest.json").read_bytes()) != receipt["manifest_sha256"]:
        raise RuntimeError("Manifest does not match storage receipt")
    if digest(read_object(receipt["manifest_private_object_uri"])) != receipt["manifest_sha256"]:
        raise RuntimeError("Durable manifest read-back failed")
    for entry in manifest["entries"]:
        for key in ("canonical_path", "mirror_path"):
            path = CORPUS / safe_relative(entry[key])
            data = path.read_bytes()
            if len(data) != entry["bytes"] or digest(data) != entry["sha256"]:
                raise RuntimeError("Local preserved payload mismatch: " + entry["source"])
    current, _ = gather()
    if {path.relative_to(ROOT).as_posix() for path in current} != {entry["source"] for entry in manifest["entries"]}:
        raise RuntimeError("Selected work set changed after assembly")
    for entry in manifest["entries"]:
        if digest((ROOT / entry["source"]).read_bytes()) != entry["sha256"]:
            raise RuntimeError("An input changed after assembly: " + entry["source"])
    checked = 0
    documents = [CORPUS / "README.md", *CORPUS.glob("00-start-here/*.md"),
                 *CORPUS.glob("*/index.md"), CORPUS / "07-methods-and-verification/README.md"]
    for path in documents:
        for url in re.findall(r"\]\(([^)]+)\)", path.read_text()):
            if not (path.parent / urllib.parse.unquote(url)).is_file():
                raise RuntimeError("Generated navigation link missing")
            checked += 1
    # Confirm a stored object is not anonymously readable. Never print a signed URL.
    first = manifest["entries"][0]
    bucket, name = object_parts(first["private_object_uri"])
    anonymous = "https://storage.googleapis.com/" + encoded_path(bucket + "/" + name)
    try:
        with urllib.request.urlopen(anonymous, timeout=30):
            raise RuntimeError("Unexpected anonymous access to private corpus")
    except urllib.error.HTTPError as error:
        if error.code not in (401, 403, 404):
            raise
    result = {
        "collection_integrity": "passed", "original_bytes_unchanged": True,
        "local_canonical_and_original_path_copies_verified": len(manifest["entries"]),
        "generated_navigation_links_checked": checked,
        "private_manifest_readback": "passed", "anonymous_object_access": "denied",
        "semantic_review_complete": False,
        "verification_boundary": "These are collection, storage and navigation checks only, not new source analysis or application tests.",
    }
    report_words = len((CORPUS / "00-start-here/assessment.md").read_text().split())
    if report_words >= 1500:
        raise RuntimeError("Plain-language assessment exceeds its word limit")
    result["assessment_word_count_including_headings_and_notes"] = report_words
    write_json(CORPUS / "07-methods-and-verification/verification.json", result)
    print(json.dumps(result))


def restore(destination=None):
    manifest = json.loads((CORPUS / "07-methods-and-verification/manifest.json").read_text())
    # Verify the trusted manifest before following its object identities or paths.
    receipt = json.loads((CORPUS / "07-methods-and-verification/storage-receipt.json").read_text())
    if digest((CORPUS / "07-methods-and-verification/manifest.json").read_bytes()) != receipt["manifest_sha256"]:
        raise RuntimeError("Manifest integrity failure")
    output = CORPUS if destination is None else ROOT / safe_relative(destination)
    output.mkdir(parents=True, exist_ok=True)
    by_hash = {}
    for entry in manifest["entries"]:
        by_hash.setdefault(entry["sha256"], []).append(entry)
    def restore_group(group):
        data = read_object(group[0]["private_object_uri"])
        for entry in group:
            if digest(data) != entry["sha256"] or len(data) != entry["bytes"]:
                raise RuntimeError("Restore identity failure")
            for key in ("canonical_path", "mirror_path"):
                path = output / safe_relative(entry[key])
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(data)
                if digest(path.read_bytes()) != entry["sha256"]:
                    raise RuntimeError("Restored file identity failure")
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as executor:
        list(executor.map(restore_group, by_hash.values()))
    if destination is None:
        navigation(manifest["entries"])
    else:
        for name in ("manifest.json", "storage-receipt.json"):
            path = output / "07-methods-and-verification" / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes((CORPUS / "07-methods-and-verification" / name).read_bytes())
        write_json(CORPUS / "07-methods-and-verification/restore-verification.json", {
            "status": "passed",
            "destination": destination,
            "restored_occurrences": len(manifest["entries"]),
            "distinct_payloads_downloaded": len(by_hash),
            "copies_per_occurrence": 2,
            "verified_after_write": True,
            "scope": "Cold restoration to a separate local directory using only the manifest and private stored payloads, without copying from original workspace records.",
            "access_boundary": "Verified in this authorized workspace; another workspace must have private bucket access.",
        })
    print("Restored all corpus payloads with original-byte hash verification.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("operation", choices=("assemble", "verify", "restore"))
    parser.add_argument("--destination", help="Optional workspace-relative staging folder for restore.")
    arguments = parser.parse_args()
    if arguments.destination and arguments.operation != "restore":
        parser.error("--destination is supported only for restore")
    if arguments.operation == "restore":
        restore(arguments.destination)
    else:
        {"assemble": assemble, "verify": verify}[arguments.operation]()
