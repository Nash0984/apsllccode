# Current-branch saved rule exports

The current `main` branch of `Nash0984/jawnarch` contains sixteen saved JSON rule exports. Every record was parsed as data without importing the application, evaluating rules, querying live databases, or executing a solver. Exact file identities, JSON pointers and body-comparison hashes are in the [record ledger](rule-export-records.jsonl) and [summary](rule-export-inspection.json).

| Export contents | Record occurrences | What this establishes |
| --- | ---: | --- |
| IEE SMT expressions | 580 | Stored formal-expression text; balanced S-expression structure was parsed. |
| IEE empty formal body | 1 | A retained manual-review boundary, not an executable rule. |
| QC expression trees | 195 | Structured computation/test/validation expressions with explicit operators and references. |
| QC parameter values | 776 | Stored policy values, not 776 separate executable algorithms. |
| **Total occurrences** | **1,552** | Complete accounting of these sixteen exports only. |

The 580 SMT occurrences contain 219 distinct exact expression strings. The 195 QC expression trees have 195 distinct canonical JSON bodies. The 776 parameter occurrences contain 245 distinct canonical values. Identical expressions or values can occur under different jurisdictions, programs, dates or citations, so every occurrence and origin is retained. These comparison groups are not a deduplicated count of legal rules.

All 581 IEE export payloads match their saved content digests under canonical JSON serialization. This checks the saved objects' internal identity, not current publication, approval, legal accuracy or runtime use.

Three defining files were read completely: the IEE static registry, its separate formal-eligibility normalizer and the shared Rules-as-Code contract. The registry is explicitly IEE/Z3-only, while the shared contract supports both Zen and Z3. The registry's normalization adds an approval-tier field and handles missing formal coverage explicitly; saved payload hashes must not be assumed to identify a current runtime projection.

Reviewer contact fields and organizational/database row identifiers were omitted from generated records. The ledger describes source content and syntax only. Semantic interpretation, actual evaluator behavior, authoritative-policy confirmation, all other rule-bearing source families, and full-repository coverage remain unfinished. No website claim was changed.
