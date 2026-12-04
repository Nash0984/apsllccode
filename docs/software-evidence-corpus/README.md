# Software evidence corpus

**Status: collection and reorganization complete. Original exhaustive software assessment remains incomplete.**

Start with the [collected assessment](00-start-here/assessment.md) and [scope/status](00-start-here/scope-and-status.md). The previous closeout is retained as history, not the sole deliverable.

**Delivery:** 504 retained file occurrences, 431 distinct payloads, approximately 53.9 MB of original material. All payloads were verified after private upload and restored into a separate folder. These are collection totals, not semantic-assessment counts.

**To obtain the actual files:** use the complete-folder download attached in this task's chat. See [access instructions](00-start-here/get-the-files.md). The archive contains the bodies, not merely this navigation. Main-project file visibility separately requires applying this task's changes.

**Note:** links to `docs/software-capability-review/` in this corpus no longer resolve. Removed from the working tree in December 2026; recover any file with `git show 9b0cb4f:docs/software-capability-review/<file>` or `git checkout 9b0cb4f -- docs/software-capability-review`.

## Scope of this assembly

Include the full retained body of work: earlier and recent findings, complete parent analyses, application/component maps, comparison work, assessments, inventories, source identities, archive provenance, catalogue records, plans/amendments, owner directions, decisions, methods, verification, limitations and interrupted-work records.

Include relevant working outputs from `generated-artifacts/repository-review/`, its `evidence/` and `summaries/` collections, and `generated-artifacts/software-review/`; do not limit inclusion to already tracked documents. Preserve earlier work at its actual evidence depth rather than discard it because it does not qualify for current whole-file assessment credit.

This authorizes corpus assembly and reorganization, **not new source research, another rule inventory, website work or downstream demonstrations**.

## New organization

The corpus is organized by purpose, not by the order work happened:

| Collection | Contents |
| --- | --- |
| [Start here](00-start-here/assessment.md) | Plain-language assessment, scope and authoritative status |
| [Products and components](01-products-and-components/index.md) | Application maps, interfaces and readiness limits |
| [Cross-project analysis](02-cross-project-analysis/index.md) | Lineage, integrated/standalone/historical relationships and comparisons |
| [Assessments](03-assessments/index.md) | Full retained contextual assessments, including recent unconsolidated sessions |
| [Source and coverage](04-source-and-coverage/index.md) | Occurrence, directory, catalogue and archive registers; source/revision identities |
| [Plans and decisions](05-plans-and-decisions/index.md) | Requirements, amendments, accepted directions and gap dispositions |
| [Preserved work](06-preserved-work/index.md) | Prior findings, parents, working summaries, extracts and historical outputs |
| [Methods and verification](07-methods-and-verification/README.md) | Integrity results, relocation manifest, private storage and restoration |

All collected files have canonical section copies and original-path mirrors. Open them through the indexes above. Payloads have private durable storage; [restore them after merge](07-methods-and-verification/README.md) without recovering or re-reviewing source.

## Preservation rules

- Preserve original bytes, hashes, origin paths, revisions and evidence qualifications. Do not overwrite old hashes to match new bytes.
- Keep an explicit original-to-new location map and account for every included occurrence, including exact duplicates.
- Keep current conclusions separate from historical findings, declarations, parsing, unvalidated summaries, inspected tests and executed tests.
- Treat superseded pause/resume records as historical while retaining accepted limitations and owner decisions.
- Preserve known unavailable-payload dispositions individually; do not replace a missing original with a different record.
- Do not delete or move the existing review folder before the new corpus is verified. Existing links must remain usable during migration.
- Keep raw repository checkouts, credentials, real case records and unrelated work out of the corpus. Preserve source references rather than copy raw source bundles.
- Large generated artifacts need a verified durable delivery location outside Git; an ignored working path or historical receipt alone is not delivery.
- Packaging and integrity checks are not proof that the original exhaustive software assessment was completed.

## Original collection

[The original review collection](08-original-paths/docs/software-capability-review/README.md) and its [closeout](08-original-paths/docs/software-capability-review/closeout.md) are preserved unchanged inside the new corpus. The original workspace copies also remain in place. The manifest supplies the actual collection totals; none is a count of assessed software functionality.
