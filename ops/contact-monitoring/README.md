# Contact-mail operational alerts

This monitors contact delivery, **not Pages builds or website releases**. It does
not send test email, retry submitted email, change spam budgets, enable inbound
Email Routing, or alter Google Workspace MX records.

## Status and owner-visible path

As of 2026-11-16, the private `aps-contact-monitor` Worker is deployed with its
Durable Object binding and no public route. Its `CONTACT_ALERT_WEBHOOK` secret
has not been configured, and production Pages Functions have not been
redeployed. Monitoring and the verified contact gate are therefore **not
active**. The existing `aps-mailer` Worker delivers contact email; it is not the
alert destination.

The private `aps-contact-monitor` Worker accepts only one enumerated outcome per
request from service bindings. A single SQLite Durable Object (`contact-mail`)
aggregates across Worker instances/regions. Its alarm sends a `{ "text": "…" }`
JSON POST to `CONTACT_ALERT_WEBHOOK`: an independent, owner-controlled HTTPS
notification endpoint (for example a Slack-compatible incoming webhook).
The endpoint must visibly notify the owner and return 2xx only after accepting
the notification. Do not point it at `/api/contact` or the mail Worker.

The webhook URL is a **secret**, not a repository variable. Never paste it into
chat, logs, a ticket, command arguments, or this file. Enter it through the
Cloudflare Worker's secret UI or an interactive secret prompt. The endpoint is
not configured by this change. Choose/authorize a notification destination
before activation.

## Owner setup: configure the alert destination

Choose an owner-controlled HTTPS webhook that visibly notifies you. It must
accept a JSON `POST` with a `text` field and return a 2xx response only after it
has accepted the notification. A Slack-compatible incoming webhook is one
example. Do not use `aps-mailer`, `/api/contact`, or an endpoint that sends
through the contact-email path.

Set the destination on the already-deployed Worker in Cloudflare:

1. Open **Workers & Pages**, select `aps-contact-monitor`, then open
   **Settings** → **Variables and Secrets**.
2. Select **Add**, choose type **Secret**, and enter the name
   `CONTACT_ALERT_WEBHOOK`.
3. Paste the webhook URL into **Value**, then select **Deploy**. Cloudflare
   hides the value after saving it.
4. Do not paste the URL into chat, source files, repository variables, tickets,
   or command arguments. Tell the release operator only that the secret is set;
   the operator can verify the secret name without reading its value.
   Cloudflare's [Worker secrets instructions](https://developers.cloudflare.com/workers/configuration/secrets/)
   document this dashboard flow.

This dashboard change deploys a Worker version, but does not publish the Pages
Functions or enable the contact gate. A monitor delivery test sends a real
notification to this destination; it requires separate approval. Do not test
by submitting the public contact form or sending real email.

## Rules and response

Counts use the current minute plus the previous four minute-aligned buckets
(approximately 4–5 minutes, not an exact sliding window).

| Outcome | Alert threshold | Owner action |
| --- | --- | --- |
| `rate_limited` | 20 rejections in those buckets | Inspect aggregate traffic/abuse controls; do not automatically increase the budget. |
| `limiter_unavailable` | 1 | Check `CONTACT_SEND_LIMITER`, `RECIPIENT_BUDGET`, `RECIPIENT_BUDGET_MODE` and Cloudflare health. Sending fails closed; never bypass the limiter. |
| `delivery_failed` | 1 | Check `EMAIL`, verified sender/recipient, provider health. Do not blindly retry mail. |
| `mailer_unconfigured` | 1 | Restore the Pages `MAILER` service binding. |
| `mailer_unreachable` | 1 | Check the mail Worker and Pages binding availability. |
| `mailer_bad_response` | 1 | Check the caller/Worker contract for unexpected statuses. |
| `sent` | No alert | Aggregate evidence of binding acceptance, **not proof of inbox delivery**. |

This low-volume inquiry form treats a single lost submission as actionable.
Rate-limit rejections are expected abuse control, not an outage; the separate,
higher threshold avoids paging on isolated retries. Review thresholds after
observing aggregate traffic, without collecting visitor identifiers.

Each category has its own 30-minute alert cooldown. At most one pending notice
per category is stored. Further events increment counters but do not flood the
owner. A sustained incident generates another notice on its next matching event
after cooldown; silence does not imply recovery. There is no recovery
notification or zero-traffic availability check.

Notifications contain a random incident ID, category, aggregate count, timestamp
and fixed response instructions. They do not contain request IDs or submissions.
Delivery is at least once: a crash after a webhook accepts a notice can cause a
duplicate with the same incident ID. Failed notifications remain in the durable
outbox, retry after 20 seconds with exponential backoff capped at 5 minutes,
and do not require another visitor submission. They never retry contact email.

## Privacy and failure boundaries

- Worker safe events: `mailer.sent`, `mailer.rate_limited`,
  `mailer.limit_unavailable`, `mailer.send_failed`, plus a server-generated
  random request ID. Recipient-budget failures retain `mailer.budget_unavailable`
  or `mailer.budget_misconfigured` and increment `limiter_unavailable`; worldwide
  budget rejections increment `rate_limited` just like native rejections.
  Invalid requests and private readiness probes produce no mail-outcome counter.
- Pages safe events: `contact.rate_limited`, `contact.limiter_unavailable`,
  `contact.delivery_failed`, `contact.mailer_unconfigured`,
  `contact.mailer_unreachable`, `contact.mailer_bad_response`.
- Worker owns sent/rate-limit/limiter/delivery counters. Pages forwards only
  configuration, reachability and unexpected-response faults, avoiding
  double-counting the same Worker failure. The pre-Worker per-client abuse gate
  is deliberately not a delivery incident counter.
- No names, addresses (including IP), organization, subject, body, headers,
  provider responses, exceptions or credentials enter the monitoring payload,
  stored state or alert. Ingress rejects extra fields and bodies over 128 bytes.
- Stored state is bounded: five aggregate buckets, six cooldown timestamps and
  at most six pending alerts. Expired buckets are pruned on the next event;
  there is no retained event stream.
- Reporting is best effort, with a two-second timeout and `waitUntil` where
  available. It cannot turn accepted mail into a failure or cause a resend.
  Monitor ingestion is not retried, so a monitor outage may lose counters.
- `contact_monitor.unconfigured` or `contact_monitor.ingest_failed` means the
  alert pipeline needs attention. `contact_monitor.notification_failed` means
  an alert is queued but the owner endpoint has not accepted it.
  `contact_monitor.notified` records acceptance, not human acknowledgment.
  These fixed codes contain no error objects or endpoint details.
- The independent monitor cannot reliably notify through a broken webhook or
  a Cloudflare-wide outage. Keep an independent platform-status subscription
  and check the monitor's safe logs during incidents. No full HTTP log export
  or provider-response capture is required.

## Activation checklist (with owner approval)

1. Confirm the selected destination is owner-controlled, supports HTTPS, and
   visibly notifies the owner. Confirm the Cloudflare account plan and
   Durable Objects pricing before activation. SQLite-backed Durable Objects
   are available on Workers Free and Workers Paid; Free has daily usage limits,
   while Paid usage beyond included amounts can incur charges. See
   [Cloudflare Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/).
2. Configure `CONTACT_ALERT_WEBHOOK` as a **Secret** on the already-deployed
   `aps-contact-monitor` Worker using the owner steps above. Never give this
   Worker `EMAIL`, `MAILER`, form data, or unrelated workspace secrets.
3. Verify the secret name exists without reading its value. Confirm
   `aps-contact-monitor` still has no public route or target. Keep
   preview/development traffic separate; do not bind local Gmail tests to the
   live monitor.
4. A synthetic `mailer_unconfigured` outcome through an authorized private
   service binding sends a real notification to the chosen destination. Obtain
   separate owner approval before running this test. If approved, confirm
   visible receipt and that a simulated notification rejection leaves an
   alarm/pending notice. The test does not call `EMAIL.send`.
5. Only after the secret is configured, retry the approved production Pages
   deployment so its `CONTACT_MONITOR` service binding can resolve. Do not
   activate Pages while the alert destination is unset.
6. Check the Worker safe logs for monitor configuration/ingestion errors and
   `contact_monitor.notified` if the notification test was authorized. Record
   owner acknowledgment outside the contact system. Verify `GET /api/contact`
   returns only public widget configuration. Do not submit a real inquiry or
   send real email.

For investigation, filter Worker logs by the exact safe event codes above.
Do not tail/export raw request payloads or dump bindings/environment objects.
Keep this runbook and any incidents separate from the Pages build investigation.

## Offline verification

```sh
pnpm --filter @aps/mailer test
pnpm --filter @workspace/applied-policy-systems exec node --test --experimental-strip-types \
  tests/functions/mail-monitoring.test.ts tests/functions/contact.test.ts
pnpm --filter @aps/mailer run lint
```

The tests use synthetic outcomes, fake storage/alarms, fake mail bindings and a
stubbed webhook fetch. They cover alert thresholds, window expiry, cooldown,
concurrent counters, durable retry after restart, rejected payloads, privacy,
no duplicate Pages counters, and safe behavior when monitoring is unavailable.
They do not use an account credential, a live webhook, or real mail delivery.
