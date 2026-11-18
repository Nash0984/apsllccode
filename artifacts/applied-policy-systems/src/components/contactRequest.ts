export interface ContactFormPayload {
  name: string;
  email: string;
  organization: string;
  message: string;
  turnstileToken: string;
}

export class DeliveryNotConfirmedError extends Error {
  constructor() {
    super('Delivery could not be confirmed.');
    this.name = 'DeliveryNotConfirmedError';
  }
}

const REQUEST_TIMEOUT_MS = 30_000;

/**
 * Sends one contact request. A timeout, transport failure or server failure is
 * treated as uncertain because the mailer may have accepted the message before
 * the browser lost its response. The caller must not retry automatically.
 */
export async function postContactForm(
  endpoint: string,
  payload: ContactFormPayload,
  fetcher: typeof fetch = fetch,
  timeoutMs = REQUEST_TIMEOUT_MS,
): Promise<void> {
  const controller = new AbortController();
  let timeout: ReturnType<typeof setTimeout>;
  const timedOut = new Promise<never>((_resolve, reject) => {
    timeout = setTimeout(() => {
      controller.abort();
      reject(new DeliveryNotConfirmedError());
    }, timeoutMs);
  });
  let response: Response;

  try {
    response = await Promise.race([
      fetcher(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      }),
      timedOut,
    ]);
  } catch (error) {
    if (error instanceof DeliveryNotConfirmedError) throw error;
    throw new DeliveryNotConfirmedError();
  } finally {
    clearTimeout(timeout);
  }

  if (response.ok) return;
  if (response.status >= 500) throw new DeliveryNotConfirmedError();

  const body = (await response.json().catch(() => ({}))) as { message?: unknown };
  throw new Error(
    typeof body.message === 'string' ? body.message : 'Your message could not be sent.',
  );
}
