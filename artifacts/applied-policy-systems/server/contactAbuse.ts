/** Best-effort, per-isolate protection that needs no provisioned Pages binding.
 * The mail Worker adds a persistent worldwide recipient budget when enforced,
 * plus an approximate Cloudflare-location ceiling before delivery.
 * Fixed windows and the aggregate ceiling bound this map to 20 entries.
 */
export const CONTACT_WINDOW_SECONDS = 60;
export const CONTACT_CLIENT_LIMIT = 3;
export const CONTACT_TOTAL_LIMIT = 20;

export function createContactBudget(now: () => number = Date.now) {
  let expiresAt = 0;
  let total = 0;
  const clients = new Map<string, number>();
  return (client: string): number | undefined => {
    const time = now();
    if (time >= expiresAt) {
      expiresAt = time + CONTACT_WINDOW_SECONDS * 1000;
      total = 0;
      clients.clear();
    }
    const count = clients.get(client) ?? 0;
    if (total >= CONTACT_TOTAL_LIMIT || count >= CONTACT_CLIENT_LIMIT) {
      return Math.max(1, Math.ceil((expiresAt - time) / 1000));
    }
    // Reserve synchronously before any asynchronous send; failures still count.
    total++;
    clients.set(client, count + 1);
    return undefined;
  };
}

export function contactThrottled(retryAfter = CONTACT_WINDOW_SECONDS): Response {
  return Response.json({
    success: false,
    message: "Too many messages. Please wait a minute before trying again, or email contact@appliedpolicysystems.com directly.",
  }, {
    status: 429,
    headers: { "Retry-After": String(retryAfter), "cache-control": "no-store" },
  });
}
