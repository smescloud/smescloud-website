'use client';

import { type FormEvent, useRef, useState } from 'react';
import {
  ContactDetailsSection,
  SolutionHoneypot,
  SolutionInput,
  SolutionPrivacyConsent,
  SolutionReviewSummary,
  SolutionStatusBanner,
  SolutionSubmitButton,
  SolutionTextarea,
  type ContactDetails,
  type ReviewGroup,
  type SubmissionState,
  emptyContactDetails,
  validateContactDetails
} from '../forms/solution-form';
import { createEnquirySubmissionId, getEnquiryMetadata, submitWebsiteEnquiry } from '../../lib/enquiry-client';
import { useTurnstile } from '../forms/turnstile-widget';

const CPU_OPTIONS = ['1 vCPU', '2 vCPU', '4 vCPU', 'Custom / discuss'];
const MEMORY_OPTIONS = ['2 GB', '4 GB', '8 GB', '16 GB', 'Custom / discuss'];
const STORAGE_OPTIONS = ['20 GB', '50 GB', '100 GB', '200 GB', 'Custom / discuss'];
const ACCESS_MODES = ['Managed GitOps', 'Direct Kubernetes Access', 'Need help choosing'];

function ResourceIcon({ type }: { type: 'cpu' | 'memory' | 'storage' }) {
  if (type === 'cpu') {
    return (
      <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="6.5" y="6.5" width="11" height="11" rx="1.5" />
        <path d="M9.5 9.5h5v5h-5zM9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3" />
      </svg>
    );
  }

  if (type === 'memory') {
    return (
      <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="4" y="7" width="16" height="10" rx="1.5" />
        <path d="M7.5 10h3v4h-3zM13.5 10h3v4h-3zM7 4v3M12 4v3M17 4v3M7 17v3M12 17v3M17 17v3" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </svg>
  );
}

function RequirementIcon({ type }: { type: 'backup' | 'domain' | 'alerts' }) {
  const paths = {
    backup: <><path d="M6 17.5A4.5 4.5 0 1 1 7.8 9a5.2 5.2 0 0 1 9.9 1.8A3.6 3.6 0 0 1 18 17.5H6Z" /><path d="M12 10v6M9.8 13.8 12 16l2.2-2.2" /></>,
    domain: <><circle cx="12" cy="12" r="8" /><path d="M4.5 12h15M12 4c2 2.2 3 4.9 3 8s-1 5.8-3 8c-2-2.2-3-4.9-3-8s1-5.8 3-8Z" /></>,
    alerts: <><path d="M7 17h10l-1.4-2.3V10a3.6 3.6 0 0 0-7.2 0v4.7L7 17Z" /><path d="M10 20h4" /></>
  };

  return <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">{paths[type]}</svg>;
}

function ResourceSelect({ label, value, type, options, onChange }: { label: string; value: string; type: 'cpu' | 'memory' | 'storage'; options: string[]; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium text-slate-800">{label}</span>
      <span className="flex h-10 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
        <span className="flex w-10 shrink-0 items-center justify-center border-r border-slate-200 text-brand-600">
          <ResourceIcon type={type} />
        </span>
        <select value={value} onChange={(event) => onChange(event.target.value)} aria-label={label} className="min-w-0 flex-1 appearance-none bg-white px-3 text-xs text-slate-800 outline-none">
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
        <span aria-hidden="true" className="flex w-8 items-center justify-center text-slate-400">⌄</span>
      </span>
    </label>
  );
}

function AddonToggle({ label, type, checked, onToggle }: { label: string; type: 'backup' | 'domain' | 'alerts'; checked: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
        checked ? 'border-brand-400 bg-brand-100/70 font-semibold text-brand-700' : 'border-slate-200 bg-white text-slate-700 hover:border-brand-200 hover:text-brand-700'
      }`}
    >
      <span className="text-brand-600"><RequirementIcon type={type} /></span>
      {label}
      <span aria-hidden="true" className={`ml-1 inline-flex h-4 w-7 items-center rounded-full p-0.5 transition ${checked ? 'justify-end bg-brand-500' : 'justify-start bg-slate-300'}`}>
        <span className="h-3 w-3 rounded-full bg-white shadow-sm" />
      </span>
    </button>
  );
}

export function NamespaceRequestForm() {
  const security = useTurnstile();
  const submissionIdRef = useRef<string | null>(null);
  const [resources, setResources] = useState({ cpu: '1 vCPU', memory: '2 GB', persistentStorage: '20 GB' });
  const [accessMode, setAccessMode] = useState(ACCESS_MODES[0]);
  const [addons, setAddons] = useState({ backup: false, https: false, highAvailability: false });
  const [notes, setNotes] = useState({ domain: '', persistentVolumeNotes: '', workloadNotes: '', availabilityRequirements: '', backupRequirements: '' });
  const [contact, setContact] = useState<ContactDetails>(emptyContactDetails());
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmissionState>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [reference, setReference] = useState('');

  const updateNotes = (field: keyof typeof notes, value: string) => setNotes((current) => ({ ...current, [field]: value }));

  const updateContact = (field: keyof ContactDetails, value: string) => {
    setContact((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    const nextErrors = validateContactDetails(contact, privacyConsent);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('error');
      setServerMessage('Please correct the highlighted fields and try again.');
      return;
    }

    if (!security.token) {
      setStatus('error');
      setServerMessage('Please complete the security verification and try again.');
      return;
    }

    setStatus('sending');
    setServerMessage('');
    setReference('');

    try {
      submissionIdRef.current ??= createEnquirySubmissionId();
      const result = await submitWebsiteEnquiry({
        formType: 'managed-kubernetes-namespace',
        fullName: contact.fullName,
        businessName: contact.businessName,
        email: contact.email,
        country: contact.country,
        phone: contact.phone,
        solution: 'Managed Kubernetes Namespace',
        message: contact.message,
        privacyConsent,
        honeypot,
        turnstileToken: security.token,
        submissionId: submissionIdRef.current,
        requirements: {
          cpu: resources.cpu,
          memory: resources.memory,
          persistentStorage: resources.persistentStorage,
          accessMode,
          backup: addons.backup,
          https: addons.https,
          highAvailability: addons.highAvailability,
          domain: notes.domain,
          persistentVolumeNotes: notes.persistentVolumeNotes,
          workloadNotes: notes.workloadNotes,
          availabilityRequirements: notes.availabilityRequirements,
          backupRequirements: notes.backupRequirements
        },
        ...getEnquiryMetadata()
      });

      if (!result.ok) {
        setErrors(result.errors ?? {});
        setStatus('error');
        setServerMessage(result.message || 'We could not submit your request. Please try again.');
        return;
      }

      setStatus('success');
      setReference(result.reference ?? '');
      setServerMessage('');
      submissionIdRef.current = null;
    } catch {
      setStatus('error');
      setServerMessage('We could not submit your request. Please try again.');
    } finally {
      security.reset();
    }
  };

  const reviewGroups: ReviewGroup[] = [
    {
      title: 'Resources',
      items: [
        { label: 'Compute', value: resources.cpu },
        { label: 'Memory', value: resources.memory },
        { label: 'Storage', value: resources.persistentStorage },
        { label: 'Access mode', value: accessMode },
        {
          label: 'Add-ons',
          value: [
            addons.backup ? 'Backup' : '',
            addons.https ? 'HTTPS / custom domain' : '',
            addons.highAvailability ? 'High availability' : ''
          ]
            .filter(Boolean)
            .join(', ')
        }
      ]
    },
    {
      title: 'Requirements',
      items: [
        { label: 'Domain / hostname', value: notes.domain },
        { label: 'Persistent volumes', value: notes.persistentVolumeNotes },
        { label: 'Workloads', value: notes.workloadNotes },
        { label: 'Availability', value: notes.availabilityRequirements },
        { label: 'Backup needs', value: notes.backupRequirements }
      ]
    },
    {
      title: 'Contact',
      items: [
        { label: 'Name', value: contact.fullName },
        { label: 'Business', value: contact.businessName },
        { label: 'Email', value: contact.email },
        { label: 'Country', value: contact.country },
        { label: 'Phone', value: contact.phone }
      ]
    }
  ];

  return (
    <form id="namespace-request" onSubmit={handleSubmit} noValidate className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_45px_rgba(15,23,42,0.08)] sm:p-5">
      <div className="flex items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
          <span className="text-brand-500">◇</span>
          RESOURCE REQUEST
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-brand-600">
          <span className="text-sm leading-none">⬡</span> Namespace
        </span>
      </div>

      <div className="mt-5 rounded-xl border border-slate-100 bg-white p-3 shadow-[0_2px_12px_rgba(15,23,42,0.04)] sm:p-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <ResourceSelect label="Compute" value={resources.cpu} type="cpu" options={CPU_OPTIONS} onChange={(value) => setResources((current) => ({ ...current, cpu: value }))} />
          <ResourceSelect label="Memory" value={resources.memory} type="memory" options={MEMORY_OPTIONS} onChange={(value) => setResources((current) => ({ ...current, memory: value }))} />
          <div className="sm:col-span-2">
            <ResourceSelect label="Persistent Storage" value={resources.persistentStorage} type="storage" options={STORAGE_OPTIONS} onChange={(value) => setResources((current) => ({ ...current, persistentStorage: value }))} />
          </div>
        </div>

        <div className="mt-5 rounded-lg bg-brand-50/70 p-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-brand-600">Optional add-ons</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <AddonToggle label="Backup" type="backup" checked={addons.backup} onToggle={() => setAddons((current) => ({ ...current, backup: !current.backup }))} />
            <AddonToggle label="HTTPS / custom domain" type="domain" checked={addons.https} onToggle={() => setAddons((current) => ({ ...current, https: !current.https }))} />
            <AddonToggle label="High availability" type="alerts" checked={addons.highAvailability} onToggle={() => setAddons((current) => ({ ...current, highAvailability: !current.highAvailability }))} />
          </div>
        </div>

        <fieldset className="mt-5">
          <legend className="text-[10px] font-semibold uppercase tracking-[0.08em] text-brand-600">Access mode</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {ACCESS_MODES.map((mode) => (
              <label
                key={mode}
                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs shadow-sm transition ${
                  accessMode === mode ? 'border-brand-400 bg-brand-50 font-semibold text-brand-700' : 'border-slate-200 bg-white text-slate-700 hover:border-brand-200'
                }`}
              >
                <input
                  type="radio"
                  name="accessMode"
                  value={mode}
                  checked={accessMode === mode}
                  onChange={() => setAccessMode(mode)}
                  className="h-3.5 w-3.5 border-slate-300 text-brand-600 focus:ring-brand-500"
                />
                {mode}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="relative mt-4 flex min-h-[86px] items-center overflow-hidden rounded-xl bg-brand-50/60 px-4 py-4 sm:px-5">
        <div className="relative z-10 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 text-2xl text-brand-600">♧</span>
          <div>
            <p className="text-sm font-semibold text-slate-800">Flexible. Scalable. Yours.</p>
            <p className="mt-1 text-[11px] text-slate-600">Start small, scale anytime.</p>
          </div>
        </div>
        <div aria-hidden="true" className="absolute -right-2 bottom-[-30px] h-24 w-36 rotate-[-8deg] opacity-90">
          <div className="absolute bottom-0 left-8 h-8 w-20 rounded border-2 border-brand-300 bg-white shadow-[0_8px_0_#8cb7ff]" />
          <div className="absolute bottom-7 left-5 h-8 w-20 rounded border-2 border-brand-300 bg-white shadow-[0_8px_0_#b8d7ff]" />
          <div className="absolute bottom-14 left-12 h-8 w-12 rotate-45 rounded border-2 border-brand-400 bg-brand-500" />
        </div>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-5">
        <fieldset>
          <legend className="px-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-brand-600">Additional requirements</legend>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <SolutionInput id="namespace-domain" label="Domain / hostname" optional value={notes.domain} onChange={(v) => updateNotes('domain', v)} placeholder="e.g. apps.yourcompany.com" />
            <SolutionInput id="namespace-availability" label="Availability requirements" optional value={notes.availabilityRequirements} onChange={(v) => updateNotes('availabilityRequirements', v)} placeholder="e.g. business hours only" />
            <div className="sm:col-span-2">
              <SolutionTextarea id="namespace-persistentVolumeNotes" label="Persistent volume notes" optional rows={2} value={notes.persistentVolumeNotes} onChange={(v) => updateNotes('persistentVolumeNotes', v)} placeholder="Databases or files that need persistent storage?" />
            </div>
            <div className="sm:col-span-2">
              <SolutionTextarea id="namespace-workloadNotes" label="Internal/public workload notes" optional rows={2} value={notes.workloadNotes} onChange={(v) => updateNotes('workloadNotes', v)} placeholder="Which services should be public or internal only?" />
            </div>
            <div className="sm:col-span-2">
              <SolutionTextarea id="namespace-backupRequirements" label="Backup requirements" optional rows={2} value={notes.backupRequirements} onChange={(v) => updateNotes('backupRequirements', v)} placeholder="Anything specific you need protected?" />
            </div>
          </div>
        </fieldset>

        <div className="mt-6">
          <p className="px-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-brand-600">Review your request</p>
          <div className="mt-3">
            <SolutionReviewSummary groups={reviewGroups} />
          </div>
        </div>

        <div className="mt-6">
          <ContactDetailsSection idPrefix="namespace" value={contact} errors={errors} onChange={updateContact} />
        </div>

        <div className="mt-4">
          <SolutionPrivacyConsent
            id="namespace-privacyConsent"
            checked={privacyConsent}
            onChange={(checked) => {
              setPrivacyConsent(checked);
              setErrors((current) => ({ ...current, privacyConsent: '' }));
            }}
            error={errors.privacyConsent}
          />
        </div>

        <SolutionHoneypot value={honeypot} onChange={setHoneypot} />

        <div className="mt-4">
          <SolutionStatusBanner
            status={status}
            errorMessage={serverMessage}
            successMessage="Thanks. Your request has been received."
            reference={reference}
          />
        </div>

        <div className="mt-4">{security.widget}</div>

        <div className="mt-5 flex justify-end">
          <SolutionSubmitButton status={status} disabled={!security.token} />
        </div>
      </div>
    </form>
  );
}
