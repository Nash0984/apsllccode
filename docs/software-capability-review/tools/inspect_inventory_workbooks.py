#!/usr/bin/env python3
"""Stream retained XLSX data without formulas, macros, links, or application code."""
import collections
import hashlib
import io
import json
import pathlib
import posixpath
import re
import xml.etree.ElementTree as ET
import zipfile

ROOT = pathlib.Path(__file__).resolve().parents[3]
SOURCE = ROOT / "generated-artifacts/repository-review/current/jawnarch"
OUT = ROOT / "docs/software-capability-review"
CACHE = ROOT / "generated-artifacts/software-review"
PREFIX = pathlib.Path("outputs/jawn-rule-source-inventory-2026-10-16")
NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
REL_ID = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"
NOTES = {"Read me", "Verified findings", "Source families",
         "Decision evidence", "Excluded roots", "Processing issues"}
BOOKS = ["jawn-policy-rule-inventory.xlsx",
         "policyengine-us-candidate-corpus.xlsx",
         "policyengine-us-policy-tests.xlsx"]


def scrub(text):
    text = re.sub(r"[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}", "[contact omitted]", text)
    text = re.sub(r"\b\d{3}-\d{2}-\d{4}\b", "[identifier omitted]", text)
    return re.sub(r"https?://[^\s/@:]+:[^\s/@]+@", "https://[credentials omitted]@", text)


def read_xml(archive, name):
    raw = archive.read(name)
    if b"<!DOCTYPE" in raw.upper() or b"<!ENTITY" in raw.upper():
        raise ValueError(f"STOP: unsafe XML declaration in {name}")
    return raw


notes, books = [], []
for name in BOOKS:
    path = SOURCE / PREFIX / name
    book = {"path": str(PREFIX / name),
            "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
            "sheets": []}
    with zipfile.ZipFile(path) as archive:
        entries = archive.infolist()
        assert len(entries) < 2000
        assert sum(entry.file_size for entry in entries) < 200_000_000
        assert all(not entry.filename.startswith("/") and
                   ".." not in pathlib.PurePosixPath(entry.filename).parts
                   for entry in entries)
        book["macros_present_not_executed"] = any(
            entry.filename.endswith("vbaProject.bin") for entry in entries)
        shared = []
        if "xl/sharedStrings.xml" in archive.namelist():
            strings = ET.fromstring(read_xml(archive, "xl/sharedStrings.xml"))
            shared = ["".join(part.text or "" for part in item.iter()
                              if part.tag == "{" + NS["m"] + "}t")
                      for item in strings]
        relationships = ET.fromstring(read_xml(archive, "xl/_rels/workbook.xml.rels"))
        targets = {}
        book["external_relationships_not_followed"] = 0
        for relation in relationships:
            if relation.attrib.get("TargetMode") == "External":
                book["external_relationships_not_followed"] += 1
                continue
            target = relation.attrib["Target"]
            targets[relation.attrib["Id"]] = (
                target.lstrip("/") if target.startswith("/")
                else posixpath.normpath("xl/" + target))
        workbook = ET.fromstring(read_xml(archive, "xl/workbook.xml"))
        for sheet in workbook.find("m:sheets", NS):
            member = targets[sheet.attrib[REL_ID]]
            raw = read_xml(archive, member)
            report = {
                "name": sheet.attrib["name"], "zip_member": member,
                "member_sha256": hashlib.sha256(raw).hexdigest(),
                "data_rows": 0, "cells_decoded": 0, "formula_cells_not_executed": 0,
            }
            embedded_field = (
                "Complete original YAML source"
                if sheet.attrib["name"] in {"Complete parameter YAML", "Complete test and other YAML"}
                else "Complete parsed payload"
                if sheet.attrib["name"] == "Structured rule payloads" else None)
            embedded = {
                "status_encoding": "T=complete original text reconstructed and advertised SHA-256 matches; J=complete embedded JSON payload decoded (not original file identity); M=digest mismatch",
                "record_statuses_in_logical_order": "",
                "first_data_physical_row": 2,
                "split_records": [],
                "record_scope": "Every logical record is represented; semantic review remains pending.",
                "representation_counts": collections.Counter(),
                "mismatches": [],
            } if embedded_field else None
            active = None
            segments = collections.Counter()
            headers = None
            for event, row in ET.iterparse(io.BytesIO(raw), events=["end"]):
                if row.tag != "{" + NS["m"] + "}row":
                    continue
                values = []
                for cell in row:
                    ref = cell.attrib["r"]
                    letters = re.match("[A-Z]+", ref).group()
                    column = 0
                    for letter in letters:
                        column = column * 26 + ord(letter) - ord("A") + 1
                    while len(values) < column:
                        values.append("")
                    kind = cell.attrib.get("t", "n")
                    if kind == "inlineStr":
                        value = "".join(part.text or "" for part in cell.findall(".//m:t", NS))
                    else:
                        value = cell.findtext("m:v", default="", namespaces=NS)
                        if kind == "s":
                            value = shared[int(value)]
                    values[column - 1] = value
                    report["cells_decoded"] += 1
                    if cell.find("m:f", NS) is not None:
                        report["formula_cells_not_executed"] += 1
                if headers is None:
                    headers = values
                    report["headers"] = headers
                else:
                    report["data_rows"] += 1
                    if "segment" in headers:
                        index = headers.index("segment")
                        segments[values[index] if index < len(values) else ""] += 1
                    if embedded_field:
                        cells = {key: values[i] if i < len(values) else ""
                                 for i, key in enumerate(headers)}
                        part, parts = map(int, cells["segment"].split("/"))
                        if part == 1:
                            assert active is None, "Incomplete preceding source text"
                            active = {
                                "path": cells["Exact path"], "sha256": cells["Source SHA256"],
                                "representation": cells["Representation"],
                                "parts": [], "expected_parts": parts,
                                "first_row": int(row.attrib["r"]),
                            }
                        assert active is not None and len(active["parts"]) == part - 1
                        assert active["expected_parts"] == parts
                        # Metadata can occur only on the first chunk or repeat unchanged.
                        for field, key in [("Exact path", "path"), ("Source SHA256", "sha256"),
                                           ("Representation", "representation")]:
                            assert not cells[field] or cells[field] == active[key], (
                                "Inconsistent source identity across workbook segments")
                        active["parts"].append(cells[embedded_field])
                        if part == parts:
                            text = "".join(active["parts"])
                            recovered_hash = hashlib.sha256(text.encode()).hexdigest()
                            ordinal = len(embedded["record_statuses_in_logical_order"])
                            if embedded_field == "Complete parsed payload":
                                json.loads(text)
                                status = "J"
                            else:
                                expected_hash = active["sha256"].removeprefix("sha256:")
                                status = "T" if recovered_hash == expected_hash else "M"
                                if status == "M":
                                    embedded["mismatches"].append({
                                        "logical_record_index": ordinal,
                                        "first_physical_row": active["first_row"],
                                        "advertised_source_sha256": active["sha256"],
                                        "recovered_text_sha256": recovered_hash,
                                    })
                                    (OUT / "workbook-reconstruction-resume.json").write_text(
                                        json.dumps({
                                            "status": "paused_at_first_text_digest_mismatch",
                                            "workbook": str(PREFIX / name),
                                            "worksheet": report["name"],
                                            "source_path_as_recorded": active["path"],
                                            **embedded["mismatches"][-1],
                                            "next_resume": "Reconcile this exact source text and its workbook segmentation before processing further records.",
                                        }, indent=2) + "\n")
                                    raise ValueError(
                                        f"STOP: source-text digest mismatch in {name}, "
                                        f'{report["name"]}, row {active["first_row"]}')
                            embedded["record_statuses_in_logical_order"] += status
                            embedded["representation_counts"][active["representation"]] += 1
                            if parts > 1:
                                embedded["split_records"].append({
                                    "logical_record_index": ordinal,
                                    "first_physical_row": active["first_row"],
                                    "parts": parts,
                                })
                            active = None
                    if report["name"] in NOTES:
                        notes.append({
                            "workbook": name, "sheet": report["name"],
                            "row": int(row.attrib["r"]),
                            "cells": {key: scrub(values[i]) if i < len(values) else ""
                                      for i, key in enumerate(headers)},
                        })
                row.clear()
            assert active is None, "Last source text was incomplete"
            if embedded:
                embedded["representation_counts"] = dict(embedded["representation_counts"])
                embedded["logical_records"] = len(embedded["record_statuses_in_logical_order"])
                embedded["status_counts"] = dict(collections.Counter(
                    embedded["record_statuses_in_logical_order"]))
                embedded["locator_rule"] = (
                    "Logical index is zero-based. Its first Excel row is 2 + index + "
                    "sum(parts-1 for preceding split_records). Each original path and "
                    "advertised digest remains in that worksheet row; never replace "
                    "it with a guessed package path.")
                report["embedded_sources"] = embedded
            report["segment_values"] = dict(segments)
            report["inspection_status"] = (
                "all cell values decoded; large-sheet semantic assessment pending")
            book["sheets"].append(report)
    books.append(book)

result = {
    "repository": "Nash0984/jawnarch", "branch": "main", "workbooks": books,
    "coverage": "All worksheet cells decoded; content parsing is not a completed semantic review.",
    "source_not_replaced": "Retained exports do not substitute for the unavailable original PolicyEngine package.",
    "safety": "No formula, macro, external relationship, package or source module executed.",
}
(OUT / "workbook-content-inspection.json").write_text(json.dumps(result, indent=2) + "\n")
CACHE.mkdir(parents=True, exist_ok=True)
(CACHE / "workbook-notes-for-review.json").write_text(json.dumps(notes, ensure_ascii=False))
print(json.dumps({
    "workbooks": len(books), "sheet_count": sum(len(book["sheets"]) for book in books),
    "data_rows": sum(sheet["data_rows"] for book in books for sheet in book["sheets"]),
    "notes_rows_for_content_review": len(notes),
    "formula_cells": sum(sheet["formula_cells_not_executed"] for book in books for sheet in book["sheets"]),
    "sheets": [{"workbook": pathlib.Path(book["path"]).name, "sheet": sheet["name"],
                "rows": sheet["data_rows"],
                "embedded_source_statuses": sheet.get("embedded_sources", {}).get("status_counts")}
               for book in books for sheet in book["sheets"]],
}))
