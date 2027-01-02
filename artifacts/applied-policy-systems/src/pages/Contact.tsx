import './contact.css';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router';
import { CharacterCount, GridContainer } from '@trussworks/react-uswds';
import { CONTACT_EMAIL } from '../components/Layout';
import { CONTACT_LIMITS, topicPrefix } from '../../server/contactLimits.ts';
import { ContactVerification, type VerificationState } from '../components/ContactVerification';
import { DeliveryNotConfirmedError, postContactForm } from '../components/contactRequest';
import { STARTING_AUDIENCE_GROUPS } from '../content/services';

const TOPICS = [
  'Fit a rule to how the office works',
  'Requirements a vendor can build',
  'Benefit and tax rules API',
  'Something else',
];

const TOPIC_BY_SLUG: Record<string, string> = {
  'program-operations': 'Fit a rule to how the office works',
  requirements: 'Requirements a vendor can build',
  'rules-api': 'Benefit and tax rules API',
};

const TOPIC_NOTES: Record<string, string> = {
  'program-operations': 'Pre-selected topic: Fit a rule to how the office works. Share the program, where cases stall and your target date.',
  requirements: 'Pre-selected topic: Requirements a vendor can build. Share the policy change, the vendor handoff and when work starts.',
  'rules-api': 'Pre-selected topic: Benefit and tax rules API. Share which programs, jurisdictions and target dates you are looking at.',
};

const STARTING_OPTIONS = STARTING_AUDIENCE_GROUPS.flatMap((group) => group.options);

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

async function sendContact(data: FormData, token: string): Promise<void> {
  await postContactForm(`${import.meta.env.BASE_URL}api/contact`, {
      name: field(data, 'name'),
      email: field(data, 'email'),
      organization: field(data, 'organization'),
      message: `${topicPrefix(field(data, 'topic'))}${field(data, 'message')}`,
      turnstileToken: token,
  });
}

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'unconfirmed' }
  | { kind: 'error'; message: string };

/** Sends the form and returns the status to show. Bots fill the hidden "website" field; people never see it. */
async function submitContact(data: FormData, token: string): Promise<Status> {
  if (data.get('website')) return { kind: 'sent' };
  try {
    await sendContact(data, token);
    return { kind: 'sent' };
  } catch (error) {
    if (error instanceof DeliveryNotConfirmedError) return { kind: 'unconfirmed' };
    return { kind: 'error', message: error instanceof Error ? error.message : 'Your message could not be sent.' };
  }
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
  const [searchParams] = useSearchParams();
  const topicSlug = searchParams.get('topic') ?? '';
  const optionParam = searchParams.get('option')?.trim().toLowerCase() ?? '';
  const matchedOption = STARTING_OPTIONS.find((option) => option.id === optionParam);
  const resolvedTopicSlug = matchedOption?.contactTopic ?? topicSlug;
  const prefilledTopic = Object.hasOwn(TOPIC_BY_SLUG, resolvedTopicSlug) ? TOPIC_BY_SLUG[resolvedTopicSlug] : '';

  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [errors, setErrors] = useState<Errors>({});
  const [formKey, setFormKey] = useState(0);
  const [selectedTopic, setSelectedTopic] = useState(prefilledTopic);
  const [verificationKey, setVerificationKey] = useState(0);
  const [verification, setVerification] = useState<VerificationState>({ ready: false, token: '' });

  useEffect(() => {
    setSelectedTopic(prefilledTopic);
  }, [prefilledTopic]);

  const scopingNote = matchedOption
    ? `Selected starting option: ${matchedOption.title}. Share your program, jurisdiction and target date below.`
    : (Object.hasOwn(TOPIC_NOTES, resolvedTopicSlug) ? TOPIC_NOTES[resolvedTopicSlug] : '');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === 'sending') return;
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
    if (next.kind === 'sent') {
      setFormKey((key) => key + 1);
      setSelectedTopic('');
    }
    setStatus(next);
  }

  function clearFieldError(name: FieldName) {
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  const inputClass = (invalid: boolean) => `usa-input${invalid ? ' usa-input--error' : ''}`;

  return (
    <>
      <section className="site-page-head">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark">Contact</p>
          <h1 className="font-heading-2xl margin-top-1">Contact</h1>
          <p className="usa-intro measure-5">
            Tell us which program you run, where cases get stuck and what decision or deadline you're facing. A few sentences are enough to start.
          </p>
          <p className="measure-5 margin-bottom-0">
            We advise public agencies and delivery partners, and we can't review individual benefit applications or give personal legal or tax advice.
          </p>
        </GridContainer>
      </section>
      <GridContainer className="padding-y-6">
        <div className="contact-layout">
          <div className="contact-form-card">
            <p className="contact-form-note">
              Please don't include tax returns, case files or other sensitive records. You can also email{' '}
              <a className="usa-link" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>

            {scopingNote && status.kind !== 'sent' && (
              <div className="usa-alert usa-alert--info usa-alert--slim margin-y-3" role="status" data-testid="contact-scoping-banner">
                <div className="usa-alert__body">
                  <p className="usa-alert__text">{scopingNote}</p>
                </div>
              </div>
            )}

            <div aria-live="polite">
              {status.kind === 'sent' && (
                <div className="usa-alert usa-alert--success margin-y-3">
                  <div className="usa-alert__body">
                    <h2 className="usa-alert__heading">Message submitted</h2>
                    <p className="usa-alert__text">Our email service accepted your message. Thank you. We'll reply by email.</p>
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
                    <p className="usa-alert__text">
                      We couldn't confirm whether your message was delivered. It may still have reached us. To avoid a
                      duplicate, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> before trying again.
                    </p>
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
              <p className="usa-hint margin-top-0">All fields are required.</p>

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
                    onChange={() => { clearFieldError('name'); }}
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
                    inputMode="email"
                    autoComplete="email"
                    maxLength={CONTACT_LIMITS.email}
                    required
                    aria-describedby={describedBy}
                    aria-invalid={invalid}
                    onChange={() => { clearFieldError('email'); }}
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
                    onChange={() => { clearFieldError('organization'); }}
                  />
                )}
              </Group>

              <Group id="topic" label="Topic" error={errors.topic}>
                {(describedBy, invalid) => (
                  <select
                    className={`usa-select${invalid ? ' usa-input--error' : ''}`}
                    id="topic"
                    name="topic"
                    value={selectedTopic}
                    required
                    aria-describedby={describedBy}
                    aria-invalid={invalid}
                    onChange={(event) => {
                      setSelectedTopic(event.target.value);
                      clearFieldError('topic');
                    }}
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
                      onChange={() => { clearFieldError('message'); }}
                    />
                  </div>
                )}
              </Group>

              <div className="usa-sr-only" aria-hidden="true">
                <label htmlFor="website">Leave this field empty</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <ContactVerification key={verificationKey} onChange={setVerification} />

              <button className="usa-button margin-top-3" type="submit" disabled={status.kind === 'sending' || !verification.ready}>
                {status.kind === 'sending' ? 'Sending...' : 'Send message'}
              </button>
              <p className="margin-top-2 margin-bottom-0">
                By sending this message you agree to the <Link className="usa-link" to="/terms">terms of use</Link>.{' '}
                We use what you send only to reply to you. <Link className="usa-link" to="/privacy">Read how we handle it</Link>.
              </p>
            </form>
          </div>

          <aside className="contact-aside" aria-label="Before you write">
            <div className="usa-summary-box" role="region" aria-labelledby="first-note-title">
              <h2 className="usa-summary-box__heading" id="first-note-title">What helps in a first note</h2>
              <div className="usa-summary-box__text">
                <ul className="usa-list">
                  <li>The program and jurisdiction you support</li>
                  <li>The rule change, notice, form or handoff slowing cases down</li>
                  <li>Your target deadline, release window or procurement schedule</li>
                </ul>
              </div>
            </div>

            <div className="contact-direct-card">
              <h2>Direct email</h2>
              <p>
                We'll reply by email to answer your question or set up a short scoping conversation. Prefer email over the form?
              </p>
              <a className="usa-link contact-direct-email" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </div>
          </aside>
        </div>
      </GridContainer>
    </>
  );
}
