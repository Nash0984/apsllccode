import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { GridContainer } from '@trussworks/react-uswds';

type Part = { id: string; label: string };

/**
 * The frame every tool page shares. A dark bar under the site menu names the tool and links to its parts,
 * the way GOV.UK's service navigation sits under its header. The tool fills the page under the bar, and
 * "How this tool works" comes after it, so the working tool is the first thing a visitor sees.
 */
export function ToolFrame({ title, titleId, parts, children, about }: {
  title: string;
  titleId: string;
  parts: Part[];
  children: ReactNode;
  about: ReactNode;
}) {
  return (
    <>
      <div className="tool-bar-top">
        <GridContainer>
          <p className="tool-bar-top__back"><Link to="/tools">Tools</Link></p>
          <h1 id={titleId} className="tool-bar-top__title">{title}</h1>
          <nav aria-label={`Parts of ${title}`}>
            <ul className="tool-bar-top__parts">
              {parts.map((part) => (
                <li key={part.id}><a href={`#${part.id}`}>{part.label}</a></li>
              ))}
              <li><a href="#how-this-tool-works">How this tool works</a></li>
            </ul>
          </nav>
        </GridContainer>
      </div>
      <GridContainer className="tool-body">{children}</GridContainer>
      <section className="tool-about" aria-labelledby="how-this-tool-works">
        <GridContainer>
          <h2 id="how-this-tool-works" className="font-heading-lg margin-top-0">How this tool works</h2>
          {about}
        </GridContainer>
      </section>
    </>
  );
}

/** A dollar box with a $ prefix, sized for a phone keyboard, with an error line when the entry cannot be read. */
export function MoneyInput({ id, label, hint, value, error, onChange }: {
  id: string;
  label: string;
  hint?: string;
  value: string;
  error: string | null;
  onChange: (typed: string) => void;
}) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const described = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined;
  return (
    <div className={`usa-form-group margin-top-0 ${error ? 'usa-form-group--error' : ''}`}>
      <label className={`usa-label margin-top-0 ${error ? 'usa-label--error' : ''}`} htmlFor={id}>{label}</label>
      {hint && <div className="usa-hint" id={hintId}>{hint}</div>}
      {error && <span className="usa-error-message" id={errorId} role="alert">{error}</span>}
      <div className="usa-input-group tool-money">
        <div className="usa-input-prefix" aria-hidden="true">$</div>
        <input
          id={id}
          className={`usa-input ${error ? 'usa-input--error' : ''}`}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          aria-describedby={described}
          aria-invalid={error ? true : undefined}
          onChange={(event) => { onChange(event.target.value); }}
        />
      </div>
    </div>
  );
}
