export type ContactSubmissionResult =
  | { kind: 'sent' }
  | { kind: 'rejected'; message: string }
  | { kind: 'unconfirmed' };

export const CONTACT_REQUEST_TIMEOUT_MS = 20_000;

/**
 * Sends once and bounds how long the page waits. A network or server failure
 * cannot establish whether an email was delivered, so it must not be retried
 * automatically or reported as definitely unsent.
 */
export async function submitContactRequest(
  url: string,
  payload: Record<string, string>,
  timeoutMs = CONTACT_REQUEST_TIMEOUT_MS,
  fetchRequest: typeof fetch = fetch,
): Promise<ContactSubmissionResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchRequest(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const body = await response.json().catch(() => ({})) as { success?: boolean; message?: string };
    if (response.ok && body.success === true) return { kind: 'sent' };
    if (response.ok) return { kind: 'unconfirmed' };
    if (response.status >= 500) return { kind: 'unconfirmed' };
    return { kind: 'rejected', message: body.message || 'Your message could not be sent.' };
  } catch {
    return { kind: 'unconfirmed' };
  } finally {
    clearTimeout(timer);
  }
}
