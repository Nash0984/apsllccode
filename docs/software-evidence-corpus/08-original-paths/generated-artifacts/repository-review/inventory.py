import collections
import hashlib
import json
import pathlib
import sys
import re
import subprocess

REPO = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else
                    "generated-artifacts/repository-review/jawnarch")
ROOT = REPO
SLUG = ROOT.name.removesuffix("-full")
OUT = pathlib.Path("generated-artifacts/repository-review/evidence") / SLUG
OUT.mkdir(parents=True, exist_ok=True)
paths = sorted(filter(None, subprocess.check_output(
    ["git", "-C", str(ROOT), "ls-files", "-z"]
).decode().split("\0")))
source_exts = {".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".py", ".sql",
               ".sh", ".html", ".css", ".smt2", ".rego"}
doc_exts = {".md", ".mdx", ".rst", ".txt"}
safe_config = {"package.json", "artifact.toml", "product-boundary.json",
               "pnpm-workspace.yaml"}
symbol = re.compile(
    r"^\s*(?:export\s+)?(?:default\s+)?(?:async\s+)?"
    r"(?:function|class|interface|type|def)\s+\w+|"
    r"^\s*export\s+(?:const|let)\s+\w+|"
    r"\b(?:router|app|server)\.(?:get|post|put|patch|delete|use)\s*\(|"
    r"<Route\b|^\s*(?:path|title|heading|label|description):\s*['\"]|"
    r"\b(?:it|test|describe)\s*\(\s*['\"`]|"
    r"@(?:router|app)\.(?:get|post|put|delete|patch)\b"
)
markers = re.compile(
    r"TODO|FIXME|not implemented|not configured|mock|placeholder|"
    r"synthetic|fail.closed|unavailable|simulation|hardcoded.priors", re.I
)
records, dirs, groups = [], collections.defaultdict(list), collections.defaultdict(list)
for name in paths:
    p = ROOT / name
    if not p.is_file():
        continue
    parts = pathlib.PurePosixPath(name).parts
    for n in range(1, len(parts)):
        dirs["/".join(parts[:n])].append(name)
    ext = p.suffix.lower()
    kind = ("test" if re.search(r"(?:^|/)(?:tests?|__tests__)/|\.(?:test|spec)\.", name)
            else "source" if ext in source_exts
            else "documentation" if ext in doc_exts
            else "config" if p.name in safe_config or ext in {".json", ".yaml", ".yml", ".toml"}
            else "asset-or-data")
    raw = p.read_bytes()
    rec = {"path": name, "bytes": len(raw), "sha256": hashlib.sha256(raw).hexdigest(),
           "kind": kind}
    group = "/".join(parts[:2]) if parts[0] == "artifacts" else parts[0]
    if group == "artifacts/jawn-iee" and len(parts) > 3 and parts[2] == "source":
        group += "--" + parts[3]
    lines_out = []
    if ext in source_exts or ext in doc_exts or p.name in safe_config:
        try:
            text = raw.decode("utf-8")
            lines = text.splitlines()
            rec["lines"] = len(lines)
            rec["content_scanned"] = True
            if p.name in safe_config:
                if p.name == "package.json":
                    package = json.loads(text)
                    lines_out = [json.dumps({k: package[k] for k in
                                 ["name", "description", "scripts", "dependencies"]
                                 if k in package}, ensure_ascii=False)]
                else:
                    lines_out = [f"L{i}: {line[:240]}" for i, line in enumerate(lines, 1)
                                 if not re.search(r"secret|token|password|credential", line, re.I)]
            elif ext in source_exts:
                hits = [(i, line) for i, line in enumerate(lines, 1) if symbol.search(line)]
                limits = [(i, line) for i, line in enumerate(lines, 1)
                          if markers.search(line)]
                lines_out = [f"L{i}: {line.strip()[:230]}" for i, line in hits[:35]]
                lines_out += [f"LIMIT L{i}: {line.strip()[:200]}" for i, line in limits[:4]]
                rec["symbols_found"] = len(hits)
                rec["limit_markers_found"] = len(limits)
            else:
                headings = [(i, l) for i, l in enumerate(lines, 1)
                            if re.match(r"^#{1,4}\s", l)]
                lines_out = [f"L{i}: {l[:200]}" for i, l in headings[:12]]
                if not headings:
                    lines_out = [f"L{i}: {l[:200]}" for i, l in enumerate(lines, 1)
                                 if l.strip()][:3]
        except (UnicodeError, ValueError):
            rec["content_scanned"] = False
    else:
        rec["content_scanned"] = False
    # Do not propagate email addresses or credential-looking assignments.
    lines_out = [re.sub(r"\b[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}\b", "[email redacted]", l)
                 for l in lines_out
                 if not re.search(r"(?:api[_-]?key|password|access[_-]?token)\s*[:=]", l, re.I)]
    groups[group].append("FILE " + name + f" [{kind}, {rec.get('lines', '?')} lines]\n"
                         + "\n".join(lines_out))
    records.append(rec)

manifest = {"commit": subprocess.check_output(["git", "-C", str(ROOT), "rev-parse", "HEAD"]).decode().strip(),
            "files": records,
            "directories": [{"path": k, "tracked_file_count": len(v)}
                            for k, v in sorted(dirs.items())]}
(OUT / "manifest.json").write_text(json.dumps(manifest, indent=2))
(OUT / "directory-coverage.tsv").write_text(
    "directory\ttracked_file_count\n" + "\n".join(f"{k}\t{len(v)}" for k, v in sorted(dirs.items())))
for group, entries in groups.items():
    (OUT / (group.replace("/", "__") + ".txt")).write_text("\n\n".join(entries))
print(json.dumps({"commit": manifest["commit"], "files": len(records), "directories": len(dirs),
                  "kinds": dict(collections.Counter(x["kind"] for x in records)),
                  "text_scanned": sum(x.get("content_scanned", False) for x in records),
                  "evidence_groups": len(groups)}, indent=2))
for p in sorted(OUT.glob("*.txt")):
    print(f"{p.name}\t{p.stat().st_size}")
