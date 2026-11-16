#!/usr/bin/env python3
"""Preserve existing research as data; never execute or extend the source audit."""
import argparse
import base64
import collections
import datetime
import hashlib
import json
import pathlib
import re
import subprocess
import zipfile

ROOT = pathlib.Path(__file__).resolve().parents[3]
BASE = ROOT / "docs/software-capability-review"
HANDOFF = BASE / "handoff"
STAGING = ROOT / "generated-artifacts/software-handoff"
PAYLOADS = STAGING / "payloads"
EXTERNAL = [
    ".agents/outputs/portfolio-repository-review.md",
    ".local/tasks/task-36.md", ".local/tasks/close-software-evidence-gaps.md",
    ".local/tasks/map-software-work-for-websites.md",
    ".local/tasks/software-work-drive-source-index.md",
    "docs/portfolio-software-design-record.md",
    ".agents/memory/MEMORY.md", ".agents/memory/jawn-portfolio-evidence.md",
    ".agents/memory/rule-body-inventory.md", ".agents/memory/integration-access.md",
    ".agents/memory/source-review-freshness.md", ".agents/memory/evidence-generation.md",
]
HISTORY_PATHS = [
    "docs/software-capability-review", ".agents/outputs/portfolio-repository-review.md",
    ".local/tasks/task-36.md", ".local/tasks/close-software-evidence-gaps.md",
    ".local/tasks/map-software-work-for-websites.md",
    ".local/tasks/software-work-drive-source-index.md", "docs/portfolio-software-design-record.md",
]
SELF_OUTPUTS = {"preservation-manifest.json", "verification.json", "package.json"}


def sha(raw):
    return hashlib.sha256(raw).hexdigest()


def encoded(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + "\n").encode()


def save(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(encoded(value))


def git(*arguments):
    return subprocess.check_output(
        ["git", "-c", "core.hooksPath=/dev/null", "-C", str(ROOT), *arguments])


def scrub(raw, source):
    """Portable copy only: originals are untouched; redaction is not privacy certification."""
    text = raw.decode("utf-8")
    redactions = collections.Counter()
    patterns = [
        ("contact", r"(?<![\w.+-])[\w.+-]{1,128}@[\w.-]{1,253}\.[A-Za-z]{2,63}\b"),
        ("regulated_identifier", r"\b\d{3}-\d{2}-\d{4}\b"),
        ("private_key", r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----[\s\S]+?-----END (?:RSA |EC |OPENSSH )?PRIVATE KEY-----"),
        ("credential_token", r"\b(?:gh[pousr]_[A-Za-z0-9]{30,}|sk-[A-Za-z0-9_-]{24,}|AIza[A-Za-z0-9_-]{30,})\b"),
        ("url_credentials", r"(?:https?|postgres(?:ql)?|mysql)://[^\s/:]+:[^\s/@]+@"),
    ]
    for kind, pattern in patterns:
        def replace(match):
            redactions[kind] += 1
            return f"[redacted-{kind}]" + "\n" * match.group().count("\n")
        text = re.sub(pattern, replace, text)
    if source.endswith(".html") and ";base64," in text:
        def embedded_download(match):
            tag = match.group()
            filename = re.search(r'\bdownload="([^"]+)"', tag)
            data_url = re.search(r'data:[^";]+;base64,([A-Za-z0-9+/=]+)', tag)
            if not filename or not data_url:
                return tag
            child = base64.b64decode(data_url.group(1), validate=True)
            # These are the previous report's UTF-8 research attachments, not
            # arbitrary archive members. Refuse opaque binary attachments.
            child.decode("utf-8")
            sanitized, changes = scrub(child, source + "#embedded/" + filename.group(1))
            for key, count in changes.items():
                redactions["embedded_" + key] += count
            if not changes:
                return tag
            return (tag[:data_url.start(1)] + base64.b64encode(sanitized).decode()
                    + tag[data_url.end(1):])
        text = re.sub(r"<a\b[^>]*>", embedded_download, text)
    if source.endswith("software-work-drive-source-index.md"):
        # The canonical archive register retains IDs and hashed filenames.
        # Do not circulate its older raw filename inventory.
        redactions["raw_drive_inventory"] += 1
        text = (
            "# Protected original Drive inventory\n\n"
            f"Original project path: {source}\nOriginal SHA-256: {sha(raw)}\n\n"
            "Raw filenames are not exported. Use drive-archive-register.json and "
            "non-github-sources.json for source identities, links and inspection states. "
            "The original remains in the project and its Git history; this is an explicit "
            "privacy-limited copy, not recovered archive content.\n")
    return text.encode(), dict(redactions)


def persist_payload(key, raw, source):
    clean, redactions = scrub(raw, source)
    target = PAYLOADS / key
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(clean)
    return {
        "source": source, "original_sha256": sha(raw), "original_bytes": len(raw),
        "payload": str(target.relative_to(ROOT)), "payload_sha256": sha(clean),
        "payload_bytes": len(clean), "redactions": redactions,
    }


def prepare():
    HANDOFF.mkdir(parents=True, exist_ok=True)
    parents = {}

    def parent(text, origin, kind, context):
        clean = scrub(text.encode(), origin["path"])[0].decode()
        identity = sha(encoded({"text": clean, "kind": kind, "context": context}))
        if identity not in parents:
            parents[identity] = {
                "id": "P-" + identity, "kind": kind, "text": clean,
                "context": context, "origins": [],
            }
        if origin not in parents[identity]["origins"]:
            parents[identity]["origins"].append(origin)

    def inspect_data(path, raw, origin):
        session = json.loads(raw) if "/assessments/" in path and path.endswith(".json") else None
        if (path.endswith("source-evidence.json")
                or re.search(r"current-(?:content|[^/]+)-assessments\.json$", path)
                or isinstance(session, dict) and session.get("schema_kind") == "direct_source_content_review_session"):
            data = session if session is not None else json.loads(raw)
            rows = data if isinstance(data, list) else data.get("files", [])
            for index, row in enumerate(rows):
                if "finding" not in row:
                    continue
                context = {
                           key: row.get(key) for key in [
                               "id", "repository", "revision", "path", "sha256",
                               "start_line", "end_line", "inspection_status", "ledger_status"]}
                if isinstance(data, dict):
                    context["repository"] = context["repository"] or data.get("repository")
                    context["branch"] = data.get("branch")
                parent(row["finding"], {**origin, "json_pointer": f"/{index}" if isinstance(data, list) else f"/files/{index}"},
                       "source_inspection_finding", context)
        if path.endswith(".md"):
            text = scrub(raw, path)[0].decode()
            # Preserve every paragraph and its complete parent context. These are
            # navigation records, never newly validated independent assertions.
            for match in re.finditer(r"\S[\s\S]*?(?=\n\s*\n|\Z)", text):
                parent(match.group(), {
                    **origin, "start_line": text.count("\n", 0, match.start()) + 1,
                    "end_line": text.count("\n", 0, match.end()) + 1,
                }, "retained_narrative_paragraph", {
                    "semantic_status": "original context only; not a new source assessment"})

    current_paths = sorted(path for path in BASE.rglob("*")
                           if path.is_file() and HANDOFF not in path.parents
                           and "__pycache__" not in path.parts)
    for path in current_paths:
        if path.suffix in {".md", ".json"}:
            inspect_data(str(path.relative_to(ROOT)), path.read_bytes(), {
                "path": str(path.relative_to(ROOT)), "version": "working_tree",
                "document_sha256": sha(path.read_bytes())})

    commits = git("log", "--all", "--format=%H", "--", *HISTORY_PATHS).decode().splitlines()
    versions = {}
    for commit in commits:
        for item in git("ls-tree", "-rz", commit, "--", *HISTORY_PATHS).split(b"\0"):
            if not item:
                continue
            metadata, path_bytes = item.split(b"\t", 1)
            mode, kind, blob = metadata.decode().split()
            path = path_bytes.decode()
            if kind != "blob" or "/handoff/" in path:
                continue
            versions.setdefault((path, blob), []).append(commit)
    history = []
    blob_cache = {}
    for (path, blob), origins in sorted(versions.items()):
        if blob not in blob_cache:
            raw = git("cat-file", "blob", blob)
            blob_cache[blob] = persist_payload(f"history/{blob}.txt", raw, path)
        item = {**blob_cache[blob], "source": path, "git_blob": blob, "commits": origins}
        history.append(item)
        raw = git("cat-file", "blob", blob) if (
            path.endswith((".md", "source-evidence.json", "assessments.json"))
            or "/assessments/" in path and path.endswith(".json")) else None
        if raw is not None:
            inspect_data(path, raw, {
                "path": path, "version": "historical_git_blob", "git_blob": blob,
                "commits": origins, "document_sha256": sha(raw),
                "portable_payload": item["payload"]})
    save(HANDOFF / "history-index.json", {
        "scope": HISTORY_PATHS, "reachable_research_commits": commits,
        "versions": history, "unavailable_scope": (
            "Unexported chat turns, inaccessible external versions and unreachable Git objects "
            "are not invented. This index covers the retained project and reachable refs."),
    })

    cache_entries = []
    cache_paths = []
    cache_paths.extend(path for path in (ROOT / "generated-artifacts/repository-review").iterdir()
                       if path.is_file() and path.suffix in {
                           ".md", ".txt", ".json", ".jsonl", ".csv", ".html", ".py", ".log"})
    if (STAGING / "totality-input.json").is_file():
        cache_paths.append(STAGING / "totality-input.json")
    for directory in [
        ROOT / "generated-artifacts/repository-review/evidence",
        ROOT / "generated-artifacts/repository-review/summaries",
        ROOT / "generated-artifacts/software-review",
    ]:
        if directory.exists():
            cache_paths.extend(path for path in directory.iterdir() if path.is_file()
                               and path.suffix in {".md", ".txt", ".json", ".csv", ".html"})
    for path in sorted(cache_paths):
        source = str(path.relative_to(ROOT))
        raw = path.read_bytes()
        key = f"cache/{sha(source.encode())}-{path.name}"
        cache_entries.append(persist_payload(key, raw, source))
        if path.suffix == ".md":
            inspect_data(source, raw, {
                "path": source, "version": "retained_analysis_cache",
                "document_sha256": sha(raw), "portable_payload": cache_entries[-1]["payload"]})
    save(HANDOFF / "cache-output-index.json", {
        "entries": cache_entries,
        "meaning": "Preserved agent-produced summaries/extracts, not new semantic review.",
        "not_exported": "Raw repository checkouts, excluded sidecar bodies, database rows, binaries and credentials.",
    })

    extra_entries = []
    for name in EXTERNAL:
        path = ROOT / name
        if not path.is_file():
            extra_entries.append({"source": name, "status": "missing_expected_input"})
            continue
        raw = path.read_bytes()
        extra_entries.append(persist_payload("external/" + name, raw, name))
        if path.suffix == ".md":
            inspect_data(name, raw, {
                "path": name, "version": "working_tree_external_input",
                "document_sha256": sha(raw), "portable_payload": extra_entries[-1]["payload"]})
    save(HANDOFF / "external-input-index.json", {"entries": extra_entries})

    finalize_records(parents, {
        "reachable_research_commits": len(commits),
        "historical_path_versions": len(history),
        "historical_unique_blobs": len(blob_cache),
        "retained_cache_outputs": len(cache_entries),
        "input_mode": "original_recovery",
    })


def finalize_records(parents, counts):
    with (HANDOFF / "finding-parents.jsonl").open("w") as output:
        for record in parents.values():
            output.write(json.dumps(record, ensure_ascii=False) + "\n")
    atoms = 0
    with (HANDOFF / "finding-atoms.jsonl").open("w") as output:
        for record in parents.values():
            text = record["text"]
            boundaries = [0] + [match.end() for match in re.finditer(
                r"(?<=[.!?;])\s+(?=[A-Z0-9`(\[])", text)] + [len(text)]
            for index, (start, end) in enumerate(zip(boundaries, boundaries[1:])):
                if start == end:
                    continue
                output.write(json.dumps({
                    "id": f'{record["id"]}:F{index}', "parent_id": record["id"],
                    "start": start, "end": end, "text": text[start:end],
                    "meaning": "exact parent-text fragment; parent context and original scope required; not a newly verified claim",
                }, ensure_ascii=False) + "\n")
                atoms += 1

    queue_count = 0
    with (HANDOFF / "remaining-work.jsonl").open("w") as output:
        summary = json.loads((BASE / "current-repository-summary.json").read_text())
        for repository in summary["repositories"]:
            register = json.loads((BASE / repository["register"]).read_text())
            for index, line in enumerate((BASE / register["per_file_ledger"]).read_text().splitlines()):
                row = json.loads(line)
                status = row["content_inspection_status"]
                if status in {"direct_full_file_context_assessed", "excluded_archive_origin_no_body_reopened"}:
                    continue
                output.write(json.dumps({
                    "id": "W-" + sha(f'{repository["repository"]}:{row["path"]}:{row["sha256"]}'.encode()),
                    "kind": "file_occurrence", "repository": repository["repository"],
                    "path": row["path"], "sha256": row["sha256"], "git_blob": row.get("git_blob"),
                    "recorded_status": status, "ledger": register["per_file_ledger"],
                    "line": index + 1, "action": "assess current content or assign an evidence-based allowed disposition; do not treat parsing or a prior bounded citation as full review",
                }) + "\n")
                queue_count += 1
        for index, archive in enumerate(json.loads((BASE / "drive-archive-register.json").read_text())["archives"]):
            output.write(json.dumps({
                "id": "A-" + archive["id"], "kind": "archive_record",
                "archive_id": archive["id"], "url": archive["url"],
                "recorded_status": archive["content_inspection_status"],
                "source": "drive-archive-register.json", "json_pointer": f"/archives/{index}",
                "action": "reconcile exact archive contents safely; prior user-confirmed review is not recovered per-file evidence",
            }) + "\n")
            queue_count += 1
    save(HANDOFF / "generation-summary.json", {
        "generated_at_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "parent_records": len(parents), "exact_text_fragments": atoms,
        "remaining_file_and_archive_records": queue_count,
        **counts,
        "source_research_extended": False,
    })


def refresh_retained():
    """Add current records to already recovered research; do not search history/caches."""
    parents = {
        row["id"].removeprefix("P-"): row
        for row in map(json.loads, (HANDOFF / "finding-parents.jsonl").read_text().splitlines())
    }
    original_ids = {row["id"] for row in parents.values()}

    def add(text, origin, kind, context):
        clean = scrub(text.encode(), origin["path"])[0].decode()
        identity = sha(encoded({"text": clean, "kind": kind, "context": context}))
        record = parents.setdefault(identity, {
            "id": "P-" + identity, "kind": kind, "text": clean,
            "context": context, "origins": [],
        })
        if origin not in record["origins"]:
            record["origins"].append(origin)

    # These are the current evidence package, not another recovery search.
    for path in sorted(BASE.rglob("*")):
        if not path.is_file() or "__pycache__" in path.parts or HANDOFF in path.parents:
            continue
        name = str(path.relative_to(ROOT))
        if path.suffix not in {".md", ".json"}:
            continue
        raw = path.read_bytes()
        origin = {"path": name, "version": "working_tree", "document_sha256": sha(raw)}
        if path.suffix == ".md":
            text = scrub(raw, name)[0].decode()
            for match in re.finditer(r"\S[\s\S]*?(?=\n\s*\n|\Z)", text):
                add(match.group(), {
                    **origin,
                    "start_line": text.count("\n", 0, match.start()) + 1,
                    "end_line": text.count("\n", 0, match.end()) + 1,
                }, "retained_narrative_paragraph", {
                    "semantic_status": "original context only; not a new source assessment"})
        else:
            data = json.loads(raw)
            if not (isinstance(data, dict)
                    and data.get("schema_kind") == "direct_source_content_review_session"):
                continue
            for index, row in enumerate(data["files"]):
                context = {key: row.get(key) for key in [
                    "id", "repository", "revision", "path", "sha256",
                    "start_line", "end_line", "inspection_status", "ledger_status"]}
                context["repository"] = context["repository"] or data["repository"]
                context["branch"] = data.get("branch")
                add(row["finding"], {**origin, "json_pointer": f"/files/{index}"},
                    "source_inspection_finding", context)

    assert original_ids <= {row["id"] for row in parents.values()}
    history = json.loads((HANDOFF / "history-index.json").read_text())
    cache = json.loads((HANDOFF / "cache-output-index.json").read_text())
    finalize_records(parents, {
        "reachable_research_commits": len(history["reachable_research_commits"]),
        "historical_path_versions": len(history["versions"]),
        "historical_unique_blobs": len({row["git_blob"] for row in history["versions"]}),
        "retained_cache_outputs": len(cache["entries"]),
        "previous_parent_records_preserved": len(original_ids),
        "input_mode": "reuse_previously_recovered_indices_and_payloads_no_recovery_search",
        "new_history_or_cache_search_performed": False,
    })


def seal():
    entries = []
    for path in sorted(BASE.rglob("*")):
        if not path.is_file() or "__pycache__" in path.parts:
            continue
        if path.parent == HANDOFF and path.name in SELF_OUTPUTS:
            continue
        name = str(path.relative_to(ROOT))
        entries.append(persist_payload("current/" + name, path.read_bytes(), name))
    for index in ["history-index.json", "cache-output-index.json", "external-input-index.json"]:
        data = json.loads((HANDOFF / index).read_text())
        entries.extend(data.get("versions", data.get("entries", [])))
    save(HANDOFF / "preservation-manifest.json", {
        "entries": entries, "self_exclusions": sorted(SELF_OUTPUTS),
        "scope": "All current evidence-package files, selected original inputs, reachable research-path history and retained agent-produced evidence/summaries.",
        "privacy": "Pattern redactions and protected Drive filename handling are explicit; this private handoff is not certified safe for public publication.",
        "not_included": "Raw project checkouts, real database rows, excluded archive bodies, unavailable chats and unrecovered external findings.",
    })


def bundle():
    manifest = json.loads((HANDOFF / "preservation-manifest.json").read_text())
    destination = STAGING / "software-evidence-handoff.zip"
    members = {}
    for entry in manifest["entries"]:
        if "payload" in entry:
            path = ROOT / entry["payload"]
            members[entry["payload"].split("/payloads/", 1)[1]] = path
    for name in ["preservation-manifest.json", "verification.json"]:
        members["handoff/" + name] = HANDOFF / name
    archive_manifest = []
    with zipfile.ZipFile(destination, "w", compression=zipfile.ZIP_DEFLATED) as archive:
        for name, path in sorted(members.items()):
            raw = path.read_bytes()
            archive.writestr(name, raw)
            archive_manifest.append({"member": name, "sha256": sha(raw), "bytes": len(raw)})
        readme = (
            "Software research handoff\n\n"
            "The original exhaustive audit is incomplete. This packet preserves retained research.\n"
            "Open current/docs/software-capability-review/report.html for the short report.\n"
            "Open current/docs/software-capability-review/handoff/README.md for coverage and reuse instructions.\n"
            "Do not search for earlier findings again without new owner direction.\n"
            "Use archive-manifest.json to verify every payload. This is a private research packet,\n"
            "not certification for public release, legal accuracy or working deployed software.\n"
        ).encode()
        archive.writestr("START-HERE.txt", readme)
        archive_manifest.append({"member": "START-HERE.txt", "sha256": sha(readme), "bytes": len(readme)})
        archive.writestr("archive-manifest.json", encoded(archive_manifest))
    with zipfile.ZipFile(destination) as archive:
        assert archive.testzip() is None
        for entry in archive_manifest:
            assert sha(archive.read(entry["member"])) == entry["sha256"]
    save(HANDOFF / "package.json", {
        "path": str(destination.relative_to(ROOT)), "sha256": sha(destination.read_bytes()),
        "bytes": destination.stat().st_size, "members": len(archive_manifest) + 1,
        "archive_crc_and_member_hashes_checked": True,
    })
    print(json.dumps(json.loads((HANDOFF / "package.json").read_text())))


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("phase", choices=["prepare", "refresh-retained", "seal", "bundle"])
    parser.add_argument("--authorize-new-recovery", action="store_true",
                        help="Only use after explicit new owner authorization to reopen recovery.")
    args = parser.parse_args()
    phase = args.phase
    if phase == "prepare" and not args.authorize_new_recovery:
        parser.error("Recovery searches are closed. Use refresh-retained to reuse the saved record.")
    {"prepare": prepare, "refresh-retained": refresh_retained, "seal": seal, "bundle": bundle}[phase]()
