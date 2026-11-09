/** Returns a new, unique ID for a toast message. */
export function newToastId(): string {
  return crypto.randomUUID();
}
