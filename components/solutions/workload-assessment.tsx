'use client';

import { type FormEvent, useRef, useState } from 'react';
import {
  CountrySelect,
  SolutionHoneypot,
  SolutionPrivacyConsent,
  SolutionStatusBanner,
  SolutionSubmitButton,
  validateContactDetails
} from '../forms/solution-form';
import { createEnquirySubmissionId, getEnquiryMetadata, submitWebsiteEnquiry } from '../../lib/enquiry-client';
import { useTurnstile } from '../forms/turnstile-widget';

type ComponentType = 'Web Service' | 'Database' | 'Worker' | 'Cache / Queue' | 'Storage' | 'Other';
type StorageUnit = 'MB' | 'GB' | 'TB';
type FormState = { name: string; componentType: ComponentType | ''; customComponentType: string; containerImage: string; port: string; replicas: string; cpu: string; memory: string; storageValue: string; storageUnit: StorageUnit; publiclyAccessible: boolean };
type SavedComponent = { id: string; name: string; componentType: ComponentType; customComponentType: string | null; containerImage: string; port: number; replicas: number; cpu: number; memory: number; storage: { value: number; unit: StorageUnit } | null; publiclyAccessible: boolean };
type Draft = { id: string; form: FormState; errors: Record<string, string>; editingId: string | null };
type EnquiryFormState = { fullName: string; businessName: string; email: string; country: string; phone: string; message: string; privacyConsent: boolean; honeypot: string };

const types: ComponentType[] = ['Web Service', 'Database', 'Worker', 'Cache / Queue', 'Storage', 'Other'];
const emptyEnquiry = (): EnquiryFormState => ({ fullName: '', businessName: '', email: '', country: '', phone: '', message: '', privacyConsent: false, honeypot: '' });
const emptyForm = (): FormState => ({ name: '', componentType: '', customComponentType: '', containerImage: '', port: '', replicas: '1', cpu: '', memory: '', storageValue: '', storageUnit: 'GB', publiclyAccessible: false });
const draft = (form = emptyForm(), editingId: string | null = null): Draft => ({ id: `${Date.now()}-${Math.random()}`, form, errors: {}, editingId });
const numeric = (value: string, decimals = false) => decimals ? value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1') : value.replace(/\D/g, '');

function Icon({ kind }: { kind: string }) { return <span aria-hidden="true" className="flex h-full w-9 shrink-0 items-center justify-center border-r border-slate-200 text-brand-600">{kind === 'cpu' ? '⚙' : kind === 'memory' ? '▣' : kind === 'storage' ? '▤' : kind === 'port' ? '♧' : kind === 'replicas' ? '▱' : kind === 'image' ? '▣' : '◇'}</span>; }
function ErrorMessage({ id, message }: { id: string; message?: string }) { return message ? <span id={id} role="alert" className="mt-1 block text-[10px] font-medium text-rose-600">{message}</span> : null; }

function TextField({ id, label, kind, value, placeholder, hint, error, inputMode, type, onChange }: { id: string; label: string; kind: string; value: string; placeholder: string; hint: string; error?: string; inputMode?: 'text' | 'numeric' | 'decimal'; type?: string; onChange: (value: string) => void }) {
  const errorId = `${id}-error`;
  return <label htmlFor={id} className="block"><span className="mb-1.5 block text-xs font-semibold text-slate-700">{label}</span><span className={`flex h-9 items-center overflow-hidden rounded-lg border bg-slate-50 focus-within:ring-2 ${error ? 'border-rose-400 focus-within:ring-rose-100' : 'border-slate-200 focus-within:border-brand-500 focus-within:ring-brand-100'}`}><Icon kind={kind} /><input id={id} name={id} type={type ?? 'text'} value={value} placeholder={placeholder} inputMode={inputMode} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} className="min-w-0 flex-1 bg-transparent px-3 text-xs text-slate-700 outline-none placeholder:text-slate-400" /></span>{error ? <ErrorMessage id={errorId} message={error} /> : <span className="mt-1 block text-[10px] text-slate-500">{hint}</span>}</label>;
}

function SelectField({ id, label, kind, value, options, placeholder, hint, error, onChange }: { id: string; label: string; kind: string; value: string; options: string[]; placeholder?: string; hint: string; error?: string; onChange: (value: string) => void }) {
  const errorId = `${id}-error`;
  return <label htmlFor={id} className="block"><span className="mb-1.5 block text-xs font-semibold text-slate-700">{label}</span><span className={`flex h-9 items-center overflow-hidden rounded-lg border bg-slate-50 focus-within:ring-2 ${error ? 'border-rose-400 focus-within:ring-rose-100' : 'border-slate-200 focus-within:border-brand-500 focus-within:ring-brand-100'}`}><Icon kind={kind} /><select id={id} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} className={`min-w-0 flex-1 appearance-none bg-transparent px-3 text-xs outline-none ${value ? 'text-slate-700' : 'text-slate-400'}`}>{placeholder && <option value="">{placeholder}</option>}{options.map((option) => <option key={option}>{option}</option>)}</select><span aria-hidden="true" className="px-2 text-slate-400">⌄</span></span>{error ? <ErrorMessage id={errorId} message={error} /> : <span className="mt-1 block text-[10px] text-slate-500">{hint}</span>}</label>;
}

function validate(form: FormState) {
  const errors: Record<string, string> = {};
  if (!form.name.trim()) errors.name = 'Component name is required.';
  if (!form.componentType) errors.componentType = 'Select a component type.';
  if (form.componentType === 'Other' && !form.customComponentType.trim()) errors.customComponentType = 'Enter the component type.';
  if (!form.containerImage.trim()) errors.containerImage = 'Container image is required.';
  if (!/^\d+$/.test(form.port) || Number(form.port) < 1 || Number(form.port) > 65535) errors.port = 'Port must be between 1 and 65535.';
  if (!/^\d+$/.test(form.replicas) || Number(form.replicas) < 1) errors.replicas = 'Replicas must be a whole number of at least 1.';
  if (!/^\d*\.?\d+$/.test(form.cpu) || Number(form.cpu) <= 0) errors.cpu = 'CPU must be greater than 0.';
  if (!/^\d*\.?\d+$/.test(form.memory) || Number(form.memory) <= 0) errors.memory = 'Memory must be greater than 0.';
  if (form.storageValue && (!/^\d*\.?\d+$/.test(form.storageValue) || Number(form.storageValue) <= 0)) errors.storageValue = 'Storage must be greater than 0.';
  return errors;
}

function toSaved(form: FormState, id: string): SavedComponent { return { id, name: form.name.trim(), componentType: form.componentType as ComponentType, customComponentType: form.componentType === 'Other' ? form.customComponentType.trim() : null, containerImage: form.containerImage.trim(), port: Number(form.port), replicas: Number(form.replicas), cpu: Number(form.cpu), memory: Number(form.memory), storage: form.storageValue ? { value: Number(form.storageValue), unit: form.storageUnit } : null, publiclyAccessible: form.publiclyAccessible }; }
function toForm(item: SavedComponent): FormState { return { name: item.name, componentType: item.componentType, customComponentType: item.customComponentType ?? '', containerImage: item.containerImage, port: String(item.port), replicas: String(item.replicas), cpu: String(item.cpu), memory: String(item.memory), storageValue: item.storage ? String(item.storage.value) : '', storageUnit: item.storage?.unit ?? 'GB', publiclyAccessible: item.publiclyAccessible }; }

export function WorkloadAssessment() {
  const security = useTurnstile();
  const submissionIdRef = useRef<string | null>(null);
  const [drafts, setDrafts] = useState<Draft[]>([draft()]);
  const [saved, setSaved] = useState<SavedComponent[]>([]);
  const [notice, setNotice] = useState('');
  const [enquiry, setEnquiry] = useState<EnquiryFormState>(emptyEnquiry());
  const [enquiryErrors, setEnquiryErrors] = useState<Record<string, string>>({});
  const [enquiryStatus, setEnquiryStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [enquiryMessage, setEnquiryMessage] = useState('');
  const [enquiryReference, setEnquiryReference] = useState('');
  const update = (id: string, field: keyof FormState, value: string | boolean) => { setDrafts((current) => current.map((item) => item.id === id ? { ...item, form: { ...item.form, [field]: value }, errors: { ...item.errors, [field]: '' } } : item)); setNotice(''); };
  const setType = (id: string, value: string) => update(id, 'componentType', value);
  const save = (item: Draft) => { const errors = validate(item.form); if (Object.keys(errors).length) { setDrafts((current) => current.map((draftItem) => draftItem.id === item.id ? { ...draftItem, errors } : draftItem)); setNotice('Please correct the highlighted fields before adding this component.'); return; } const component = toSaved(item.form, item.editingId ?? draft().id); setSaved((current) => item.editingId ? current.map((savedItem) => savedItem.id === component.id ? component : savedItem) : [...current, component]); setDrafts((current) => current.map((draftItem) => draftItem.id === item.id ? { ...draftItem, form: emptyForm(), errors: {}, editingId: null } : draftItem)); setNotice(`${component.name} ${item.editingId ? 'updated' : 'added'} to your application stack.`); };
  const clear = (id: string) => setDrafts((current) => current.map((item) => item.id === id ? { ...item, form: emptyForm(), errors: {}, editingId: null } : item));

  const updateEnquiry = (field: keyof EnquiryFormState, value: string | boolean) => {
    setEnquiry((current) => ({ ...current, [field]: value }));
    setEnquiryErrors((current) => ({ ...current, [field]: '' }));
  };

  // A draft counts as unsaved work when it holds any value or edits a saved component.
  const isDraftDirty = (item: Draft): boolean => {
    if (item.editingId) return true;
    const baseline = emptyForm();
    return (Object.keys(baseline) as (keyof FormState)[]).some((key) => item.form[key] !== baseline[key]);
  };

  const validateEnquiry = () =>
    validateContactDetails(
      { fullName: enquiry.fullName, businessName: enquiry.businessName, email: enquiry.email, country: enquiry.country, phone: enquiry.phone, message: enquiry.message },
      enquiry.privacyConsent
    );

  const handleEnquirySubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (enquiryStatus === 'sending') return;

    if (saved.length === 0) {
      setEnquiryStatus('error');
      setEnquiryMessage('Please add at least one component before submitting your workload.');
      return;
    }
    if (drafts.some(isDraftDirty)) {
      setEnquiryStatus('error');
      setEnquiryMessage('Add or update the current component before submitting.');
      return;
    }

    const nextErrors = validateEnquiry();
    setEnquiryErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setEnquiryStatus('error');
      setEnquiryMessage('Please correct the highlighted fields and try again.');
      return;
    }

    if (!security.token) {
      setEnquiryStatus('error');
      setEnquiryMessage('Please complete the security verification and try again.');
      return;
    }

    setEnquiryStatus('sending');
    setEnquiryMessage('');
    setEnquiryReference('');

    try {
      submissionIdRef.current ??= createEnquirySubmissionId();
      const result = await submitWebsiteEnquiry({
        formType: 'managed-application-hosting',
        fullName: enquiry.fullName,
        businessName: enquiry.businessName,
        email: enquiry.email,
        country: enquiry.country,
        phone: enquiry.phone,
        solution: 'Managed Application Hosting',
        message: enquiry.message,
        privacyConsent: enquiry.privacyConsent,
        honeypot: enquiry.honeypot,
        turnstileToken: security.token,
        submissionId: submissionIdRef.current,
        requirements: { components: saved },
        ...getEnquiryMetadata()
      });

      if (!result.ok) {
        setEnquiryErrors(result.errors ?? {});
        setEnquiryStatus('error');
        setEnquiryMessage(result.message || 'We could not submit your request. Please try again.');
        return;
      }

      setEnquiryStatus('success');
      setEnquiryReference(result.reference ?? '');
      setEnquiryMessage('');
      submissionIdRef.current = null;
    } catch {
      setEnquiryStatus('error');
      setEnquiryMessage('We could not submit your request. Please try again.');
    } finally {
      security.reset();
    }
  };

  const renderEditor = (item: Draft, index: number) => {
    const { form, errors } = item;
    const id = (field: string) => `${item.id}-${field}`;
    const set = (field: keyof FormState, value: string | boolean) => update(item.id, field, value);
    return <form key={item.id} onSubmit={(event) => { event.preventDefault(); save(item); }} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-6">
      <div className="flex items-center justify-between gap-3"><div><h3 className="text-lg font-semibold text-slate-900">{item.editingId ? 'Edit Component' : index === 0 ? 'Add a Component' : `Component ${index + 1}`}</h3><p className="mt-1 text-xs text-slate-500">Enter the details for one application or service. You can add multiple components.</p></div>{index === 0 && <button type="button" onClick={() => setDrafts((current) => [...current, draft()])} className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-brand-300">+ Add Another Component</button>}</div>
      <div className="mt-5 grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <TextField id={id('name')} label="Component Name" kind="name" value={form.name} placeholder="e.g. API, Frontend, Background Worker" hint="A short, recognizable name for this component" error={errors.name} onChange={(value) => set('name', value)} />
        <SelectField id={id('componentType')} label="Component Type" kind="type" value={form.componentType} options={types} placeholder="Select component type" hint="Type of workload" error={errors.componentType} onChange={(value) => setType(item.id, value)} />
        {form.componentType === 'Other' && <TextField id={id('customType')} label="Other Component Type" kind="type" value={form.customComponentType} placeholder="e.g. Message Broker, Scheduler, Search Engine" hint="Describe the component type" error={errors.customComponentType} onChange={(value) => set('customComponentType', value)} />}
        <TextField id={id('image')} label="Container Image" kind="image" value={form.containerImage} placeholder="e.g. ghcr.io/yourorg/api:latest" hint="Image name and tag from your container registry" error={errors.containerImage} onChange={(value) => set('containerImage', value)} />
        <TextField id={id('port')} label="Port" kind="port" value={form.port} placeholder="8080" hint="Container port the service listens on" error={errors.port} inputMode="numeric" onChange={(value) => set('port', numeric(value))} />
        <TextField id={id('replicas')} label="Replicas" kind="replicas" value={form.replicas} placeholder="1" hint="Number of instances to run" error={errors.replicas} inputMode="numeric" onChange={(value) => set('replicas', numeric(value))} />
        <TextField id={id('cpu')} label="CPU" kind="cpu" value={form.cpu} placeholder="e.g. 0.5" hint="vCPU per instance" error={errors.cpu} inputMode="decimal" onChange={(value) => set('cpu', numeric(value, true))} />
        <TextField id={id('memory')} label="Memory (GB)" kind="memory" value={form.memory} placeholder="e.g. 2" hint="Memory per instance in GB" error={errors.memory} inputMode="decimal" onChange={(value) => set('memory', numeric(value, true))} />
        <label className="block" htmlFor={id('storage')}><span className="mb-1.5 block text-xs font-semibold text-slate-700">Storage (Optional)</span><span className="flex h-9 items-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100"><Icon kind="storage" /><input id={id('storage')} value={form.storageValue} placeholder="50" inputMode="decimal" onChange={(event) => set('storageValue', numeric(event.target.value, true))} className="min-w-0 flex-1 bg-transparent px-3 text-xs text-slate-700 outline-none placeholder:text-slate-400" /><select aria-label="Storage unit" value={form.storageUnit} onChange={(event) => set('storageUnit', event.target.value as StorageUnit)} className="h-full border-l border-slate-200 bg-transparent px-2 text-xs text-slate-700 outline-none"><option>MB</option><option>GB</option><option>TB</option></select></span>{errors.storageValue ? <ErrorMessage id={`${id('storage')}-error`} message={errors.storageValue} /> : <span className="mt-1 block text-[10px] text-slate-500">Persistent storage required?</span>}</label>
        <div className="flex items-center justify-between gap-4 sm:col-span-2"><div className="flex items-center gap-2 text-xs text-slate-700"><span className="text-xl text-slate-500">◎</span><span><strong>Publicly accessible</strong><span className="block text-[10px] text-slate-500">Should this component be accessible from the internet?</span></span></div><button type="button" role="switch" aria-label="Publicly accessible" aria-checked={form.publiclyAccessible} onClick={() => set('publiclyAccessible', !form.publiclyAccessible)} className={`relative h-5 w-9 rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${form.publiclyAccessible ? 'bg-brand-500' : 'bg-slate-300'}`}><span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm ${form.publiclyAccessible ? 'right-0.5' : 'left-0.5'}`} /></button></div>
      </div>
      <div className="mt-5 flex justify-end gap-3"><button type="button" onClick={() => clear(item.id)} className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:border-slate-300">Clear</button><button type="submit" className="rounded-lg bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700">{item.editingId ? 'Update Component' : 'Add Component'}</button></div>
    </form>;
  };

  return <section id="workload" className="py-16 sm:py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="mx-auto max-w-3xl text-center"><p className="text-sm font-semibold uppercase tracking-[0.26em] text-brand-600">WORKLOAD ASSESSMENT</p><h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-4xl">Describe your workload</h2><p className="mt-2 text-sm text-slate-600 sm:text-base">Give us a few details and we&apos;ll translate it into a production-ready architecture.</p></div><div className="mt-8 grid gap-4 lg:grid-cols-[15rem_minmax(0,1fr)_12rem] lg:items-start"><aside className="relative hidden pt-2 lg:block"><div className="absolute left-4 top-7 h-[19rem] w-px bg-slate-200" /><div className="space-y-5">{[['1', 'Tell us about your component', 'Provide the basic details of each application or service.'], ['2', 'Add more components', 'Include databases, workers, queues and other services.'], ['3', 'Show the dependencies', 'Let us know how the components connect.'], ['4', 'Get your architecture', "We'll design a secure, scalable solution for production."]].map(([number, title, description], index) => <div key={number} className={`relative flex gap-4 rounded-xl p-2 ${index === 0 ? 'bg-brand-50' : ''}`}><span className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${index === 0 ? 'bg-brand-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-600'}`}>{number}</span><div><p className="text-xs font-semibold text-slate-800">{title}</p><p className="mt-1 text-[11px] leading-4 text-slate-500">{description}</p></div></div>)}</div><div className="mt-6 rounded-xl bg-brand-50 p-3 text-xs text-brand-800"><p className="font-semibold">Not sure?</p><p className="mt-1 leading-4">No problem! Start with one component. You can add more details later.</p></div></aside><div className="space-y-4">{drafts.map(renderEditor)}{notice && <p role="status" className="text-xs font-medium text-brand-700">{notice}</p>}{saved.length > 0 && <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-4"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">Added Components</p><div className="mt-3 space-y-2">{saved.map((item) => <div key={item.id} className="flex flex-col gap-3 rounded-xl border border-brand-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><p className="text-sm font-semibold text-slate-900">{item.name} <span className="font-normal text-slate-500">({item.customComponentType || item.componentType})</span></p><p className="mt-1 truncate text-xs text-slate-600">{item.containerImage}</p><p className="mt-1 text-[11px] text-slate-500">Port {item.port} · {item.replicas} replica{item.replicas === 1 ? '' : 's'} · {item.cpu} vCPU · {item.memory} GB RAM{item.storage ? ` · ${item.storage.value} ${item.storage.unit} storage` : ''} · {item.publiclyAccessible ? 'Public' : 'Private'}</p></div><div className="flex shrink-0 gap-2"><button type="button" onClick={() => setDrafts((current) => [...current, draft(toForm(item), item.id)])} className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-brand-300">Edit</button><button type="button" onClick={() => setSaved((current) => current.filter((savedItem) => savedItem.id !== item.id))} className="rounded-md border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50">Remove</button></div></div>)}</div></div>}</div><aside className="hidden space-y-2 lg:block"><p className="mb-3 text-xs font-semibold text-slate-800">Common Component Types</p>{[['Web Service', 'Handles HTTP requests (e.g. APIs, web apps)', 'bg-brand-50 text-brand-700'], ['Database', 'Stores application data (e.g. PostgreSQL, MySQL)', 'bg-emerald-50 text-emerald-700'], ['Worker', 'Processes background jobs (e.g. Celery, queue workers)', 'bg-violet-50 text-violet-700'], ['Cache / Queue', 'Supports message queues or caching (e.g. Redis, RabbitMQ)', 'bg-orange-50 text-orange-700'], ['Storage', 'Persistent file storage (e.g. shared volumes)', 'bg-rose-50 text-rose-700'], ['Other', 'Any other service or component', 'bg-purple-50 text-purple-700']].map(([title, description, tone]) => <div key={title} className={`rounded-xl p-3 ${tone}`}><p className="text-xs font-semibold">{title}</p><p className="mt-1 text-[10px] leading-4 opacity-80">{description}</p></div>)}</aside></div><div id="workload-submit" className="mt-8 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-6"><p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-600">SUBMIT FOR REVIEW</p><h3 className="mt-2 text-xl font-semibold tracking-[-0.04em] text-slate-900">Submit workload for review</h3><p className="mt-1 text-xs leading-5 text-slate-500">Provide your contact details and we&apos;ll review the workload, dependencies and required production resources.</p><form onSubmit={handleEnquirySubmit} noValidate className="mt-5 space-y-4"><SolutionStatusBanner status={enquiryStatus} errorMessage={enquiryMessage} successMessage="Thanks. Your request has been received." reference={enquiryReference} /><div className="grid gap-x-4 gap-y-4 sm:grid-cols-2"><TextField id="workload-submit-fullName" label="Full Name" kind="name" value={enquiry.fullName} placeholder="John Doe" hint="Who should we contact about this workload?" error={enquiryErrors.fullName} onChange={(value) => updateEnquiry('fullName', value)} /><TextField id="workload-submit-businessName" label="Business Name" kind="name" value={enquiry.businessName} placeholder="Your company name" hint="The business this workload belongs to" error={enquiryErrors.businessName} onChange={(value) => updateEnquiry('businessName', value)} /><TextField id="workload-submit-email" label="Work Email" kind="mail" type="email" value={enquiry.email} placeholder="you@company.com" hint="We respond to this address" error={enquiryErrors.email} onChange={(value) => updateEnquiry('email', value)} /><CountrySelect id="workload-submit-country" required value={enquiry.country} onChange={(value) => updateEnquiry('country', value)} error={enquiryErrors.country} /><TextField id="workload-submit-phone" label="Phone (Optional)" kind="phone" type="tel" value={enquiry.phone} placeholder="+44 20 1234 5678" hint="Only if you prefer a call back" onChange={(value) => updateEnquiry('phone', value)} /></div><label htmlFor="workload-submit-message" className="block"><span className="mb-1.5 block text-xs font-semibold text-slate-700">Additional Notes (Optional)</span><span className="flex overflow-hidden rounded-lg border border-slate-200 bg-slate-50 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100"><textarea id="workload-submit-message" name="workload-submit-message" rows={3} maxLength={1000} value={enquiry.message} placeholder="Anything else we should know about this workload?" onChange={(event) => updateEnquiry('message', event.target.value)} className="min-w-0 flex-1 resize-y bg-transparent px-3 py-2 text-xs leading-5 text-slate-700 outline-none placeholder:text-slate-400" /></span></label><SolutionPrivacyConsent id="workload-submit-privacyConsent" checked={enquiry.privacyConsent} onChange={(checked) => updateEnquiry('privacyConsent', checked)} error={enquiryErrors.privacyConsent} /><SolutionHoneypot value={enquiry.honeypot} onChange={(value) => updateEnquiry('honeypot', value)} /><div className="mt-4">{security.widget}</div><div className="flex justify-end"><SolutionSubmitButton status={enquiryStatus} disabled={!security.token} /></div></form></div><div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:p-6"><p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-600">EXAMPLE</p><div className="mt-2 grid items-center gap-4 lg:grid-cols-[15rem_1fr]"><div><h3 className="text-xl font-semibold tracking-[-0.04em] text-slate-900">A typical application stack</h3><p className="mt-1 text-xs leading-4 text-slate-500">Here&apos;s an example of how components and dependencies work together.</p></div><div className="grid gap-2 sm:grid-cols-4 sm:items-center">{[['Frontend', 'Web Service', '2 replicas', 'bg-brand-50'], ['API', 'Web Service', '2 replicas', 'bg-emerald-50'], ['PostgreSQL', 'Database', '1 replica', 'bg-violet-50'], ['Worker', 'Background Job', '2 replicas', 'bg-orange-50']].map(([title, type, detail, tone], index) => <div key={title} className="flex items-center gap-2">{index > 0 && <span className="hidden text-xl text-slate-400 sm:block">→</span>}<div className={`min-w-0 flex-1 rounded-xl p-3 ${tone}`}><p className="text-xs font-semibold text-slate-800">{title}</p><p className="mt-1 text-[10px] text-slate-600">{type}</p><p className="text-[10px] text-slate-500">({detail})</p></div></div>)}</div></div></div></div></section>;
}
