#!/usr/bin/env python3
"""Create and verify a portable, complete review folder without executing its contents."""
import hashlib
import importlib.util
import json
from pathlib import Path
import urllib.request
import zipfile

HERE = Path(__file__).resolve().parent
CORPUS = HERE.parent
WORKSPACE = CORPUS.parent.parent


def main():
    manifest = json.loads((HERE / "manifest.json").read_text())
    output = WORKSPACE / "generated-artifacts/software-evidence-delivery"
    output.mkdir(parents=True, exist_ok=True)
    archive_path = output / "software-evidence-corpus-complete.zip"
    receipt_path = HERE / "download-delivery.json"
    files = sorted(path for path in CORPUS.rglob("*")
                   if path.is_file() and path != receipt_path and "__pycache__" not in path.parts)
    if any(path.is_symlink() for path in files):
        raise RuntimeError("Unexpected symlink in delivery folder")
    with zipfile.ZipFile(archive_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as archive:
        for path in files:
            archive.write(path, "software-evidence-corpus/" + path.relative_to(CORPUS).as_posix())
    with zipfile.ZipFile(archive_path) as archive:
        if archive.testzip() is not None:
            raise RuntimeError("Download archive CRC verification failed")
        for entry in manifest["entries"]:
            for key in ("canonical_path", "mirror_path"):
                name = "software-evidence-corpus/" + entry[key]
                data = archive.read(name)
                if len(data) != entry["bytes"] or hashlib.sha256(data).hexdigest() != entry["sha256"]:
                    raise RuntimeError("Download archive payload mismatch")
    data = archive_path.read_bytes()
    sha = hashlib.sha256(data).hexdigest()
    spec = importlib.util.spec_from_file_location("corpus_storage", HERE / "corpus.py")
    storage = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(storage)
    bucket, existing = storage.object_parts(manifest["entries"][0]["private_object_uri"])
    prefix = existing.split("/software-evidence-corpus/sha256/", 1)[0]
    name = f"{prefix}/software-evidence-corpus/deliveries/software-evidence-corpus-complete-{sha[:16]}.zip"
    uri = f"gs://{bucket}/{name}"
    request = urllib.request.Request(
        storage.sign(bucket, name, "PUT"), data=data, method="PUT",
        headers={"Content-Type": "application/zip"},
    )
    with urllib.request.urlopen(request, timeout=120) as response:
        if response.status not in (200, 201):
            raise RuntimeError("Download archive private upload failed")
    if hashlib.sha256(storage.read_object(uri)).hexdigest() != sha:
        raise RuntimeError("Uploaded download archive failed full read-back verification")
    receipt = {
        "archive_path": archive_path.relative_to(WORKSPACE).as_posix(),
        "archive_sha256": sha, "archive_bytes": len(data),
        "archive_members": len(files), "retained_file_occurrences": len(manifest["entries"]),
        "payload_copies_verified_in_archive": len(manifest["entries"]) * 2,
        "archive_crc": "passed", "archive_payload_hashes": "passed",
        "private_archive_object": uri, "private_upload_full_readback": "passed",
        "archive_exclusion": "This external archive receipt is not embedded in the archive it hashes.",
        "use": "Download and extract; open software-evidence-corpus/README.md. No restore command or App Storage access is needed for the extracted folder.",
        "main_project_visibility": "Task branch files appear in the main project only after the task changes are applied.",
        "semantic_review_complete": False,
    }
    receipt_path.write_text(json.dumps(receipt, indent=2) + "\n")
    print(json.dumps({key: receipt[key] for key in
                      ("archive_path", "archive_bytes", "archive_members", "retained_file_occurrences",
                       "archive_crc", "archive_payload_hashes", "private_upload_full_readback")}))


if __name__ == "__main__":
    main()
