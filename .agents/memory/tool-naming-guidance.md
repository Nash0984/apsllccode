---
name: Tool naming guidance
description: The seven website tools use the grahamoneill.com names on both sites (owner, December 12, 2026); how ids, addresses and videos follow a name.
---

**December 12, 2026 decision (user-confirmed, relayed from his portfolio channel):** both sites use the grahamoneill.com tool names: Tax credits and SNAP screening, Benefits by immigration status, Medical exemption form checker, Plain language benefits glossary, Tax and Benefits Policy Navigator, Partner change reporting and Benefits quality control system. The APS site describes each tool in its own company voice and never copies grahamoneill.com text. This replaces the December 6 verb-phrase names on the APS site, and "Navigator" is now allowed in the policy tool's name. The screening tool's name may change again once that tool is finished.

Earlier guidance, December 6, 2026: name tools by what they actually do, and follow expert content design guidance: sentence case, a verb phrase for a task, a plain noun for reference material, a noun ending in "system" for a bundle of tools, one name everywhere, no brands or unfamiliar acronyms, and no "portal", "hub" or "dashboard". The owner directed this on December 6, 2026, which supersedes his earlier same-day choice of Title Case noun names.

**Why:** The owner wants the portfolio to read as made by the same people, with clear plain names and no marketing names. GOV.UK's Service Manual says a service name describes a task, uses verbs and uses users' words. The 18F Content Guide and the Digital.gov Style Guide require sentence case for titles. Both were read on their pages on December 6, 2026. The Department for Education advice against "portal", "hub" and "dashboard" comes from a secondary source.

**How to apply:**
- Check each name against the live tool and its code, never against a recording, a video or a README. The owner asked for this explicitly.
- Rename the page address, ids and video file names with the name, and delete the old addresses without redirects. The owner does not want old links. Check callers before changing an API or MCP identifier.
- Use the grahamoneill.com page addresses, row ids and test ids too, so the two Tools pages match.
- A tool's scope comes from what the code builds. SNAP has the full quality control workflow, Medicaid and CHIP have one screen there, and tax and VITA features live in other JAWN products.
- The draft guide and the tool inventory are in `docs/jawn-naming-style-guide.md` and `docs/jawn-tool-inventory.md`. They are proposals until the owner approves them and picks their home.
- Existing guides, such as qc_platform's `COPY_STANDARD.md`, stay in force. Reconcile with them and do not write a competing one.
