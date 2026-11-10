# Demo tools

The `/demos` page holds 3 working prototypes that show how program rules can be checked, looked up and turned into logic.

{% hint style="warning" %}
Use sample data only. Everything entered or uploaded is sent to Google's Gemini model. The results are not eligibility decisions and are not legal advice.
{% endhint %}

One sample case ID field at the top of the page serves all 3 demos. Enter an ID, such as `TX-9942`, before you use a demo. The ID groups the demos' actions into one session log.

## Document check

* **Component:** `apps/llc/src/components/Sandbox.tsx`
* **Endpoint:** `POST /api/ai/evaluate`

Upload a sample document, such as a pay stub, and pick a verification rule. The demo reports which facts it found and whether they meet the rule. Files must be JPG, PNG or PDF and smaller than 5 MB. A toggle switches the wording between a caseworker view and a client view.

## Policy questions

* **Component:** `apps/llc/src/components/PolicyManual.tsx`
* **Endpoint:** `POST /api/ai/route`

Ask a plain-language question about a program rule. The demo matches it to the rule that applies and shows that rule's source. The rules live in `apps/llc/src/config/ontology.ts` and include `SNAP-INC-05`, `SNAP-DED-01` and `SNAP-STU-12`.

## Rule to logic

* **Component:** `apps/llc/src/components/ExtractionEngine.tsx`
* **Endpoint:** `POST /api/ai/extract-logic`

Paste the text of a rule. The demo drafts it as SMT-LIB2 formal logic and as a JSON rule definition that engineers can review. The browser keeps the 20 most recent results and reuses one when the same trimmed text is submitted again. A failed request is not kept, so the next attempt calls the API again.

## Session log

After any demo action, a **Download the session log** button appears. It saves the log as a JSON file in the browser and calls no endpoint. `POST /api/ai/analyze-audit` can check that log for conflicts between events.
