import { useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CharacterCount, GridContainer } from '@trussworks/react-uswds';
import { Seo } from '../components/Seo';
import { CONTACT_EMAIL } from '../components/Layout';
import { CONTACT_LIMITS, topicPrefix } from '../../server/contactLimits.ts';
import { ContactVerification, type VerificationState } from '../components/ContactVerification';
import { submitContactRequest } from '../services/contactSubmission';

const TOPICS = [
  'Tax and benefit program operations',
  'Build-ready requirements from policy',
  'Traceable rules and software prototypes',
  'Something else',
];

/**
 * The server caps the whole message at CONTACT_LIMITS.message, and the form adds a topic line in
 * front of what the visitor types. The visitor's limit leaves room for the longest topic line.
 */
const LONGEST_PREFIX = Math.max(...TOPICS.map((topic) => topicPrefix(topic).length));
const MESSAGE_MAX = CONTACT_LIMITS.message - LONGEST_PREFIX;

/**
 * A rough email check: text, one @, a domain with a dot. The server runs the full check.
 * Matches "ana@dhs.gov". Rejects "ana@dhs" and "ana dhs.gov".
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldName = 'name' | 'email' | 'organization' | 'topic' | 'message';
type Errors = Partial<Record<FieldName, string>>;

/** Reads one text field, trimmed; a missing or non-text value becomes an empty string. */
function field(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === 'string' ? value.trim() : '';
}

/** Checks the trimmed values and returns a message for each field that needs a fix. */
function validate(data: FormData): Errors {
  const errors: Errors = {};
  if (!field(data, 'name')) errors.name = 'Enter your name.';
  const email = field(data, 'email');
  if (!email) errors.email = 'Enter your work email.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Enter an email address like name@agency.gov.';
  if (!field(data, 'organization')) errors.organization = 'Enter your organization.';
  if (!field(data, 'topic')) errors.topic = 'Choose a topic.';
  const message = field(data, 'message');
  if (!message) errors.message = 'Enter a message.';
  else if (message.length > MESSAGE_MAX) errors.message = `Shorten your message to ${MESSAGE_MAX} characters or fewer.`;
  return errors;
}

/** Posts once; only a definite server rejection is presented as definitely unsent. */
async function sendContact(data: FormData, token: string): Promise<Status> {
  const result = await submitContactRequest(`${import.meta.env.BASE_URL}api/contact`, {
      name: field(data, 'name'),
      email: field(data, 'email'),
      organization: field(data, 'organization'),
      message: `${topicPrefix(field(data, 'topic'))}${field(data, 'message')}`,
      turnstileToken: token,
  });
  if (result.kind === 'sent') return { kind: 'sent' };
  if (result.kind === 'rejected') return { kind: 'error', message: result.message };
  return {
    kind: 'unconfirmed',
    message: 'The request timed out or lost its reply, so we can’t tell whether your message arrived. Your entries are still here. Please don’t submit it again; use the email link above to ask whether it reached us.',
  };
}

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'error'; message: string }
  | { kind: 'unconfirmed'; message: string };

/** Sends the form and returns the status to show. Bots fill the hidden "website" field; people never see it. */
async function submitContact(data: FormData, token: string): Promise<Status> {
  if (data.get('website')) return { kind: 'sent' };
  return sendContact(data, token);
}

/** USWDS form group: label, optional hint, error message shown after a submit, then the control. */
function Group({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: FieldName;
  label: string;
  error?: string;
  hint?: string;
  children: (describedBy: string | undefined, invalid: boolean) => ReactNode;
}) {
  const describedBy = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div className={`usa-form-group${error ? ' usa-form-group--error' : ''}`}>
      <label className={`usa-label${error ? ' usa-label--error' : ''}`} htmlFor={id}>
        {label}
      </label>
      {hint && (
        <span className="usa-hint" id={`${id}-hint`}>
          {hint}
        </span>
      )}
      {error && (
        <span className="usa-error-message" id={`${id}-error`}>
          {error}
        </span>
      )}
      {children(describedBy, Boolean(error))}
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [errors, setErrors] = useState<Errors>({});
  const [formKey, setFormKey] = useState(0);
  const [verificationKey, setVerificationKey] = useState(0);
  const [verification, setVerification] = useState<VerificationState>({ ready: false, token: '' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === 'sending' || status.kind === 'unconfirmed') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    if (!verification.ready) {
      setStatus({ kind: 'error', message: 'Complete bot verification or email us directly using the link above.' });
      return;
    }
    setStatus({ kind: 'sending' });
    const next = await submitContact(data, verification.token);
    // Tokens may have been consumed even when delivery fails. Never automatically resend.
    setVerification({ ready: false, token: '' });
    setVerificationKey((key) => key + 1);
    if (next.kind === 'sent') setFormKey((key) => key + 1);
    setStatus(next);
  }

  const inputClass = (invalid: boolean) => `usa-input${invalid ? ' usa-input--error' : ''}`;

  return (
    <GridContainer className="padding-y-6">
      <Seo title="Contact" description="Contact us to discuss program workflows, source-linked requirements or tax and benefit system prototypes." path="/contact" />
      <h1 className="font-heading-2xl margin-top-0">Contact</h1>
      <p className="usa-intro measure-5">
        Tell us about the program, the system and the deadline.
      </p>
      <p className="measure-5">
        You can also email{' '}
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
              <p className="usa-alert__text">Thank you. We’ll reply by email.</p>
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
        {status.kind === 'unconfirmed' && (
          <div className="usa-alert usa-alert--warning margin-y-3" role="alert">
            <div className="usa-alert__body">
              <h2 className="usa-alert__heading">Delivery not confirmed</h2>
              <p className="usa-alert__text">{status.message}</p>
            </div>
          </div>
        )}
      </div>

      <form
        key={formKey}
        className="usa-form usa-form--large"
        noValidate
        onSubmit={(event) => {
          void handleSubmit(event);
        }}
      >
        <p className="usa-hint">All fields are required.</p>

        <Group id="name" label="Name" error={errors.name}>
          {(describedBy, invalid) => (
            <input
              className={inputClass(invalid)}
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={CONTACT_LIMITS.name}
              required
              aria-describedby={describedBy}
              aria-invalid={invalid}
            />
          )}
        </Group>

        <Group id="email" label="Work email" error={errors.email}>
          {(describedBy, invalid) => (
            <input
              className={inputClass(invalid)}
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={CONTACT_LIMITS.email}
              required
              aria-describedby={describedBy}
              aria-invalid={invalid}
            />
          )}
        </Group>

        <Group id="organization" label="Organization" error={errors.organization}>
          {(describedBy, invalid) => (
            <input
              className={inputClass(invalid)}
              id="organization"
              name="organization"
              type="text"
              autoComplete="organization"
              maxLength={CONTACT_LIMITS.organization}
              required
              aria-describedby={describedBy}
              aria-invalid={invalid}
            />
          )}
        </Group>

        <Group id="topic" label="Topic" error={errors.topic}>
          {(describedBy, invalid) => (
            <select
              className={`usa-select${invalid ? ' usa-input--error' : ''}`}
              id="topic"
              name="topic"
              defaultValue=""
              required
              aria-describedby={describedBy}
              aria-invalid={invalid}
            >
              <option value="">Choose a topic</option>
              {TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          )}
        </Group>

        <Group id="message" label="Message" error={errors.message}>
          {(describedBy, invalid) => (
            <div className="usa-character-count">
              <CharacterCount
                id="message"
                name="message"
                isTextArea
                maxLength={MESSAGE_MAX}
                required
                className={invalid ? 'usa-input--error' : undefined}
                aria-describedby={[describedBy, 'message-info'].filter(Boolean).join(' ')}
                aria-invalid={invalid}
              />
            </div>
          )}
        </Group>

        <div className="usa-sr-only" aria-hidden="true">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <ContactVerification key={verificationKey} onChange={setVerification} />

        {status.kind === 'unconfirmed' ? (
          <p className="usa-hint margin-top-3">
            To avoid a duplicate, this form is paused. Use the email link above to check delivery before sending another message.
          </p>
        ) : (
          <button className="usa-button margin-top-3" type="submit" disabled={status.kind === 'sending' || !verification.ready}>
            {status.kind === 'sending' ? 'Sending…' : 'Send message'}
          </button>
        )}
        <p className="margin-top-2">
          We use what you send only to reply to you. <Link className="usa-link" to="/privacy">Read how we handle it</Link>.
        </p>
      </form>
    </GridContainer>
  );
}
