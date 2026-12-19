# JAWN naming style guide (draft for the owner's review)

**Decision, December 12, 2026:** the owner chose the grahamoneill.com tool names for both websites, so the "Proposed" column below was not adopted for the seven website tools. The names in use are the "Today" column, with "Benefits quality control system" for row 6. The rest of this guide stays a draft.

**Decision, December 12, 2026:** products in the JAWN ecosystem follow the jawn convention in rule 4. This replaces the earlier rule that kept "JAWN" out of every name.

Status: a draft written on December 6, 2026. It follows expert content design guidance, as the owner directed that day. Nothing here is applied yet. The tools it covers are listed in `jawn-tool-inventory.md`.

## What this guide is, and is not

It adds naming rules for tools to the guides the portfolio already has. It does not replace them. The base for wording is the copy standard in qc_platform (its COPY_STANDARD file), which cites the Federal Plain Language Guidelines, the 18F Content Guide, USWDS, GOV.UK and WCAG 2.2, and already says "use one name per thing".

Other guides that this one must agree with:

| Where | What it covers |
| --- | --- |
| qc_platform copy standard (COPY_STANDARD file) | Plain language rules, sentence case, and the names decided for the quality control system |
| agency-benefits-and-tax-platform-jawn brand guidelines and brand architecture documents | A proposed white-label brand contract, not yet approved |
| JAWNmono1 ADR-053 and its reorg naming plan | Proposed renames for code names, awaiting approval |
| jawnarch terminology authority and memory notes | Formal and plain terms per audience; no compatibility aliases on renames |
| apsllccode and graham-oneill-website website voice documents | Website voice and how to describe each tool |

## Why one set of naming rules

The inventory found the same function under different names: a screener with four names in JAWNmono1 and in jawnarch, quality control with five names, VITA with three. In the policy system, 22 of 24 tools have a different card title, menu label and page heading.

## The rules

1. **One name per tool, everywhere.** The menu label, page heading, browser tab title, directory card, documentation, API title and MCP tool name use the same words.
2. **Sentence case.** Capitals only for the first word, proper nouns and acronyms such as SNAP, Medicaid and CHIP. The 18F Content Guide and the Digital.gov Style Guide both require sentence case for titles and headings, and qc_platform's standard already follows it.
3. **Name the form by what the tool is.**

   | The tool is | Name it with | Example |
   | --- | --- | --- |
   | A task a person does | A verb phrase in the user's words | "Check a medical exemption form" |
   | Reference material | A plain noun phrase | "Tax and benefits plain language glossary" |
   | Several tools for one purpose | A noun phrase ending in "system" | "Tax and benefits policy system" |

   GOV.UK's Service Manual says a name describes a task, uses verbs and uses the words users use.
4. **Products follow the jawn convention. Tools inside a product stay plain.** A product is named for what it does, then "jawn" after it, in all lowercase or all uppercase, such as "rules jawn" or "RULES JAWN". Each use picks one case to suit its design, for example uppercase in a page title or logo lockup and lowercase in running text. Never mix cases inside one use. Where the whole name is uppercase, "JAWN" is set smaller than the first word, inline on the same baseline. Wherever the name appears on screen, hovering, focusing or tapping "jawn" opens a short note: "jawn" is Philly for "thing", and the product belongs to the JAWN ecosystem (Joint Access Welfare Network). Tool names inside a product use no organization names, brands or acronyms a resident would not know. Spell out "quality control" in a name. Program names people know, such as SNAP and Medicaid, stay.
5. **Avoid "portal", "hub", "dashboard" and "module" in names.** qc_platform's standard says the same, and a Department for Education guide advises it. Staff areas are named by role and what they do, such as "Caseworker workspace". "Navigator" may name a tool. The owner allowed it for the policy tool on December 12, 2026.
6. **Say only what is built.** A program that exists only as rule data does not go in the name.
7. **Every tool has one description line under its name.** The name stays short and exact. The line says what the tool covers, who uses it and whether sign-in is needed.
8. **Test the final names with users.** Show them to about 5 caseworkers or benefits navigators and ask what each tool does. GOV.UK says to check a service name with users before it is final.
9. **Addresses and ids.** A page address, page id, test id and video file name follow the new name, and old page addresses are deleted without redirects. An API or MCP identifier that other software calls changes only after its callers are checked, as agency-benefits-and-tax-platform-jawn's contract requires.
10. **Where the names live.** Each product keeps its tool names in one file that screens read, as qc_platform does in `portal/lib/terms.ts`. A test fails when a title differs from that file.

## Proposed names for the seven tools on the websites

| # | Today | Proposed | Form |
| --- | --- | --- | --- |
| 1 | Tax credits and SNAP screening | Screen a family for tax credits and SNAP | Task |
| 2 | Benefits by immigration status | Look up benefits by immigration status | Task |
| 3 | Medical exemption form checker | Check a medical exemption form | Task |
| 4 | Plain language benefits glossary | Tax and benefits plain language glossary | Reference |
| 5 | Tax and Benefits Policy Navigator | Tax and benefits policy system | System |
| 6 | QC Platform | SNAP quality control system | System |
| 7 | Partner change reporting | Report work hours and exemptions | Task |

Notes on each:
- 4: the glossary also checks a notice for plain language. The description line covers that.
- 5: "Navigator" is a staff role in two JAWN products. The owner allowed it in this tool's name on December 12, 2026. The hosted tool calls itself "Policy System", and the name stays as the owner set it.
- 6: SNAP has the full workflow. Medicaid and CHIP have one screen, renewal review. If more programs gain workflows, rename it.
- 7: the staff side, "Review partner reports", sits inside it.

## Open choices for the owner

1. Where does this guide live? The repositories share no common home.
2. Do the two JAWN brand documents change? Decided December 12, 2026: yes. They name products "Tax & Benefits JAWN" and "QC JAWN", which must become all lowercase or all uppercase under rule 4.
3. Does the glossary's name mention its notice checker?
4. Does the quality control system's name say SNAP, or a wider term?

## Sources

- GOV.UK Service Manual, naming your service: https://www.gov.uk/service-manual/design/naming-your-service
- Department for Education, naming your service (a secondary source): https://design.education.gov.uk/content-design/naming-service
- Digital.gov Style Guide: https://digital.gov/style-guide
- 18F Content Guide: https://content-guide.18f.gov/print/
