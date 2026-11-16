#!/usr/bin/env python3
"""List retained non-repository inputs without re-querying services or reading data rows."""
import csv
import hashlib
import io
import json
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "docs/software-capability-review"
rows = []


def add(category, exact_reference, location, status, purpose, limitation):
    rows.append(dict(category=category, exact_reference=exact_reference,
                     location=location, review_status=status, used_for=purpose,
                     limitation=limitation))


artifacts = json.loads((OUT / "workspace-artifacts.json").read_text())["artifacts"]
for artifact in artifacts:
    add("Current workspace artifact", artifact["title"], artifact["directory"],
        "Registered identity; file-level content reconciliation incomplete",
        "Existing website, API or design context",
        f'Artifact ID: {artifact["artifact_id"]}. Not an account-wide Replit inventory.')

identity_gap = json.loads((OUT / "replit-project-identity-gap.json").read_text())
add("User-identified Replit project", identity_gap["exact_replit_project_title"],
    "Replit project; no project path exposed in this session",
    "Title provided by user; project contents inaccessible here",
    "Distinguish the separate Replit origin from Nash0984/jawnarch on GitHub",
    "The GitHub revision is hash-verified; this Replit project's contents were not retrieved "
    "or compared. Do not infer they are identical.")

archives = json.loads((OUT / "drive-archive-register.json").read_text())
for archive in archives["archives"]:
    parsed = urlsplit(archive["url"])
    assert parsed.scheme == "https" and parsed.netloc in {"drive.google.com", "docs.google.com"}
    assert archive["id"] in parsed.path.split("/")
    public_reference = urlunsplit((parsed.scheme, parsed.netloc, parsed.path, "", ""))
    add("Google Drive archive record", f'Drive file ID: {archive["id"]}', public_reference,
        archive["content_inspection_status"],
        "Archive origin/version inventory and prior-review reconciliation",
        "Filename not reproduced in shared index; original name remains in the private source register. "
        f'Recorded media type: {archive["mimeType"]}. Filename SHA-256: {archive["filename_sha256"]}. '
        "The register contains archive candidates, including native Google document links; "
        "a filename is not proof of format. This is not an archive-body hash, "
        "a software classification or a claim of a fresh content review.")

for path in sorted((OUT / "prior/notes").glob("*.md")):
    add("Preserved prior analysis", path.name, str(path.relative_to(ROOT)),
        "Retained derived analysis; original inspection scope must be corroborated",
        "Recover earlier findings and avoid repeating substantiated work",
        "Not an independent codebase. Some references point into former combined inputs, "
        "not original file lines; raw input bundles were not durably retained.")

local_records = [
    (".agents/outputs/portfolio-repository-review.md", "Earlier repository recommendations"),
    ("docs/software-capability-review/prior/portfolio-repository-review.md", "Preserved earlier repository recommendations"),
    ("docs/software-capability-review/prior/policy-systems-opportunities.md", "Preserved strategy/research context"),
    ("docs/portfolio-software-design-record.md", "Portfolio design decisions and earlier verification record"),
    (".local/tasks/map-software-work-for-websites.md", "Earlier accepted plan and amendments"),
    (".local/tasks/task-36.md", "Current accepted research requirements"),
    (".local/tasks/software-work-drive-source-index.md", "Original private Drive metadata/filename register"),
    (".agents/memory/jawn-portfolio-evidence.md", "Retained authorship and product-scope context"),
    (".agents/memory/policy-systems-opportunities.md", "Retained research and service-positioning context"),
    (".agents/memory/portfolio-showcase.md", "User-approved research, naming and showcase constraints"),
    (".agents/memory/integration-access.md", "Prior access-route observations and their limits"),
]
for name, purpose in local_records:
    assert (ROOT / name).is_file(), name
    add("Local research/design/planning record", name, name, "Retained record or context",
        purpose, "A plan, prior analysis or remembered instruction is not independent proof "
        "of implementation. Original private Drive filenames are not copied into this export.")

state_files = json.loads((OUT / "workspace-state-files.json").read_text())["files"]
for state in state_files:
    add("Local SQLite/state metadata", state["path"], state["path"],
        state["content_inspection_status"], "Safe disposition of discovered local state files",
        "Schema metadata only for 11 databases; associated WAL/SHM bodies not inspected. "
        "No stored taxpayer, household, contact or trace rows queried.")

add("Local workspace Git history", "Branches, reachable history, reflog and unreachable commits",
    "docs/software-capability-review/review-record.md", "Previously searched for lost findings",
    "Recover earlier saved research", "Did not recover archive-by-archive findings; "
    "not a newly inspected application or a new repository-wide history audit.")
add("User-provided provenance", "Explanations and corrections in this conversation",
    "Current conversation; accepted directions retained in review records",
    "User-confirmed provenance and scope", "Authorship, product relationships and research directions",
    "Confirmation is retained separately from inspectable source-code or archive evidence.")

context_links = [
    ("Earlier Drive supporting document",
     "https://drive.google.com/file/d/19i7wGlsYxSq0n-s9_-vuye6khT17fEjY/view",
     "Copy described in docs/portfolio-software-design-record.md; not freshly re-read or independent implementation evidence"),
    ("Existing Miro design board",
     "https://miro.com/app/board/uXjVEO26WAo=/",
     "Referenced in the design record only. Earlier write response was blocked; creation was unconfirmed and user directed no further effort"),
    ("W3C WCAG 2.2 quick reference", "https://www.w3.org/WAI/WCAG22/quickref/",
     "Accessibility/design reference, not proof that an application conforms"),
    ("Nielsen Norman Group usability heuristics", "https://www.nngroup.com/articles/ten-usability-heuristics/",
     "Design reference, not a new usability test"),
    ("USWDS color guidance", "https://designsystem.digital.gov/design-tokens/color/overview/",
     "Design reference"),
    ("USWDS system color tokens", "https://designsystem.digital.gov/design-tokens/color/system-tokens/",
     "Design reference"),
    ("USWDS typesetting", "https://designsystem.digital.gov/design-tokens/typesetting/overview/",
     "Design reference"),
    ("USWDS maturity model", "https://designsystem.digital.gov/maturity-model/",
     "Design reference, not a conformity claim"),
    ("European Commission PM² Artefacts", "https://pm2.europa.eu/pm2-artefacts_en",
     "Research-planning methodology reference, not certification"),
    ("Replit: work with projects from a chat", "https://docs.replit.com/chat/continue-or-create-a-project",
     "Official documentation lookup for project access, not an actual project list"),
    ("Replit MCP Server", "https://docs.replit.com/platforms/mcp-server",
     "Official documentation lookup; no callable Replit integration was returned here"),
    ("Replit Admin API", "https://docs.replit.com/teams/admin-api",
     "Official documentation lookup; Admin project-list request returned HTTP 401"),
    ("Replit Admin API OpenAPI contract", "https://api.replit.com/openapi.json",
     "Current contract fetched before the read-only request; no application source provided"),
]
for title, url, limit in context_links:
    add("Design/method/access context", title, url, "Reference/context only",
        "Understand retained design decisions, review method or access boundaries", limit)

for name in ["replit-project-listing.json", "agent-project-discovery.json"]:
    add("Failed discovery attempt", name, f"docs/software-capability-review/{name}",
        "No account project list obtained", "Explain the remaining coverage boundary",
        "An access diagnostic is not a software source or evidence of an empty account.")

add("Recovery-search record", "Two earlier Drive search matches described in the recovery log",
    "docs/software-capability-review/change-log.md", "Search context only",
    "Check whether a retention manifest or architecture-review PDF contained prior archive findings",
    "They were not the missing findings. Exact titles/IDs are not in the retained recovery log; "
    "neither is used as implementation evidence.")

record = dict(
    date="2026-11-13",
    scope="Retained non-GitHub-repository inputs and context used by the software review",
    interpretation="Not a claim that every source body was reviewed. Derived analysis, "
                   "metadata, design context, user provenance and failed lookups are distinguished.",
    archive_privacy="The 631 archive records are identified by exact Drive IDs and links, "
                    "not potentially personal filenames. Original filenames remain in the existing private index.",
    github_derived_material="Prior notes may summarize GitHub code; retaining those notes does not create an independent source.",
    scope_limits=["No new account-wide Replit list obtained", "No fresh bulk Drive archive-body review",
                  "ogqc1 excluded from further review", "Main content-review task remains incomplete"],
    entries=rows)
(OUT / "non-github-sources.json").write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
buffer = io.StringIO()
writer = csv.DictWriter(buffer, fieldnames=list(rows[0]))
writer.writeheader()
for row in rows:
    # CSV consumers must not interpret an untrusted title as a spreadsheet formula.
    writer.writerow({key: "'" + value if value.startswith(("=", "+", "-", "@", "\t", "\r"))
                     else value for key, value in row.items()})
csv_text = buffer.getvalue()
(OUT / "non-github-sources.csv").write_text(csv_text)
delivery = ROOT / "generated-artifacts/software-review"
delivery.mkdir(parents=True, exist_ok=True)
(delivery / "non-github-sources.csv").write_text(csv_text)
assert len(archives["archives"]) == 631
assert len(artifacts) == 4
assert len(list((OUT / "prior/notes").glob("*.md"))) == 32
print(json.dumps(dict(entries=len(rows), archives=631, workspace_artifacts=4,
                     preserved_notes=32, state_file_records=len(state_files),
                     export_sha256=hashlib.sha256(csv_text.encode()).hexdigest())))
