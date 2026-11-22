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
 * Sends one contact request. Only the API's explicit acceptance confirms success.
 * A transport or unexplained server failure is uncertain: the mailer may have
 * accepted the message before the browser lost its response. Never auto-retry.
 */
export async function postContactForm(
  endpoint: string,
  payload: ContactFormPayload,
  fetcher: typeof fetch = fetch,
  timeoutMs = REQUEST_TIMEOUT_MS,
): Promise<void> {
  const controller = new AbortController();
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const timedOut = new Promise<never>((_resolve, reject) => {
    timeout = setTimeout(() => {
      controller.abort();
      reject(new DeliveryNotConfirmedError());
    }, timeoutMs);
  });
  let result: { response: Response; body: unknown };

  try {
    result = await Promise.race([
      fetcher(endpoint, {
        method: 'POST',
        redirect: 'error',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      }).then(async (response) => ({
        response,
        body: await response.json().catch(() => undefined),
      })),
      timedOut,
    ]);
  } catch (error) {
    if (error instanceof DeliveryNotConfirmedError) throw error;
    throw new DeliveryNotConfirmedError();
  } finally {
    clearTimeout(timeout);
  }

  const { response, body } = result;
  const outcome = body && typeof body === 'object'
    ? body as { success?: unknown; delivery?: unknown; message?: unknown }
    : undefined;
  if (response.ok && outcome?.success === true) return;
  const rejectedBeforeSend = outcome?.success === false && outcome.delivery === 'not_sent';
  if (response.status < 400 || (response.status >= 500 && !rejectedBeforeSend)) {
    throw new DeliveryNotConfirmedError();
  }

  throw new Error(
    outcome?.success === false && typeof outcome.message === 'string'
      ? outcome.message : 'Your message could not be sent.',
  );
}
