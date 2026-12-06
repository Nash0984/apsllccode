---
name: Tool naming guidance
description: How tools on both websites and across the JAWN portfolio are named, following expert content design guidance the owner chose on December 6, 2026.
---

Name tools by what they actually do, and follow expert content design guidance: sentence case, a verb phrase for a task, a plain noun for reference material, a noun ending in "system" for a bundle of tools, one name everywhere, no brands or unfamiliar acronyms, and no "portal", "hub" or "dashboard". The owner directed this on December 6, 2026, which supersedes his earlier same-day choice of Title Case noun names.

**Why:** The owner wants the portfolio to read as made by the same people, with clear plain names and no marketing names. GOV.UK's Service Manual says a service name describes a task, uses verbs and uses users' words. The 18F Content Guide and the Digital.gov Style Guide require sentence case for titles. Both were read on their pages on December 6, 2026. The Department for Education advice against "portal", "hub" and "dashboard" comes from a secondary source.

**How to apply:**
- Check each name against the live tool and its code, never against a recording, a video or a README. The owner asked for this explicitly.
- Rename the page address, ids and video file names with the name, and delete the old addresses without redirects. The owner does not want old links. Check callers before changing an API or MCP identifier.
- "Navigator" is a staff role in two JAWN products, so it is not a tool name.
- A tool's scope comes from what the code builds. SNAP has the full quality control workflow, Medicaid and CHIP have one screen there, and tax and VITA features live in other JAWN products.
- The draft guide and the tool inventory are in `docs/jawn-naming-style-guide.md` and `docs/jawn-tool-inventory.md`. They are proposals until the owner approves them and picks their home.
- Existing guides, such as qc_platform's `COPY_STANDARD.md`, stay in force. Reconcile with them and do not write a competing one.
