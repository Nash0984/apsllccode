import { useState, type FormEvent } from 'react';
import { GridContainer } from '@trussworks/react-uswds';
import { Seo } from '../components/Seo';
import { CONTACT_EMAIL } from '../components/Layout';

const TOPICS = [
  'Eligibility and quality control expertise',
  'Policy to requirements',
  'Rules-as-code prototypes',
  'Something else',
];

/** Reads one text field; a missing or non-text value becomes an empty string. */
function field(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === 'string' ? value : '';
}

/** Posts the form to /api/contact. Throws with the server's message when it is not accepted. */
async function sendContact(data: FormData): Promise<void> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: field(data, 'name'),
      email: field(data, 'email'),
      organization: field(data, 'organization'),
      message: `[Topic: ${field(data, 'topic')}]\n\n${field(data, 'message')}`,
    }),
  });
  const body = (await response.json().catch(() => ({}))) as { message?: string };
  if (!response.ok) throw new Error(body.message || 'Your message could not be sent.');
}

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string };

/** Sends the form and returns the status to show. Bots fill the hidden "website" field; people never see it. */
async function submitContact(data: FormData): Promise<Status> {
  if (data.get('website')) return { kind: 'sent' };
  try {
    await sendContact(data);
    return { kind: 'sent' };
  } catch (error) {
    return { kind: 'error', message: error instanceof Error ? error.message : 'Your message could not be sent.' };
  }
}

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ kind: 'sending' });
    const next = await submitContact(new FormData(form));
    if (next.kind === 'sent') form.reset();
    setStatus(next);
  }

  return (
    <GridContainer className="padding-y-6">
      <Seo title="Contact" description="Contact Applied Policy Systems about SNAP, Medicaid and tax-credit eligibility work." path="/contact" />
      <h1 className="font-heading-2xl margin-top-0">Contact</h1>
      <p className="usa-intro measure-5">
        Tell us about the program, the system and the deadline. You can also email{' '}
        <a className="usa-link" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
        .
      </p>

      <div aria-live="polite">
        {status.kind === 'sent' && (
          <div className="usa-alert usa-alert--success margin-y-3">
            <div className="usa-alert__body">
              <h2 className="usa-alert__heading">Message sent</h2>
              <p className="usa-alert__text">Thank you. We will reply by email.</p>
            </div>
          </div>
        )}
        {status.kind === 'error' && (
          <div className="usa-alert usa-alert--error margin-y-3" role="alert">
            <div className="usa-alert__body">
              <h2 className="usa-alert__heading">Message not sent</h2>
              <p className="usa-alert__text">{status.message}</p>
            </div>
          </div>
        )}
      </div>

      <form
        className="usa-form usa-form--large"
        onSubmit={(event) => {
          void handleSubmit(event);
        }}
      >
        <p className="usa-hint">All fields are required.</p>

        <label className="usa-label" htmlFor="name">
          Name
        </label>
        <input className="usa-input" id="name" name="name" type="text" autoComplete="name" required maxLength={200} />

        <label className="usa-label" htmlFor="email">
          Work email
        </label>
        <input className="usa-input" id="email" name="email" type="email" autoComplete="email" required maxLength={320} />

        <label className="usa-label" htmlFor="organization">
          Organization
        </label>
        <input className="usa-input" id="organization" name="organization" type="text" autoComplete="organization" required maxLength={200} />

        <label className="usa-label" htmlFor="topic">
          Topic
        </label>
        <select className="usa-select" id="topic" name="topic" required defaultValue={TOPICS[0]}>
          {TOPICS.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>

        <label className="usa-label" htmlFor="message">
          Message
        </label>
        <textarea className="usa-textarea" id="message" name="message" required maxLength={9000} />

        <div className="usa-sr-only" aria-hidden="true">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <button className="usa-button margin-top-3" type="submit" disabled={status.kind === 'sending'}>
          {status.kind === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </form>
    </GridContainer>
  );
}
