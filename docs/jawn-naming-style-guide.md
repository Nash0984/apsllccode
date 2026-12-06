# JAWN naming style guide (draft for the owner's review)

Status: a draft written on December 6, 2026. Nothing here is applied yet. The seven repositories it covers are listed in `jawn-tool-inventory.md`.

## Why one guide

The inventory found the same function under different names across the portfolio: a screener with four names in JAWNmono1 and four in jawnarch, quality control with five names, VITA with three. Inside the policy system, 22 of 24 tools have a different card title, menu label and page heading. A visitor cannot tell that one team made them.

## The rules

1. **One name per tool, everywhere.** The menu label, the page heading, the browser tab title, the directory card, the documentation, the API title and any MCP tool id use the same words.
2. **Form: a Title Case noun phrase.** The subject comes first, then one function word. Examples: "Tax Credit and SNAP Screener", "Medical Exemption Form Checker". A name is a title, never a sentence and never a verb phrase. Verbs belong in buttons ("Check a form").
3. **Subject: say what the tool actually covers.** Use plain program names such as SNAP, Medicaid and CHIP, Tax Credits and Taxes. Say only what is built. A program that exists only as rule data does not go in the name.
4. **Function word: pick one from this closed list.**

   | Word | Use it when the tool |
   | --- | --- |
   | Screener | estimates what a person or household may get |
   | Checker | tests something against a rule and reports pass or fail |
   | Lookup | finds a fact, rule or answer |
   | Calculator | works out an amount |
   | Glossary | defines terms |
   | Manual | holds policy text to read |
   | Reporting | takes and reviews reports |
   | Application | takes an application |
   | Portal | is the signed-in home for the people a program serves |
   | Workspace | is the signed-in area for staff in one role |
   | Console | is for administrators |
   | System | bundles several tools for one purpose |

5. **Staff areas are named by role.** "Caseworker Workspace", "Supervisor Workspace". The word "Navigator" belongs to one role only (see rule 7).
6. **No internal or brand words in a name.** These are banned in names: Z3, Axiom, Codex, Propel, Meridian, Compass, Cockpit, Copilot, Intelligence, North Star, Digital Twin, and any "the X JAWN" form. Technical terms may appear in a one-line description.
7. **Reserved words.** "Navigator" means a staff role. It appeared 261 times in jawnarch and in a 6-page workspace in JAWNmono1. A tool does not take that word.
8. **JAWN is the family, not part of a tool name.** The product line can be named once on a landing page. A tool is not "JAWN Screener".
9. **Capitalization.** Title Case, with and, of, for, to and the in lowercase. Program names keep their own capitals: SNAP, Medicaid, CHIP, TANF, WIC.
10. **Every tool has a one-line description under its name.** The name stays short and exact, and the line carries the scope: what it covers, who uses it, and whether sign-in is needed. Example: "Tax and benefit rules with the source for every figure. Find help, check documents, ask source-linked questions and keep policy current."
11. **A new name is a new page address.** Page addresses follow the name in lowercase with hyphens, and old addresses are deleted without redirects. Tool ids, test ids and video file names follow the same words.

## Worked examples

| Today | Under the guide | Why |
| --- | --- | --- |
| Tax credits and SNAP screening | Tax Credit and SNAP Screener | It estimates and screens. It checks nothing. |
| Benefits by immigration status | Immigration Status Benefits Lookup | It finds an answer by card or status. |
| Medical exemption form checker | Medical Exemption Form Checker | It tests a form against the rules. |
| Four JAWNmono1 and four jawnarch screeners | Benefits Screener, with a variant named for what differs | One function, one name. |
| QC Platform, Quality Control Error Detection, QcPolicyControl, Meridian | one name per product, such as SNAP Quality Control System | Five names for one function. |
| Policy Manual, Codex, Program Manual | Policy Manual | One word for policy text to read. |
| Tax and Benefits Policy Navigator | Tax and Benefits Policy System | "Navigator" is a staff role, and the hosted tool calls itself "Policy System". |

## Open choices for the owner

1. Where does this guide live? The seven repositories share no common home. `benefit-and-tax-rules` is described as "shared by every app" but holds one README.
2. Does the glossary's name mention its notice checker?
3. Is the quality control product "SNAP Quality Control System" (what exists today) or a wider name once more programs have workflows?
4. Do you accept the closed list of function words?
