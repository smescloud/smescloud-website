'use client';

/**
 * Shared form primitives for the three solution enquiry experiences
 * (Managed Business Applications, Managed Application Hosting,
 * Managed Kubernetes Namespace).
 *
 * The visual baseline is the Managed Application Hosting workload form:
 * rounded-2xl white cards, compact h-9 controls, xs labels and
 * brand-tinted focus states. These primitives keep the three forms
 * visually and behaviorally consistent without redesigning any page.
 */

import clsx from 'clsx';
import type { ChangeEvent, FormEvent, ReactNode } from 'react';
import { countryNames } from '../../data/countries';
import { ENQUIRY_EMAIL_PATTERN } from '../../lib/enquiry-client';

// ---------------------------------------------------------------------------
// Types and styling constants
// ---------------------------------------------------------------------------

export type SubmissionState = 'idle' | 'sending' | 'success' | 'error';

/** Details every solution form collects before submission. */
export type ContactDetails = {
  fullName: string;
  businessName: string;
  email: string;
  country: string;
  phone: string;
  message: string;
};

export const emptyContactDetails = (): ContactDetails => ({
  fullName: '',
  businessName: '',
  email: '',
  country: '',
  phone: '',
  message: ''
});

export const SOLUTION_FIELD_CLASS =
  'min-w-0 flex-1 bg-transparent px-3 text-xs text-slate-700 outline-none placeholder:text-slate-400';

export const SOLUTION_CONTROL_BASE =
  'flex h-9 items-center overflow-hidden rounded-lg border bg-slate-50 focus-within:ring-2';

export function solutionControlClass(error?: string): string {
  return `${SOLUTION_CONTROL_BASE} ${
    error ? 'border-rose-400 focus-within:ring-rose-100' : 'border-slate-200 focus-within:border-brand-500 focus-within:ring-brand-100'
  }`;
}

// ---------------------------------------------------------------------------
// Field error / label
// ---------------------------------------------------------------------------

export function SolutionFieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <span id={id} role="alert" className="mt-1 block text-[10px] font-medium text-rose-600">
      {message}
    </span>
  ) : null;
}

export function SolutionLabel({
  htmlFor,
  children,
  required = false,
  optional = false
}: {
  htmlFor?: string;
  children: ReactNode;
  required?: boolean;
  optional?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold text-slate-700">
      {children}
      {required && <span className="text-rose-500"> *</span>}
      {optional && <span className="font-normal text-slate-400"> (optional)</span>}
    </label>
  );
}

// ---------------------------------------------------------------------------
// Text input
// ---------------------------------------------------------------------------

export function SolutionInput({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  hint,
  error,
  required = false,
  optional = false,
  inputMode,
  min,
  maxLength
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  inputMode?: 'text' | 'numeric' | 'decimal' | 'email' | 'tel';
  min?: number;
  maxLength?: number;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <SolutionLabel htmlFor={id} required={required} optional={optional}>
        {label}
      </SolutionLabel>
      <span className={solutionControlClass(error)}>
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          placeholder={placeholder}
          inputMode={inputMode}
          min={min}
          maxLength={maxLength}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={SOLUTION_FIELD_CLASS}
        />
      </span>
      {error ? (
        <SolutionFieldError id={errorId} message={error} />
      ) : hint ? (
        <span className="mt-1 block text-[10px] text-slate-400">{hint}</span>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Select
// ---------------------------------------------------------------------------

export function SolutionSelect({
  id,
  label,
  value,
  options,
  onChange,
  placeholder,
  hint,
  error,
  required = false,
  optional = false,
  ariaLabel
}: {
  id: string;
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  ariaLabel?: string;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <SolutionLabel htmlFor={id} required={required} optional={optional}>
        {label}
      </SolutionLabel>
      <span className={solutionControlClass(error)}>
        <select
          id={id}
          name={id}
          value={value}
          aria-label={ariaLabel ?? label}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`min-w-0 flex-1 appearance-none bg-transparent px-3 text-xs outline-none ${value ? 'text-slate-700' : 'text-slate-400'}`}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <span aria-hidden="true" className="px-2 text-slate-400">
          ⌄
        </span>
      </span>
      {error ? (
        <SolutionFieldError id={errorId} message={error} />
      ) : hint ? (
        <span className="mt-1 block text-[10px] text-slate-400">{hint}</span>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Country select (shared full list)
// ---------------------------------------------------------------------------

export function CountrySelect({
  id,
  label = 'Country',
  value,
  onChange,
  error,
  required = false,
  optional = false
}: {
  id: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  optional?: boolean;
}) {
  return (
    <SolutionSelect
      id={id}
      label={label}
      value={value}
      options={countryNames}
      onChange={onChange}
      placeholder="Select your country"
      error={error}
      required={required}
      optional={optional}
    />
  );
}

// ---------------------------------------------------------------------------
// Textarea
// ---------------------------------------------------------------------------

export function SolutionTextarea({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  required = false,
  optional = false,
  rows = 3,
  maxLength = 1000
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  rows?: number;
  maxLength?: number;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <SolutionLabel htmlFor={id} required={required} optional={optional}>
        {label}
      </SolutionLabel>
      <span
        className={`flex overflow-hidden rounded-lg border bg-slate-50 focus-within:ring-2 ${
          error ? 'border-rose-400 focus-within:ring-rose-100' : 'border-slate-200 focus-within:border-brand-500 focus-within:ring-brand-100'
        }`}
      >
        <textarea
          id={id}
          name={id}
          rows={rows}
          maxLength={maxLength}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="min-w-0 flex-1 resize-y bg-transparent px-3 py-2 text-xs leading-5 text-slate-700 outline-none placeholder:text-slate-400"
        />
      </span>
      {error ? (
        <SolutionFieldError id={errorId} message={error} />
      ) : hint ? (
        <span className="mt-1 block text-[10px] text-slate-400">{hint}</span>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Checkbox / checkbox group
// ---------------------------------------------------------------------------

export function SolutionCheckbox({
  id,
  label,
  checked,
  onChange,
  hint
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  hint?: string;
}) {
  return (
    <label htmlFor={id} className="flex items-start gap-2 text-xs leading-5 text-slate-600">
      <input
        id={id}
        name={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
      />
      <span>
        {label}
        {hint && <span className="block text-[10px] text-slate-400">{hint}</span>}
      </span>
    </label>
  );
}

export function SolutionCheckboxGroup({
  legend,
  options,
  selected,
  onToggle,
  hint
}: {
  legend: string;
  options: readonly string[];
  selected: readonly string[];
  onToggle: (option: string) => void;
  hint?: string;
}) {
  return (
    <fieldset className="sm:col-span-2">
      <legend className="mb-1.5 block text-xs font-semibold text-slate-700">{legend}</legend>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((option) => {
          const checked = selected.includes(option);
          return (
            <label
              key={option}
              className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs shadow-sm transition ${
                checked ? 'border-brand-400 bg-brand-50 font-semibold text-brand-700' : 'border-slate-200 bg-white text-slate-700 hover:border-brand-200'
              }`}
            >
              <input
                type="checkbox"
                name={legend}
                value={option}
                checked={checked}
                onChange={() => onToggle(option)}
                className="h-3.5 w-3.5 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
              {option}
            </label>
          );
        })}
      </div>
      {hint && <span className="mt-1 block text-[10px] text-slate-400">{hint}</span>}
    </fieldset>
  );
}

// ---------------------------------------------------------------------------
// Toggle (switch)
// ---------------------------------------------------------------------------

export function SolutionToggle({
  label,
  checked,
  onToggle,
  description
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
  description?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="text-xs text-slate-700">
        <strong>{label}</strong>
        {description && <span className="block text-[10px] text-slate-400">{description}</span>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={onToggle}
        className={`relative h-5 w-9 shrink-0 rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
          checked ? 'bg-brand-500' : 'bg-slate-300'
        }`}
      >
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm ${checked ? 'right-0.5' : 'left-0.5'}`} />
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Privacy consent
// ---------------------------------------------------------------------------

export function SolutionPrivacyConsent({
  id,
  checked,
  onChange,
  error
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="flex items-start gap-2 text-xs leading-5 text-slate-600">
        <input
          id={id}
          name={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
        />
        <span>
          I agree to the{' '}
          <a href="/legal/privacy" className="font-semibold text-brand-600 hover:text-brand-700">
            Privacy Policy
          </a>
          . <span className="text-rose-500">*</span>
        </span>
      </label>
      <SolutionFieldError id={errorId} message={error} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Honeypot (invisible spam trap)
// ---------------------------------------------------------------------------

export function SolutionHoneypot({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <input
      type="text"
      name="honeypot"
      value={value}
      onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
      className="sr-only"
      autoComplete="off"
      tabIndex={-1}
      aria-hidden="true"
    />
  );
}

// ---------------------------------------------------------------------------
// Status banners
// ---------------------------------------------------------------------------

export function SolutionStatusBanner({
  status,
  errorMessage,
  successMessage,
  reference
}: {
  status: SubmissionState;
  errorMessage?: string;
  successMessage: string;
  reference?: string;
}) {
  if (status === 'error' && errorMessage) {
    return (
      <div role="alert" className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
        {errorMessage}
      </div>
    );
  }
  if (status === 'success') {
    return (
      <div role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-700">
        <p className="font-semibold">{successMessage}</p>
        {reference && <p className="mt-1">Reference: {reference}</p>}
      </div>
    );
  }
  return null;
}

// ---------------------------------------------------------------------------
// Submit button
// ---------------------------------------------------------------------------

export function SolutionSubmitButton({ status, label = 'Submit for Review', disabled = false }: { status: SubmissionState; label?: string; disabled?: boolean }) {
  return (
    <button
      type="submit"
      disabled={disabled || status === 'sending'}
      className="rounded-lg bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 disabled:pointer-events-none disabled:opacity-50"
    >
      {status === 'sending' ? 'Submitting...' : label}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Shell / section headers
// ---------------------------------------------------------------------------

export function SolutionFormShell({
  id,
  eyebrow,
  heading,
  subheading,
  onSubmit,
  children,
  className
}: {
  id?: string;
  eyebrow?: string;
  heading: string;
  subheading?: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <form
      id={id}
      onSubmit={onSubmit}
      noValidate
      className={clsx(
        'rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-6',
        id && 'scroll-mt-24',
        className
      )}
    >
      {eyebrow && <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-600">{eyebrow}</p>}
      <h3 className="mt-2 text-xl font-semibold tracking-[-0.04em] text-slate-900">{heading}</h3>
      {subheading && <p className="mt-1 text-xs leading-5 text-slate-500">{subheading}</p>}
      <div className="mt-5 space-y-4">{children}</div>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Contact details section (shared identity fields)
// ---------------------------------------------------------------------------

export function ContactDetailsSection({
  idPrefix,
  value,
  errors,
  onChange,
  legend = 'Your details'
}: {
  idPrefix: string;
  value: ContactDetails;
  errors: Record<string, string>;
  onChange: (field: keyof ContactDetails, value: string) => void;
  legend?: string;
}) {
  const id = (field: string) => `${idPrefix}-${field}`;
  return (
    <fieldset>
      <legend className="text-[10px] font-semibold uppercase tracking-[0.08em] text-brand-600">{legend}</legend>
      <div className="mt-4 grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <SolutionInput id={id('fullName')} label="Full name" required value={value.fullName} onChange={(v) => onChange('fullName', v)} error={errors.fullName} placeholder="John Doe" />
        <SolutionInput id={id('businessName')} label="Business name" required value={value.businessName} onChange={(v) => onChange('businessName', v)} error={errors.businessName} placeholder="Your company name" />
        <SolutionInput id={id('email')} label="Work email" type="email" inputMode="email" required value={value.email} onChange={(v) => onChange('email', v)} error={errors.email} placeholder="you@company.com" />
        <CountrySelect id={id('country')} required value={value.country} onChange={(v) => onChange('country', v)} error={errors.country} />
        <SolutionInput id={id('phone')} label="Phone" type="tel" inputMode="tel" optional value={value.phone} onChange={(v) => onChange('phone', v)} placeholder="+44 20 1234 5678" />
        <div className="sm:col-span-2">
          <SolutionTextarea id={id('message')} label="Additional notes" optional value={value.message} onChange={(v) => onChange('message', v)} placeholder="Anything else we should know?" />
        </div>
      </div>
    </fieldset>
  );
}

// ---------------------------------------------------------------------------
// Validation helper (shared client-side identity rules)
// ---------------------------------------------------------------------------

export function validateContactDetails(details: ContactDetails, privacyConsent: boolean): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!details.fullName.trim()) errors.fullName = 'Please enter your full name.';
  if (!details.businessName.trim()) errors.businessName = 'Please enter your business name.';
  if (!details.email.trim()) {
    errors.email = 'Please enter your work email.';
  } else if (!ENQUIRY_EMAIL_PATTERN.test(details.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!details.country.trim()) errors.country = 'Please select your country.';
  if (!privacyConsent) errors.privacyConsent = 'You must agree to the privacy policy.';
  return errors;
}

// ---------------------------------------------------------------------------
// Review summary (grouped cards, empty optional values omitted)
// ---------------------------------------------------------------------------

export type ReviewItem = { label: string; value?: string | null };
export type ReviewGroup = { title: string; items: ReviewItem[] };

export function SolutionReviewSummary({ groups }: { groups: ReviewGroup[] }) {
  const visible = groups
    .map((group) => ({ ...group, items: group.items.filter((item) => item.value && String(item.value).trim()) }))
    .filter((group) => group.items.length > 0);

  if (visible.length === 0) return null;

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {visible.map((group) => (
        <div key={group.title} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-700">{group.title}</p>
          <dl className="mt-3 space-y-1.5">
            {group.items.map((item) => (
              <div key={item.label} className="flex justify-between gap-4 text-xs">
                <dt className="font-medium text-slate-500">{item.label}</dt>
                <dd className="text-right font-semibold text-slate-800">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
