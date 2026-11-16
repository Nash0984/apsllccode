#!/usr/bin/env python3
"""Render the owned research report only; never load reviewed application code."""
import hashlib
import html
import pathlib
import re
import urllib.parse

BASE = pathlib.Path(__file__).resolve().parents[1]
raw = (BASE / "report.md").read_bytes()
text = raw.decode()
blocks = []
paragraph = []
items = []


def inline(value):
    value = html.escape(value)
    def link(match):
        label, target = match.groups()
        if urllib.parse.urlsplit(html.unescape(target)).scheme not in {"", "http", "https"}:
            return label
        return f'<a href="{target}">{label}</a>'
    value = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", link, value)
    value = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", value)
    return re.sub(r"`([^`]+)`", r"<code>\1</code>", value)


def flush():
    if paragraph:
        blocks.append("<p>" + inline(" ".join(paragraph)) + "</p>")
        paragraph.clear()
    if items:
        blocks.append("<ul>" + "".join("<li>" + inline(item) + "</li>" for item in items) + "</ul>")
        items.clear()


for line in text.splitlines():
    if not line:
        flush()
    elif line.startswith("#"):
        flush()
        level = len(line) - len(line.lstrip("#"))
        assert 1 <= level <= 6
        blocks.append(f"<h{level}>" + inline(line[level:].strip()) + f"</h{level}>")
    elif line.startswith("- ") or re.match(r"^\d+\. ", line):
        if paragraph:
            flush()
        items.append(re.sub(r"^(?:- |\d+\. )", "", line))
    else:
        if items:
            flush()
        paragraph.append(line)
flush()
digest = hashlib.sha256(raw).hexdigest()
document = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Software work — evidence report</title>
<style>
body{{margin:0;background:#fff;color:#18212b;font:1rem/1.65 system-ui,sans-serif}}
main{{max-width:74ch;margin:auto;padding:clamp(1rem,4vw,3rem);overflow-wrap:anywhere}}
h1,h2{{line-height:1.25}}h2{{margin-top:2rem}}a{{color:#064e91;text-underline-offset:.16em}}
a:focus-visible{{outline:3px solid #122e51;outline-offset:4px}}
code{{font-size:.92em}}li{{margin-block:.6rem}}footer{{border-top:1px solid #687582;margin-top:2rem;padding-top:1rem}}
@media print{{main{{max-width:none;padding:0}}body{{font-size:11pt}}h2{{break-after:avoid}}}}
</style></head><body><main data-markdown-sha256="{digest}">
{''.join(blocks)}
<footer>Preservation status: original exhaustive review unfinished. Markdown word count: {len(text.split())}.
Source identity: <code>{digest}</code>.</footer>
</main></body></html>
"""
(BASE / "report.html").write_text(document)
print(f"Rendered report.html from {len(text.split())} Markdown words; SHA-256 {digest}")
