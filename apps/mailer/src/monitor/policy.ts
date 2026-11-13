/** Only these counters may cross the monitoring boundary. No submission fields. */
export const OUTCOMES = [
  "sent", "rate_limited", "limiter_unavailable", "delivery_failed",
  "mailer_unconfigured", "mailer_unreachable", "mailer_bad_response",
] as const;
export type Outcome = typeof OUTCOMES[number];
export type Incident = Exclude<Outcome, "sent">;

export const MINUTE = 60_000;
export const COOLDOWN = 30 * MINUTE;
export const RULES: Record<Incident, { threshold: number; action: string }> = {
  rate_limited: {
    threshold: 20,
    action: "Inspect aggregate traffic and abuse controls. Do not raise the recipient budget automatically.",
  },
  limiter_unavailable: {
    threshold: 1,
    action: "Check CONTACT_SEND_LIMITER, RECIPIENT_BUDGET, RECIPIENT_BUDGET_MODE and Cloudflare availability. Sending is blocked; do not bypass the limiter.",
  },
  delivery_failed: {
    threshold: 1,
    action: "Check EMAIL binding, verified sender/recipient and provider health. Do not retry submitted mail automatically.",
  },
  mailer_unconfigured: {
    threshold: 1,
    action: "Restore the Pages MAILER service binding to aps-mailer.",
  },
  mailer_unreachable: {
    threshold: 1,
    action: "Check aps-mailer availability and the Pages service binding.",
  },
  mailer_bad_response: {
    threshold: 1,
    action: "Check compatibility between the Pages contact handler and aps-mailer.",
  },
};

export interface Notice {
  id: string;
  incident: Incident;
  count: number;
  openedAt: number;
  attempts: number;
  retryAt: number;
}
export interface MonitorState {
  buckets: { minute: number; counts: Partial<Record<Outcome, number>> }[];
  lastAlert: Partial<Record<Incident, number>>;
  pending: Partial<Record<Incident, Notice>>;
}
export const emptyState = (): MonitorState => ({ buckets: [], lastAlert: {}, pending: {} });

export function isOutcome(value: unknown): value is Outcome {
  return typeof value === "string" && OUTCOMES.some((outcome) => outcome === value);
}

/** Five minute-aligned buckets; bounded storage even during a flood. */
export function record(state: MonitorState, outcome: Outcome, now: number): void {
  const minute = Math.floor(now / MINUTE);
  state.buckets = state.buckets.filter((bucket) => bucket.minute > minute - 5);
  let bucket = state.buckets.find((entry) => entry.minute === minute);
  if (!bucket) {
    bucket = { minute, counts: {} };
    state.buckets.push(bucket);
  }
  bucket.counts[outcome] = (bucket.counts[outcome] ?? 0) + 1;
  if (outcome === "sent") return;
  const count = state.buckets.reduce((sum, entry) => sum + (entry.counts[outcome] ?? 0), 0);
  if (count < RULES[outcome].threshold || state.pending[outcome]) return;
  const last = state.lastAlert[outcome];
  if (last !== undefined && now - last < COOLDOWN) return;
  state.lastAlert[outcome] = now;
  state.pending[outcome] = {
    id: crypto.randomUUID(), incident: outcome, count, openedAt: now, attempts: 0, retryAt: now,
  };
}

export function noticeText(notice: Notice): string {
  return [
    `APS contact alert: ${notice.incident}`,
    `${notice.count} outcome(s) in the five minute-aligned buckets ending ${new Date(notice.openedAt).toISOString()}.`,
    `Incident: ${notice.id}. This is contact-mail monitoring, not a website-build alert.`,
    RULES[notice.incident].action,
    "Use only aggregate counters and safe event codes. No submission data is included.",
  ].join("\n");
}
