export function newRequestId(): string {
  return crypto.randomUUID();
}

export function withRequestId(response: Response, requestId: string): Response {
  const headers = new Headers(response.headers);
  headers.set("x-request-id", requestId);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

/** Log only fixed event names and opaque request IDs, never request or provider contents. */
export function logAiFailure(event: string, requestId: string): void {
  console.error(JSON.stringify({ event, requestId }));
}
