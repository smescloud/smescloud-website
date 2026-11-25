'use client';

import { type FormEvent, type ReactNode, useRef, useState } from 'react';
import { Copy, Pencil, Plus, Trash2 } from 'lucide-react';
import {
  CountrySelect, SolutionCheckbox, SolutionHoneypot, SolutionInput, SolutionPrivacyConsent,
  SolutionSelect, SolutionStatusBanner, SolutionSubmitButton, SolutionTextarea, validateContactDetails
} from '../forms/solution-form';
import { createEnquirySubmissionId, getEnquiryMetadata, submitWebsiteEnquiry } from '../../lib/enquiry-client';
import { useTurnstile } from '../forms/turnstile-widget';
import {
  MAH_ENVIRONMENTS, MAH_RESOURCE_COMPONENT_TYPES, validateMahRequirements,
  type MahComponentType, type MahResourceComponent
} from '../../lib/managed-application-hosting';
import { calculateMahQuote, formatEurCents } from '../../lib/mah-quote';

type Method = 'helm' | 'images';
type ContactState = { fullName: string; businessName: string; email: string; country: string; phone: string; message: string; privacyConsent: boolean; honeypot: string };
type ComponentDraft = {
  name: string; componentType: MahComponentType | ''; customComponentType: string; containerImage: string;
  runtimeCategory: 'continuous' | 'one-time-job'; instanceCount: string; vcpuPerInstance: string;
  memoryGiBPerInstance: string; persistentStorageGiB: string;
};

const emptyDraft = (): ComponentDraft => ({
  name: '', componentType: '', customComponentType: '', containerImage: '', runtimeCategory: 'continuous',
  instanceCount: '1', vcpuPerInstance: '', memoryGiBPerInstance: '', persistentStorageGiB: '0'
});
const emptyContact = (): ContactState => ({ fullName: '', businessName: '', email: '', country: '', phone: '', message: '', privacyConsent: false, honeypot: '' });
const newId = () => typeof globalThis.crypto?.randomUUID === 'function' ? globalThis.crypto.randomUUID() : `component-${Date.now()}-${Math.random().toString(16).slice(2)}`;
const numberOrNull = (value: string) => value.trim() === '' ? null : Number(value);

function Panel({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_16px_50px_rgba(15,23,42,0.06)] sm:p-6"><h3 className="text-lg font-semibold text-slate-900">{title}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{description}</p><div className="mt-5">{children}</div></div>;
}

export function WorkloadAssessment() {
  const security = useTurnstile();
  const submissionIdRef = useRef<string | null>(null);
  const [method, setMethod] = useState<Method>('images');
  const [application, setApplication] = useState({ name: '', description: '', environment: 'Production' });
  const [artifactReference, setArtifactReference] = useState('');
  const [assessmentRequested, setAssessmentRequested] = useState(false);
  const [helm, setHelm] = useState({ chartReference: '', estimatedTotalVcpu: '', estimatedTotalMemoryGiB: '', estimatedTotalStorageGiB: '' });
  const [components, setComponents] = useState<MahResourceComponent[]>([]);
  const [draft, setDraft] = useState<ComponentDraft>(emptyDraft());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [requirementErrors, setRequirementErrors] = useState<Record<string, string>>({});
  const [draftErrors, setDraftErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState('');
  const [contact, setContact] = useState<ContactState>(emptyContact());
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [reference, setReference] = useState('');

  const quote = calculateMahQuote({
    deploymentMethod: method,
    components,
    resourceAssessmentRequested: assessmentRequested,
    helmEstimates: method === 'helm' ? {
      totalVcpu: numberOrNull(helm.estimatedTotalVcpu),
      totalMemoryGiB: numberOrNull(helm.estimatedTotalMemoryGiB),
      totalStorageGiB: numberOrNull(helm.estimatedTotalStorageGiB)
    } : null
  });

  const rawRequirements = () => ({
    schemaVersion: 3, deploymentMethod: method, application, artifactReference,
    resourceAssessmentRequested: assessmentRequested,
    helm: method === 'helm' ? {
      chartReference: helm.chartReference,
      estimatedTotalVcpu: numberOrNull(helm.estimatedTotalVcpu),
      estimatedTotalMemoryGiB: numberOrNull(helm.estimatedTotalMemoryGiB),
      estimatedTotalStorageGiB: numberOrNull(helm.estimatedTotalStorageGiB)
    } : null,
    components: method === 'images' ? components : []
  });

  const saveComponent = () => {
    const errors: Record<string, string> = {};
    if (!draft.name.trim()) errors.name = 'Component name is required.';
    if (!draft.componentType) errors.componentType = 'Component type is required.';
    if (draft.componentType === 'Other' && !draft.customComponentType.trim()) errors.customComponentType = 'Describe the component type.';
    const instanceCount = Number(draft.instanceCount);
    if (!Number.isSafeInteger(instanceCount) || instanceCount <= 0) errors.instanceCount = 'Enter a positive whole number.';
    const cpu = numberOrNull(draft.vcpuPerInstance);
    const memory = numberOrNull(draft.memoryGiBPerInstance);
    const storage = Number(draft.persistentStorageGiB);
    if (!assessmentRequested && (cpu === null || !Number.isFinite(cpu) || cpu <= 0)) errors.vcpuPerInstance = 'Enter vCPU per instance or select manual assessment.';
    if (!assessmentRequested && (memory === null || !Number.isFinite(memory) || memory <= 0)) errors.memoryGiBPerInstance = 'Enter memory per instance or select manual assessment.';
    if (cpu !== null && (!Number.isFinite(cpu) || cpu <= 0)) errors.vcpuPerInstance = 'Enter a positive number.';
    if (memory !== null && (!Number.isFinite(memory) || memory <= 0)) errors.memoryGiBPerInstance = 'Enter a positive number.';
    if (!Number.isFinite(storage) || storage < 0) errors.persistentStorageGiB = 'Enter zero or a positive number.';
    if (Object.keys(errors).length) { setDraftErrors(errors); setNotice('Correct the highlighted component fields.'); return; }
    const component: MahResourceComponent = {
      id: editingId ?? newId(), name: draft.name.trim(), componentType: (draft.componentType || 'Other') as MahComponentType,
      customComponentType: draft.componentType === 'Other' ? draft.customComponentType.trim() : null,
      containerImage: draft.containerImage.trim(), runtimeCategory: draft.runtimeCategory, instanceCount,
      vcpuPerInstance: cpu, memoryGiBPerInstance: memory, persistentStorageGiB: storage
    };
    setComponents((current) => editingId ? current.map((item) => item.id === editingId ? component : item) : [...current, component]);
    setDraft(emptyDraft()); setEditingId(null); setDraftErrors({}); setNotice(`${component.name} ${editingId ? 'updated' : 'added'}.`);
  };

  const edit = (component: MahResourceComponent) => {
    setEditingId(component.id);
    setDraft({
      name: component.name, componentType: component.componentType, customComponentType: component.customComponentType ?? '',
      containerImage: component.containerImage, runtimeCategory: component.runtimeCategory, instanceCount: String(component.instanceCount),
      vcpuPerInstance: component.vcpuPerInstance === null ? '' : String(component.vcpuPerInstance),
      memoryGiBPerInstance: component.memoryGiBPerInstance === null ? '' : String(component.memoryGiBPerInstance),
      persistentStorageGiB: String(component.persistentStorageGiB)
    });
    setDraftErrors({}); setNotice('Editing component. Its stable ID will be preserved.');
  };

  const duplicate = (component: MahResourceComponent) => {
    if (components.length >= 30) { setNotice('A maximum of 30 components is allowed.'); return; }
    setComponents((current) => [...current, { ...component, id: newId(), name: `${component.name} copy` }]);
    setNotice(`${component.name} duplicated with a new stable ID.`);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    const dirtyDraft = editingId !== null || JSON.stringify(draft) !== JSON.stringify(emptyDraft());
    if (method === 'images' && dirtyDraft) { setStatus('error'); setStatusMessage('Add, update, or cancel the component draft before submitting.'); return; }
    const validation = validateMahRequirements(rawRequirements());
    const nextContactErrors = validateContactDetails(contact, contact.privacyConsent);
    setRequirementErrors(validation.errors); setContactErrors(nextContactErrors);
    if (Object.keys(validation.errors).length || Object.keys(nextContactErrors).length) { setStatus('error'); setStatusMessage('Please correct the highlighted fields and try again.'); return; }
    if (!security.token) { setStatus('error'); setStatusMessage('Please complete the security verification.'); return; }
    setStatus('sending'); setStatusMessage(''); setReference('');
    try {
      submissionIdRef.current ??= createEnquirySubmissionId();
      const result = await submitWebsiteEnquiry({
        formType: 'managed-application-hosting', fullName: contact.fullName, businessName: contact.businessName,
        email: contact.email, country: contact.country, phone: contact.phone, solution: 'Managed Application Hosting',
        message: contact.message, privacyConsent: contact.privacyConsent, honeypot: contact.honeypot,
        turnstileToken: security.token, submissionId: submissionIdRef.current, requirements: validation.requirements,
        ...getEnquiryMetadata()
      });
      if (!result.ok) { setContactErrors(result.errors ?? {}); setRequirementErrors(result.errors ?? {}); setStatus('error'); setStatusMessage(result.message || 'We could not submit your request.'); return; }
      setStatus('success'); setReference(result.reference ?? ''); submissionIdRef.current = null;
    } catch { setStatus('error'); setStatusMessage('We could not submit your request. Please try again.'); }
    finally { security.reset(); }
  };

  const error = (path: string) => requirementErrors[`requirements.${path}`];
  const quoteRows = [
    ['Continuous vCPU', String(quote.totalContinuousVcpu)], ['Continuous RAM', `${quote.totalContinuousMemoryGiB} GiB`],
    ['Logical persistent SSD', `${quote.totalLogicalPersistentSsdGiB} GiB`], ['Temporary Job CPU', `${quote.temporaryJobVcpu} vCPU`],
    ['Temporary Job RAM', `${quote.temporaryJobMemoryGiB} GiB`], ['Monthly CPU', formatEurCents(quote.monthlyCpuChargeCents)],
    ['Monthly RAM', formatEurCents(quote.monthlyMemoryChargeCents)], ['Monthly logical SSD', formatEurCents(quote.monthlyLogicalSsdChargeCents)]
  ];

  return <section id="workload" className="py-16 sm:py-20"><div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-3xl text-center"><p className="text-sm font-semibold uppercase tracking-[0.26em] text-brand-600">RESOURCE ORDER</p><h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-4xl">Describe the application resources you need</h2><p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">You provide the application and resource inventory. SMEsCloud designs the Kubernetes deployment after compatibility and capacity review.</p></div>
    <form id="workload-submit" onSubmit={submit} noValidate className="mt-9 space-y-5">
      <Panel title="1. Application details" description="Tell us what the application is and how its artifacts will be supplied.">
        <div className="grid gap-4 sm:grid-cols-2"><SolutionInput id="mah-name" label="Application name" required value={application.name} onChange={(name) => setApplication((v) => ({ ...v, name }))} error={error('application.name')} /><SolutionSelect id="mah-environment" label="Environment" required value={application.environment} options={MAH_ENVIRONMENTS} onChange={(environment) => setApplication((v) => ({ ...v, environment }))} error={error('application.environment')} /><div className="sm:col-span-2"><SolutionTextarea id="mah-description" label="Brief application description" required value={application.description} onChange={(description) => setApplication((v) => ({ ...v, description }))} error={error('application.description')} maxLength={5000} /></div><div className="sm:col-span-2"><p className="mb-2 text-xs font-semibold text-slate-700">Deployment method *</p><div className="grid gap-3 sm:grid-cols-2">{([['images','Individual container images'],['helm','Helm chart']] as const).map(([value,label]) => <button key={value} type="button" onClick={() => { setMethod(value); setRequirementErrors({}); }} className={`rounded-xl border p-4 text-left text-sm font-semibold ${method === value ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-200 text-slate-700'}`}>{label}</button>)}</div></div><div className="sm:col-span-2"><SolutionInput id="mah-artifact" label="Artifact reference" optional value={artifactReference} onChange={setArtifactReference} error={error('artifactReference')} hint="Optional for initial review. Never include registry passwords or tokens." /></div></div>
      </Panel>

      <Panel title="2. Resource configuration" description={method === 'images' ? 'Add up to 30 application components. Storage is the aggregate logical amount and is not multiplied by replicas.' : 'Provide the chart reference and any resource estimates you already have.'}>
        <SolutionCheckbox id="mah-unsure" label="Unsure about resources — request a manual assessment" checked={assessmentRequested} onChange={setAssessmentRequested} hint="The quotation will remain pending review; no CPU or RAM values will be invented." />
        {method === 'helm' ? <div className="mt-5 grid gap-4 sm:grid-cols-2"><div className="sm:col-span-2"><SolutionInput id="mah-chart" label="Chart source / reference" required value={helm.chartReference} onChange={(chartReference) => setHelm((v) => ({ ...v, chartReference }))} error={error('helm.chartReference')} hint="HTTPS repository/chart or OCI reference; do not include credentials." /></div><SolutionInput id="mah-helm-cpu" label="Estimated total vCPU" optional type="number" inputMode="decimal" min={0} value={helm.estimatedTotalVcpu} onChange={(estimatedTotalVcpu) => setHelm((v) => ({ ...v, estimatedTotalVcpu }))} error={error('helm.estimatedTotalVcpu')} /><SolutionInput id="mah-helm-memory" label="Estimated total RAM (GiB)" optional type="number" inputMode="decimal" min={0} value={helm.estimatedTotalMemoryGiB} onChange={(estimatedTotalMemoryGiB) => setHelm((v) => ({ ...v, estimatedTotalMemoryGiB }))} error={error('helm.estimatedTotalMemoryGiB')} /><SolutionInput id="mah-helm-storage" label="Estimated logical SSD (GiB)" optional type="number" inputMode="decimal" min={0} value={helm.estimatedTotalStorageGiB} onChange={(estimatedTotalStorageGiB) => setHelm((v) => ({ ...v, estimatedTotalStorageGiB }))} error={error('helm.estimatedTotalStorageGiB')} /></div> : <>
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"><SolutionInput id="mah-component-name" label="Component name" required value={draft.name} onChange={(name) => setDraft((v) => ({ ...v, name }))} error={draftErrors.name} /><SolutionSelect id="mah-component-type" label="Component type" required value={draft.componentType} options={MAH_RESOURCE_COMPONENT_TYPES} placeholder="Select a type" onChange={(componentType) => setDraft((v) => ({ ...v, componentType: componentType as MahComponentType }))} error={draftErrors.componentType} />{draft.componentType === 'Other' && <SolutionInput id="mah-custom-type" label="Custom component type" required value={draft.customComponentType} onChange={(customComponentType) => setDraft((v) => ({ ...v, customComponentType }))} error={draftErrors.customComponentType} />}<SolutionInput id="mah-image" label="Container image reference" optional value={draft.containerImage} onChange={(containerImage) => setDraft((v) => ({ ...v, containerImage }))} error={draftErrors.containerImage} hint="No passwords or tokens." /><SolutionSelect id="mah-runtime" label="Runtime category" required value={draft.runtimeCategory} options={['continuous','one-time-job']} onChange={(runtimeCategory) => setDraft((v) => ({ ...v, runtimeCategory: runtimeCategory as ComponentDraft['runtimeCategory'] }))} /><SolutionInput id="mah-instances" label="Application instance count" required type="number" inputMode="numeric" min={1} value={draft.instanceCount} onChange={(instanceCount) => setDraft((v) => ({ ...v, instanceCount }))} error={draftErrors.instanceCount} /><SolutionInput id="mah-vcpu" label="vCPU per instance" required={!assessmentRequested} optional={assessmentRequested} type="number" inputMode="decimal" min={0} value={draft.vcpuPerInstance} onChange={(vcpuPerInstance) => setDraft((v) => ({ ...v, vcpuPerInstance }))} error={draftErrors.vcpuPerInstance} /><SolutionInput id="mah-memory" label="Memory GiB per instance" required={!assessmentRequested} optional={assessmentRequested} type="number" inputMode="decimal" min={0} value={draft.memoryGiBPerInstance} onChange={(memoryGiBPerInstance) => setDraft((v) => ({ ...v, memoryGiBPerInstance }))} error={draftErrors.memoryGiBPerInstance} /><SolutionInput id="mah-storage" label="Aggregate logical persistent SSD GiB" required type="number" inputMode="decimal" min={0} value={draft.persistentStorageGiB} onChange={(persistentStorageGiB) => setDraft((v) => ({ ...v, persistentStorageGiB }))} error={draftErrors.persistentStorageGiB} /></div><div className="mt-4 flex flex-wrap gap-2"><button type="button" onClick={saveComponent} disabled={!editingId && components.length >= 30} className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"><Plus className="h-4 w-4" />{editingId ? 'Update component' : 'Add component'}</button>{editingId && <button type="button" onClick={() => { setEditingId(null); setDraft(emptyDraft()); setDraftErrors({}); }} className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700">Cancel edit</button>}</div>{notice && <p role="status" className="mt-3 text-xs text-slate-600">{notice}</p>}</div>
          {error('components') && <p role="alert" className="mt-3 text-xs font-medium text-rose-600">{error('components')}</p>}
          <div className="mt-4 space-y-3">{components.map((component) => <div key={component.id} className="rounded-xl border border-slate-200 p-4"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-semibold text-slate-900">{component.name}</p><p className="mt-1 text-xs text-slate-500">{component.componentType} · {component.runtimeCategory === 'continuous' ? 'Continuous' : 'One-time Job'} · {component.instanceCount} instance{component.instanceCount === 1 ? '' : 's'}</p><p className="mt-1 text-xs text-slate-500">{component.vcpuPerInstance ?? 'Pending'} vCPU · {component.memoryGiBPerInstance ?? 'Pending'} GiB RAM per instance · {component.persistentStorageGiB} GiB logical SSD</p><p className="mt-1 font-mono text-[10px] text-slate-400">ID: {component.id}</p></div><div className="flex gap-1"><button type="button" aria-label={`Edit ${component.name}`} onClick={() => edit(component)} className="rounded-lg border p-2 text-slate-600"><Pencil className="h-4 w-4" /></button><button type="button" aria-label={`Duplicate ${component.name}`} onClick={() => duplicate(component)} className="rounded-lg border p-2 text-slate-600"><Copy className="h-4 w-4" /></button><button type="button" aria-label={`Remove ${component.name}`} onClick={() => setComponents((current) => current.filter((item) => item.id !== component.id))} className="rounded-lg border p-2 text-rose-600"><Trash2 className="h-4 w-4" /></button></div></div></div>)}</div>
        </>}
      </Panel>

      <Panel title="3. Resource totals and quotation" description="Illustrative monthly resource estimate in EUR excluding VAT. One-time Jobs are excluded from recurring CPU and RAM charges.">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{quoteRows.map(([label,value]) => <div key={label} className="rounded-xl bg-slate-50 p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">{label}</p><p className="mt-1 text-sm font-semibold text-slate-900">{value}</p></div>)}</div><div className={`mt-4 rounded-xl border p-4 ${quote.status === 'estimated' ? 'border-brand-200 bg-brand-50' : 'border-amber-200 bg-amber-50'}`}><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-wide text-slate-600">Estimated monthly subtotal</p><p className="mt-1 text-2xl font-semibold text-slate-900">{quote.estimatedMonthlySubtotalCents === null ? 'Pending review' : formatEurCents(quote.estimatedMonthlySubtotalCents)}</p></div><p className="text-xs text-slate-600">Minimum {formatEurCents(quote.minimumMonthlyChargeCents)} / month</p></div>{quote.manualReviewReasons.length > 0 && <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-amber-800">{quote.manualReviewReasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>}<p className="mt-3 text-[11px] leading-5 text-slate-600">The logical SSD tariff includes two Longhorn storage replicas; the displayed storage quantity is not doubled. This is a quotation request, not a payment or invoice. Compatibility and capacity approval are required before payment becomes available.</p></div>
      </Panel>

      <Panel title="Contact and submit" description="We use these details to review the order and return a formal quotation."><SolutionStatusBanner status={status} errorMessage={statusMessage} successMessage="Thanks. Your resource-order quotation request has been received for review." reference={reference} /><div className="mt-4 grid gap-4 sm:grid-cols-2"><SolutionInput id="mah-full-name" label="Full name" required value={contact.fullName} onChange={(fullName) => setContact((v) => ({ ...v, fullName }))} error={contactErrors.fullName} /><SolutionInput id="mah-business-name" label="Business name" required value={contact.businessName} onChange={(businessName) => setContact((v) => ({ ...v, businessName }))} error={contactErrors.businessName} /><SolutionInput id="mah-email" label="Work email" required type="email" value={contact.email} onChange={(email) => setContact((v) => ({ ...v, email }))} error={contactErrors.email} /><CountrySelect id="mah-country" required value={contact.country} onChange={(country) => setContact((v) => ({ ...v, country }))} error={contactErrors.country} /><SolutionInput id="mah-phone" label="Phone" optional type="tel" value={contact.phone} onChange={(phone) => setContact((v) => ({ ...v, phone }))} /><div className="sm:col-span-2"><SolutionTextarea id="mah-notes" label="Additional notes" optional value={contact.message} onChange={(message) => setContact((v) => ({ ...v, message }))} error={contactErrors.message} hint="Do not include credentials or other secrets." /></div></div><div className="mt-4 space-y-4"><SolutionPrivacyConsent id="mah-privacy" checked={contact.privacyConsent} onChange={(privacyConsent) => setContact((v) => ({ ...v, privacyConsent }))} error={contactErrors.privacyConsent} /><SolutionHoneypot value={contact.honeypot} onChange={(honeypot) => setContact((v) => ({ ...v, honeypot }))} />{security.widget}<div className="flex justify-end"><SolutionSubmitButton status={status} label="Request quotation" disabled={!security.token} /></div></div></Panel>
    </form>
  </div></section>;
}
