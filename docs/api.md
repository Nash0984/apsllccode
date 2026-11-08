# API reference

The LLC site's API runs as Cloudflare Pages Functions in `apps/llc/functions`. Each file path is its URL. Every endpoint returns JSON.

## Shared behavior

* **Invalid JSON body:** HTTP 400 with `{"error": "Request body must be valid JSON"}`.
* **Body fails validation:** HTTP 400 with `{"error": "Invalid request", "details": {...}}`. `details` is the flattened Zod error.
* **Missing Gemini key:** every `/api/ai/*` endpoint returns HTTP 503 with `{"error": "AI service not configured"}`.
* **Model call fails:** HTTP 500 with a generic message. The error detail is logged on the server only.
* **CORS:** `functions/_middleware.ts` sets `Access-Control-Allow-Origin` only for the origins in `apps/llc/src/config/cors.ts`. Same-origin calls need no entry.

## `GET /api/health`

Reports that the functions runtime is up. Add `?verbose=true` to include the runtime name.

```json
{ "status": "ok", "platform": "Cloudflare Pages", "timestamp": "2026-11-08T23:00:00.000Z" }
```

## `POST /api/contact`

Emails a contact form submission to the site owner through the `aps-mailer` Worker.

| Field | Rule |
| --- | --- |
| `name` | 1 to 200 characters |
| `email` | valid email, at most 320 characters |
| `organization` | 1 to 200 characters |
| `message` | 1 to 10,000 characters |

* **Success:** `{"success": true, "message": "Thank you. Your message was sent."}`
* **Validation failure:** HTTP 400 with `success: false` and a message asking for every field.
* **Mail failure:** the mailer's status code, with `success: false` and the owner's email address.

The contact page also has a hidden `website` field. Bots fill it in; when it is set, the browser reports success without calling the API.

## `POST /api/ai/evaluate`

Scores an uploaded document against one verification rule.

| Field | Rule |
| --- | --- |
| `fileData.mimeType` | string, such as `application/pdf` |
| `fileData.data` | base64 file content |
| `policyId` | rule ID, such as `SNAP-INC-05` |
| `persona` | `worker` (default) or `client` |

Returns `status`, `message` and `extractedData`, a list of `{field, value, statutorySufficiency, complianceNote}`.

## `POST /api/ai/route`

Matches a plain-language question to one rule node.

| Field | Rule |
| --- | --- |
| `userMessage` | 1 to 4,000 characters |
| `availableNodes` | optional comma-separated rule IDs; defaults to every rule in the ontology |

Returns `{"message": "<rule ID>"}`, or `{"message": "UNKNOWN"}` when nothing matches or the model call fails.

## `POST /api/ai/extract-logic`

Turns statute text into SMT-LIB2 logic and a JSON rule schema.

| Field | Rule |
| --- | --- |
| `statutoryText` | 1 to 20,000 characters |

Returns `{"formalLogic": "...", "jsonSchema": "..."}`.

## `POST /api/ai/analyze-audit`

Checks a demo session log for statute conflicts between events.

| Field | Rule |
| --- | --- |
| `log` | array of session events, at most 500 |

Returns `hasConflicts` and `conflicts`, a list of `{severity, description, eventsAffected}`.

## `POST /api/ai/chat-detailed`

Answers a policy question with the earlier turns as context.

| Field | Rule |
| --- | --- |
| `message` | 1 to 4,000 characters |
| `history` | at most 50 turns of `{role: "user" or "model", parts: [{text}]}`; defaults to empty |

Returns `{"reply": "..."}`.
