#!/usr/bin/env python3
"""Package retained research without re-querying integrations or executing source apps."""
import base64
import csv
import hashlib
import html
import io
import json
import pathlib
import re
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parents[3]
OUT = ROOT / "docs/software-capability-review"
CACHE = ROOT / "generated-artifacts/repository-review"
DATE = "2026-11-12"
REPOS = [
    ("jawnarch", "jawnarch", "a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89", "evidence/manifest.json"),
    ("qc_platform", "qc_platform-full", "d605b31cdedf801409908c7721b84c933fe98e2f", "evidence/qc_platform/manifest.json"),
    ("JAWNmono1", "JAWNmono1-full", "09aaa591140bddbbc02ff50018860e80388f34c4", "evidence/JAWNmono1/manifest.json"),
    ("income-verification-screens", "income-verification-screens-full", "0e00bf4b95c84a1f46c39fe9ca4471e2c8f2ed7b", "evidence/income-verification-screens/manifest.json"),
    ("og2", "og2-full", "584310cb36bb774e987e2658d8c7f95f871de42f", "evidence/og2/manifest.json"),
    ("ogqc1", "ogqc1-full", "a34c03c635994bfea9819d8865ae0508f0827074", "evidence/ogqc1/manifest.json"),
]

def write(name, text):
    p = OUT / name
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(text)

def dump(name, data):
    write(name, json.dumps(data, ensure_ascii=False, indent=2) + "\n")

def digest(data):
    return hashlib.sha256(data).hexdigest()

def sanitize(text):
    text = re.sub(r"\b[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}\b", "[email omitted]", text)
    text = re.sub(r"\b\d{3}-\d{2}-\d{4}\b", "[sample identifier omitted]", text)
    text = re.sub(r"https?://[^\s/@:]+:[^\s/@]+@", "https://[credentials omitted]@", text)
    return text

sources = [
 ("S01","jawnarch","governance/jawn-product-topology.json",1,170,"Current product boundaries and contract statuses","direct selective inspection"),
 ("S02","jawnarch","README.md",1,None,"Current architecture and readiness qualifications","direct document inspection"),
 ("S03","jawnarch","artifacts/jawn-iee/source/programs/crossEnrollment/crossEnrollmentCalculator.service.ts",1,285,"Governed benefit screening and threshold scenarios","direct source inspection; earlier five-test result recorded separately"),
 ("S04","jawnarch","artifacts/jawn-iee/source/cases/applications/benefitsCrossEnrollment.service.ts",430,569,"Household screening and VITA consent gate","direct selective inspection; full-file model-assisted navigation"),
 ("S05","jawnarch","artifacts/jawn-vita-efile-diy/server/filing/mefTransmission.service.ts",1,627,"Transmission implementation and missing IRS A2A transport","direct source inspection"),
 ("S06","jawnarch","artifacts/jawn-vita-efile-diy/server/filing/eFileQueueService.ts",432,567,"Tenant-bound queue claim, approval checks and uncertain-send handling","direct selective inspection"),
 ("S07","jawnarch","artifacts/jawn-vita-efile-diy/server/filing/consentSignature.service.ts",1,497,"Consent purposes, filing-document signatures, approval invalidation and separate reviewer","direct selective inspection"),
 ("S08","jawnarch","artifacts/jawn-vita-efile-diy/server/compliance/operations.routes.ts",1,371,"VITA site, volunteer, certification and assignment operations","direct selective inspection"),
 ("S09","jawnarch","artifacts/jawn-iee/source/quality-control/prediction/predictiveAnalytics.service.ts",1,178,"Partial/unavailable prediction branches","direct source inspection"),
 ("S10","jawnarch","artifacts/jawn-iee/source/quality-control/prediction/administrativeChurnIndex.service.ts",1,890,"Hand-weighted index and query-failure defaults","direct source inspection; model-assisted cross-check"),
 ("S11","income-verification-screens","src/calculation/calculateSnapBenefit.js",1,287,"Transparent SNAP calculation and input validation","direct source inspection"),
 ("S12","income-verification-screens","tests/calculation.test.js",1,145,"Calculation, boundary, effective-date and fixture assertions","direct inspection and executed 26-test pass"),
 ("S13","income-verification-screens","src/calculation/snapRules.js",1,82,"Rule-shape validation and effective-date selection","direct source inspection"),
 ("S14","qc_platform","server/domain/second_look_service.ts",1,545,"Review suggestions, unavailable states and comparison-worklist construction","direct selective inspection"),
 ("S15","qc_platform","server/domain/second_look_train.ts",1,401,"Readable learned rules, later-period confirmation and model cards","direct source inspection"),
 ("S16","qc_platform","docs/REAL_DATA_READINESS.md",1,116,"Newer source-check record and synthetic-only restrictions","direct document inspection; legal sources not independently re-fetched"),
 ("S17","qc_platform","test/workflow.test.ts",1,None,"Reviewer/supervisor/director workflow assertions","prior selective inspection; tests not executed here"),
 ("S18","JAWNmono1","docs/vision/CURRENT-STATE-BRIDGE.md",1,215,"Earlier current-state and strategy gaps","direct document inspection"),
 ("S19","JAWNmono1","docs/open-standards/rules-format/SPEC.md",1,None,"Community-draft rule format and metadata conventions","selective document inspection; not adoption evidence"),
 ("S20","ogqc1","README.md",1,None,"QC sidecar scope, omissions and stubs","direct document inspection"),
 ("S21","og2","jawn-qc-sidecar.tar.gz",None,None,"Embedded source equals all 148 ogqc1 tracked files","every regular member compared by path and SHA-256; no execution"),
 ("S22","jawnarch","artifacts/jawn-iee/source/engine/policy/ontologies/ontologyPublication.service.ts",1,115,"Related publication validation/versioning, not proven catalogue replacement","direct selective inspection"),
 ("S23","jawnarch","governance/jawn-capability-catalog.json",None,None,"Complete declared capability and group inventory","catalogue reconciliation; not independent feature validation"),
 ("S24","jawnarch","artifacts/jawn-vita-efile-diy/tests/integration/efile.test.ts",1,475,"Generator and queue test assertions, including superficial assertions","direct selective inspection; not executed"),
]

repo_map = {r[0]: r for r in REPOS}
records = []
for sid, repo, path, start, end, finding, status in sources:
    _, local, sha, _ = repo_map[repo]
    p = CACHE / local / path
    assert p.is_file(), f"Missing citation: {p}"
    if start:
        count = len(p.read_text().splitlines())
        assert start <= count and (end is None or end <= count), (sid, count)
    url = f"https://github.com/Nash0984/{repo}/blob/{sha}/{path}"
    if start:
        url += f"#L{start}" + (f"-L{end}" if end else "")
    records.append(dict(id=sid, repository=repo, revision=sha, path=path,
                        start_line=start, end_line=end, finding=finding,
                        inspection_status=status, url=url, sha256=digest(p.read_bytes())))
dump("source-evidence.json", records)
write("sources.md", "# Current findings and immutable sources\n\n"
      "All links pin the reviewed Git commit. Private repository access may be required. "
      "Source implementations do not establish deployment, legal correctness or empirical performance.\n\n" +
      "\n\n".join(f"## {r['id']} — {r['finding']}\n\n"
                   f"[{r['repository']}/{r['path']}]({r['url']})\n\n"
                   f"Inspection: {r['inspection_status']}. Revision: `{r['revision']}`."
                   for r in records) + "\n")

files, directories, repositories = [], [], []
for repo, local, sha, manifest_path in REPOS:
    m = json.loads((CACHE / manifest_path).read_text())
    assert m["commit"] == sha
    for f in m["files"]:
        files.append({"repository": repo, "revision": sha, **f,
                      "review_meaning": "original structural inventory; content_scanned is not semantic validation"})
    for d in m["directories"]:
        directories.append({"repository": repo, "revision": sha, **d,
                            "inspection_depth": "structurally indexed; selective behavior review in source index and prior notes"})
    repositories.append(dict(repository=repo, revision=sha,
                             url=f"https://github.com/Nash0984/{repo}/tree/{sha}",
                             file_count=len(m["files"]), directory_count=len(m["directories"]),
                             retained_clone=f"generated-artifacts/repository-review/{local}",
                             retention="ignored local source cache; recoverable from pinned origin; not backed up in this package"))
dump("repositories.json", repositories)
write("source-files.jsonl", "".join(json.dumps(f, ensure_ascii=False) + "\n" for f in files))
buf = io.StringIO()
writer = csv.DictWriter(buf, fieldnames=["repository","revision","path","tracked_file_count","inspection_depth"])
writer.writeheader()
writer.writerows(directories)
write("directory-coverage.csv", buf.getvalue())
for name in ["capability-catalogue.csv", "implementation-comparisons.csv", "reconciliation-summary.json"]:
    write(name, (CACHE / name).read_text())
catalogue = json.loads((CACHE / "jawnarch/governance/jawn-capability-catalog.json").read_text())
dump("declared-catalogue.json", catalogue)
rows = list(csv.DictReader(io.StringIO((OUT / "capability-catalogue.csv").read_text())))
assert len(rows) == 388
atlas = ["# Complete declared capability catalogue\n\n"
         "All 388 entries are retained below. Status and acceptance criteria are repository declarations, "
         "not a new independent functional certification. Every source path was checked for existence at the pinned revision. "
         "See the main atlas for independently inspected consequential examples.\n"]
for row in rows:
    atlas.append(f"\n## {row['id']} — {row['name']}\n")
    for k,v in row.items():
        if k not in ("id","name","evidence_paths") and v:
            atlas.append(f"- **{k.replace('_',' ')}:** {v}\n")
    for p in row.get("evidence_paths","").split(";"):
        if not p:
            continue
        exists = (CACHE / "jawnarch" / p).exists()
        url = f"https://github.com/Nash0984/jawnarch/tree/{REPOS[0][2]}/{p}"
        atlas.append(f"- **Source:** [{p}]({url}) — {'path present; behavior not certified' if exists else 'unresolved missing path'}\n")
write("catalogue-atlas.md", "".join(atlas))

drive_text = (ROOT / ".local/tasks/software-work-drive-source-index.md").read_text()
drive = json.loads(drive_text[drive_text.index("{"):])
archives = []
for a in drive["archives"]:
    keep = {k:v for k,v in a.items() if k in ("id","url","mimeType","bytes","size","createdTime","modifiedTime")}
    keep["filename_sha256"] = digest(a.get("name","").encode())
    keep["prior_review"] = "content review and authorship confirmed by user; detailed prior findings not recovered"
    keep["new_body_review"] = "not repeated; no content disposition inferred from title"
    archives.append(keep)
assert len(archives) == 631
dump("drive-archive-register.json", dict(review_date=DATE, metadata_items=drive["driveItems"],
    incomplete_search=drive["incompleteSearch"], archive_count=len(archives),
    recent_count=drive["recentArchiveCount"], filename_leads_not_classifications=drive["namedSoftwareCandidateCount"],
    privacy="Names replaced by SHA-256; original private register retained separately", archives=archives))

plan = (ROOT / ".local/tasks/map-software-work-for-websites.md").read_text()
write("task-plan.md", plan)
preserved = [
    (ROOT/".agents/outputs/portfolio-repository-review.md","prior/portfolio-repository-review.md"),
    (ROOT/".agents/memory/policy-systems-opportunities.md","prior/policy-systems-opportunities.md")]
notes = sorted((CACHE/"summaries").glob("*.md"))
preserved += [(p,f"prior/notes/{p.name}") for p in notes]
changed = []
for p, dest in preserved:
    original = p.read_text()
    cleaned = sanitize(original)
    if original != cleaned:
        changed.append(dest)
    write(dest, cleaned)
write("prior/notes-index.md", "# Preserved prior analysis notes\n\n"
      "These notes are preserved, not promoted to verified facts. Some citations use line numbers from "
      "former concatenated inputs, not original files; do not use those as GitHub line anchors. "
      "Raw input bundles were not retained durably. Consult current pinned source and source-evidence.json "
      "before reusing a consequential claim. Email/sample identifiers are omitted where detected.\n\n"+
      "\n".join(f"- [{p.stem}](notes/{p.name})" for p in notes)+"\n")

CSS = """body{font:17px/1.6 system-ui,sans-serif;color:#172b3a;background:#f4f6f8;margin:0}
main{max-width:900px;margin:auto;padding:40px 26px;background:white}h1{line-height:1.15;font-size:2.2em}
h2{margin-top:2em;border-top:1px solid #ccd6df;padding-top:20px}a{color:#005ea2;overflow-wrap:anywhere}
pre{white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.6 ui-monospace,monospace}
li{margin-bottom:.5em}.note{padding:16px;background:#e7f2f8}table{border-collapse:collapse;font-size:14px}
td,th{padding:8px;border:1px solid #ccd6df;text-align:left;vertical-align:top}code{overflow-wrap:anywhere}
@media(max-width:600px){main{padding:24px 18px}h1{font-size:1.7em}table{display:block;overflow-x:auto}}
"""
def inline(text, local_links=True):
    text=html.escape(text)
    def link(m):
        label,href=m.groups()
        return f'<a href="{href}">{label}</a>' if href.startswith(("https://","http://")) or local_links else label
    text=re.sub(r"\[([^\]]+)\]\(([^)]+)\)",link,text)
    text=re.sub(r"\*\*([^*]+)\*\*",r"<strong>\1</strong>",text)
    return re.sub(r"`([^`]+)`",r"<code>\1</code>",text)
def render(text, local_links=True):
    out=[]; list_open=False
    for line in text.splitlines():
        if line.startswith(("- ","1. ","2. ","3. ","4. ")):
            if not list_open:out.append("<ul>");list_open=True
            out.append("<li>"+inline(re.sub(r"^(?:-|\d+\.) ","",line),local_links)+"</li>");continue
        if list_open:out.append("</ul>");list_open=False
        match=re.match(r"^(#{1,6}) (.*)",line)
        if match:
            level=len(match[1]);out.append(f"<h{level}>"+inline(match[2],local_links)+f"</h{level}>")
        elif line.strip():out.append("<p>"+inline(line,local_links)+"</p>")
    if list_open:out.append("</ul>")
    return "\n".join(out)
def document(title, body):
    return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+html.escape(title)+'</title><style>'+CSS+"</style><main>"+body+"</main></html>"

report=(OUT/"report.md").read_text()
visible=re.sub(r"\[([^\]]+)\]\([^)]+\)",r"\1",report)
word_count=len(re.findall(r"\S+",visible))
assert word_count < 1500, word_count
write("report.html",document("Software work — findings for both websites",render(report,False)+
    '<p class="note">Supporting records are retained in the workspace under <code>docs/software-capability-review/</code>.</p>'))

checks=dict(review_date=DATE, report_word_count=word_count,
    word_count_method="whitespace-separated visible Markdown words; link labels included, link destinations excluded",
    report_below_1500=True, repository_count=len(repositories), inventoried_files=len(files),
    inventoried_directories=len(directories), declared_capabilities=len(rows), drive_archive_records=len(archives),
    preserved_analysis_notes=len(notes), source_citations_checked=len(records),
    exact_task_plan_copy=digest(plan.encode()), sanitized_prior_files=changed,
    local_link_check="pending", files={})
class MainText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.inside=False
        self.parts=[]
    def handle_starttag(self,tag,attrs):
        if tag=="main": self.inside=True
    def handle_endtag(self,tag):
        if tag=="main": self.inside=False
    def handle_data(self,data):
        if self.inside: self.parts.append(data)
parser=MainText()
parser.feed((OUT/"report.html").read_text())
checks["report_html_visible_word_count"]=len(re.findall(r"\S+"," ".join(parser.parts)))
assert checks["report_html_visible_word_count"] < 1500
dump("package-checks.json",checks)
# Validate new local documentation links; historical notes are preserved, not rewritten.
bad=[]
for p in [OUT/n for n in ["README.md","report.md","atlas.md","review-record.md","sources.md","prior/notes-index.md"]]:
    for href in re.findall(r"\]\(([^)]+)\)",p.read_text()):
        if not href.startswith(("http:","https:","#")) and not (p.parent/href.split("#")[0]).exists():
            bad.append(f"{p.name}: {href}")
assert not bad,bad
checks["local_link_check"]="passed"
checks["files"]={str(p.relative_to(OUT)):digest(p.read_bytes()) for p in sorted(OUT.rglob("*"))
                 if p.is_file() and p.name!="package-checks.json"}
dump("package-checks.json",checks)

# Self-contained downloadable handbook; large generated output stays outside Git.
delivery=ROOT/"generated-artifacts/software-review"
delivery.mkdir(parents=True,exist_ok=True)
parts=["<h1>Software capability review — complete evidence handbook</h1>",
       "<p>12 November 2026. Research records and source-backed recommendations; not an application certification.</p>",
       "<h2>Download the underlying records</h2><ul>"]
for p in sorted(OUT.rglob("*")):
    if not p.is_file() or p.suffix==".py" or p.name.endswith(".html"):
        continue
    relative=str(p.relative_to(OUT))
    encoded=base64.b64encode(p.read_bytes()).decode()
    parts.append(f'<li><a download="{html.escape(relative.replace("/","--"))}" href="data:application/octet-stream;base64,{encoded}">{html.escape(relative)}</a></li>')
parts.append("</ul>")
for name in ["report.md","atlas.md","sources.md","review-record.md","task-plan.md","catalogue-atlas.md"]:
    parts.append("<section><h2>"+html.escape(name)+"</h2>"+render((OUT/name).read_text(),False)+"</section>")
for p in sorted((OUT/"prior").rglob("*.md")):
    parts.append("<section><h2>"+html.escape(str(p.relative_to(OUT)))+"</h2><pre>"+html.escape(p.read_text())+"</pre></section>")
(delivery/"evidence-handbook.html").write_text(document("Software capability review — full evidence", "\n".join(parts)))
print(json.dumps({k:v for k,v in checks.items() if k!="files"},indent=2))
