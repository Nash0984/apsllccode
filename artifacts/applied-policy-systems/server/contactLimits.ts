/**
 * Field limits for POST /api/contact. The endpoint's schema (functions/api/contact.ts)
 * and the contact form (src/pages/Contact.tsx) both read them from here.
 */
export const CONTACT_LIMITS = {
  name: 200,
  email: 320,
  organization: 200,
  /** Applies to the whole message the form sends, including its topic line. */
  message: 10000,
} as const;

/** The topic line the form puts before the visitor's message. */
export function topicPrefix(topic: string): string {
  return `[Topic: ${topic}]\n\n`;
}
