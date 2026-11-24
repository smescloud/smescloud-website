'use client';

import { type FormEvent, type InputHTMLAttributes, type ReactNode, useRef, useState } from 'react';
import { Boxes, PackageOpen, ShieldAlert } from 'lucide-react';
import {
  CountrySelect, SolutionHoneypot, SolutionPrivacyConsent, SolutionStatusBanner,
  SolutionSubmitButton, validateContactDetails
} from '../forms/solution-form';
import { createEnquirySubmissionId, getEnquiryMetadata, submitWebsiteEnquiry } from '../../lib/enquiry-client';
import { useTurnstile } from '../forms/turnstile-widget';
import {
  MAH_BACKUP_REQUIREMENTS, MAH_COMPONENT_TYPES, MAH_ENVIRONMENTS, MAH_STORAGE_ACCESS_MODES,
  isPrivateByDefaultComponent, validateMahRequirements, type MahApplication, type MahComponent,
  type MahComponentType, type MahDependency, type MahHelmRequirements, type MahRequirementsV2
} from '../../lib/managed-application-hosting';

type Method = 'helm' | 'images';
type ContactState = { fullName: string; businessName: string; email: string; country: string; phone: string; message: string; privacyConsent: boolean; honeypot: string };
type ComponentDraft = {
  name: string; componentType: MahComponentType | ''; customComponentType: string; containerImage: string;
  command: string; arguments: string; replicas: string; cpuRequest: string; cpuLimit: string;
  memoryRequestGiB: string; memoryLimitGiB: string; port: string; protocol: 'TCP' | 'UDP';
  storageSizeGiB: string; mountPath: string; accessMode: '' | typeof MAH_STORAGE_ACCESS_MODES[number];
  readinessEndpoint: string; livenessEndpoint: string; environmentVariables: string; secretReferences: string;
  publiclyAccessible: boolean; publicHostname: string; publicPath: string; schedule: string; initializationNotes: string;
};

const emptyApplication = (): MahApplication => ({ name: '', description: '', category: '', environment: 'Production', expectedUsers: '', preferredDomain: '', externalDependencies: '' });
const emptyHelm = (): MahHelmRequirements => ({ sourceType: 'https', repositoryUrl: '', ociReference: '', chartName: '', chartVersion: '', applicationVersion: '', documentationUrl: '', valuesFileReferenceUrl: '', configurationNotes: '', secretReferences: [], persistentStorage: '', ingressTlsExpectations: '', externalDataDependencies: '' });
const emptyComponent = (): ComponentDraft => ({ name: '', componentType: '', customComponentType: '', containerImage: '', command: '', arguments: '', replicas: '1', cpuRequest: '', cpuLimit: '', memoryRequestGiB: '', memoryLimitGiB: '', port: '', protocol: 'TCP', storageSizeGiB: '', mountPath: '', accessMode: '', readinessEndpoint: '', livenessEndpoint: '', environmentVariables: '', secretReferences: '', publiclyAccessible: false, publicHostname: '', publicPath: '', schedule: '', initializationNotes: '' });
const emptyContact = (): ContactState => ({ fullName: '', businessName: '', email: '', country: '', phone: '', message: '', privacyConsent: false, honeypot: '' });

function newId() { return typeof globalThis.crypto?.randomUUID === 'function' ? globalThis.crypto.randomUUID() : `component-${Date.now()}-${Math.random().toString(16).slice(2)}`; }
function lines(value: string) { return value.split(/\r?\n|,/).map((item) => item.trim()).filter(Boolean); }
function envVars(value: string) { return value.split(/\r?\n/).map((item) => item.trim()).filter(Boolean).map((item) => { const at = item.indexOf('='); return at < 0 ? { name: item, value: '' } : { name: item.slice(0, at).trim(), value: item.slice(at + 1).trim() }; }); }

function toComponent(form: ComponentDraft, id: string): MahComponent {
  return {
    id, name: form.name.trim(), componentType: form.componentType || 'Other',
    customComponentType: form.componentType === 'Other' ? form.customComponentType.trim() : null,
    containerImage: form.containerImage.trim(), command: form.command.trim(), arguments: form.arguments.trim(),
    replicas: Number(form.replicas), cpuRequest: Number(form.cpuRequest), cpuLimit: form.cpuLimit ? Number(form.cpuLimit) : null,
    memoryRequestGiB: Number(form.memoryRequestGiB), memoryLimitGiB: form.memoryLimitGiB ? Number(form.memoryLimitGiB) : null,
    port: form.port ? Number(form.port) : null, protocol: form.port ? form.protocol : null,
    storage: form.storageSizeGiB ? { sizeGiB: Number(form.storageSizeGiB), mountPath: form.mountPath.trim(), accessMode: form.accessMode || null } : null,
    readinessEndpoint: form.readinessEndpoint.trim(), livenessEndpoint: form.livenessEndpoint.trim(),
    environmentVariables: envVars(form.environmentVariables), secretReferences: lines(form.secretReferences),
    publiclyAccessible: form.publiclyAccessible, publicHostname: form.publicHostname.trim(), publicPath: form.publicPath.trim(),
    dependencyComponentIds: [], schedule: form.schedule.trim(), initializationNotes: form.initializationNotes.trim()
  };
}

function toDraft(component: MahComponent): ComponentDraft {
  return {
    name: component.name, componentType: component.componentType, customComponentType: component.customComponentType ?? '',
    containerImage: component.containerImage, command: component.command, arguments: component.arguments,
    replicas: String(component.replicas), cpuRequest: String(component.cpuRequest), cpuLimit: component.cpuLimit === null ? '' : String(component.cpuLimit),
    memoryRequestGiB: String(component.memoryRequestGiB), memoryLimitGiB: component.memoryLimitGiB === null ? '' : String(component.memoryLimitGiB),
    port: component.port === null ? '' : String(component.port), protocol: component.protocol ?? 'TCP',
    storageSizeGiB: component.storage ? String(component.storage.sizeGiB) : '', mountPath: component.storage?.mountPath ?? '', accessMode: component.storage?.accessMode ?? '',
    readinessEndpoint: component.readinessEndpoint, livenessEndpoint: component.livenessEndpoint,
    environmentVariables: component.environmentVariables.map((item) => `${item.name}=${item.value}`).join('\n'), secretReferences: component.secretReferences.join('\n'),
    publiclyAccessible: component.publiclyAccessible, publicHostname: component.publicHostname, publicPath: component.publicPath,
    schedule: component.schedule, initializationNotes: component.initializationNotes
  };
}

function Label({ children, required, optional }: { children: ReactNode; required?: boolean; optional?: boolean }) { return <span className="mb-1.5 block text-xs font-semibold text-slate-700">{children}{required && <span className="text-rose-600"> *</span>}{optional && <span className="font-normal text-slate-400"> (optional)</span>}</span>; }
function ErrorText({ message }: { message?: string }) { return message ? <span role="alert" className="mt-1 block text-[11px] font-medium text-rose-600">{message}</span> : null; }
function Input({ id, label, value, onChange, error, required, optional, hint, ...props }: { id: string; label: string; value: string; onChange: (value: string) => void; error?: string; required?: boolean; optional?: boolean; hint?: string } & Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'value' | 'onChange'>) {
  return <label htmlFor={id} className="block"><Label required={required} optional={optional}>{label}</Label><input id={id} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} className={`h-10 w-full rounded-lg border bg-slate-50 px-3 text-sm text-slate-800 outline-none focus:ring-2 ${error ? 'border-rose-400 focus:ring-rose-100' : 'border-slate-200 focus:border-brand-500 focus:ring-brand-100'}`} {...props} />{error ? <ErrorText message={error} /> : hint ? <span className="mt-1 block text-[11px] text-slate-500">{hint}</span> : null}</label>;
}
function Select({ id, label, value, onChange, options, labels, error, required, optional, hint }: { id: string; label: string; value: string; onChange: (value: string) => void; options: readonly string[]; labels?: readonly string[]; error?: string; required?: boolean; optional?: boolean; hint?: string }) {
  return <label htmlFor={id} className="block"><Label required={required} optional={optional}>{label}</Label><select id={id} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} className={`h-10 w-full rounded-lg border bg-slate-50 px-3 text-sm outline-none focus:ring-2 ${error ? 'border-rose-400 focus:ring-rose-100' : 'border-slate-200 focus:border-brand-500 focus:ring-brand-100'}`}><option value="">Select an option</option>{options.map((option, index) => <option key={option} value={option}>{labels?.[index] ?? option}</option>)}</select>{error ? <ErrorText message={error} /> : hint ? <span className="mt-1 block text-[11px] text-slate-500">{hint}</span> : null}</label>;
}
function Textarea({ id, label, value, onChange, error, optional, hint, rows = 3 }: { id: string; label: string; value: string; onChange: (value: string) => void; error?: string; optional?: boolean; hint?: string; rows?: number }) {
  return <label htmlFor={id} className="block"><Label optional={optional}>{label}</Label><textarea id={id} rows={rows} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} className={`w-full resize-y rounded-lg border bg-slate-50 px-3 py-2 text-sm leading-5 text-slate-800 outline-none focus:ring-2 ${error ? 'border-rose-400 focus:ring-rose-100' : 'border-slate-200 focus:border-brand-500 focus:ring-brand-100'}`} />{error ? <ErrorText message={error} /> : hint ? <span className="mt-1 block text-[11px] text-slate-500">{hint}</span> : null}</label>;
}
function Panel({ title, description, children }: { title: string; description?: string; children: ReactNode }) { return <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_16px_50px_rgba(15,23,42,0.06)] sm:p-6"><h3 className="text-lg font-semibold text-slate-900">{title}</h3>{description && <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>}<div className="mt-5">{children}</div></div>; }

export function WorkloadAssessment() {
  const security = useTurnstile();
  const submissionIdRef = useRef<string | null>(null);
  const [method, setMethod] = useState<Method>('helm');
  const [application, setApplication] = useState<MahApplication>(emptyApplication());
  const [helm, setHelm] = useState<MahHelmRequirements>(emptyHelm());
  const [backupRequirement, setBackupRequirement] = useState<typeof MAH_BACKUP_REQUIREMENTS[number]>('Need guidance');
  const [additionalRequirements, setAdditionalRequirements] = useState('');
  const [componentDraft, setComponentDraft] = useState<ComponentDraft>(emptyComponent());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [components, setComponents] = useState<MahComponent[]>([]);
  const [dependencies, setDependencies] = useState<MahDependency[]>([]);
  const [dependencyDraft, setDependencyDraft] = useState({ sourceComponentId: '', targetComponentId: '', description: '' });
  const [requirementErrors, setRequirementErrors] = useState<Record<string, string>>({});
  const [componentErrors, setComponentErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState('');
  const [contact, setContact] = useState<ContactState>(emptyContact());
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [reference, setReference] = useState('');

  const error = (path: string) => requirementErrors[path];
  const updateApplication = (key: keyof MahApplication, value: string) => { setApplication((current) => ({ ...current, [key]: value })); setRequirementErrors((current) => ({ ...current, [`requirements.application.${key}`]: '' })); };
  const updateHelm = <K extends keyof MahHelmRequirements>(key: K, value: MahHelmRequirements[K]) => { setHelm((current) => ({ ...current, [key]: value })); setRequirementErrors((current) => ({ ...current, [`requirements.helm.${key}`]: '' })); };
  const updateComponent = <K extends keyof ComponentDraft>(key: K, value: ComponentDraft[K]) => { setComponentDraft((current) => ({ ...current, [key]: value })); setComponentErrors((current) => ({ ...current, [key]: '' })); };
  const updateContact = (key: keyof ContactState, value: string | boolean) => { setContact((current) => ({ ...current, [key]: value })); setContactErrors((current) => ({ ...current, [key]: '' })); };

  const requirements = (): MahRequirementsV2 => ({ schemaVersion: 2, deploymentMethod: method, application, helm: method === 'helm' ? helm : null, components: method === 'images' ? components : [], dependencies: method === 'images' ? dependencies : [], operationalRequirements: { backupRequirement, additionalRequirements } });

  const saveComponent = () => {
    const id = editingId ?? newId();
    const component = toComponent(componentDraft, id);
    const result = validateMahRequirements({ schemaVersion: 2, deploymentMethod: 'images', application: { ...emptyApplication(), name: 'Validation' }, helm: null, components: [component], dependencies: [], operationalRequirements: { backupRequirement: 'Need guidance', additionalRequirements: '' } });
    const errors: Record<string, string> = {};
    Object.entries(result.errors).forEach(([path, message]) => { const match = path.match(/^requirements\.components\.0\.(.+)$/); if (match) errors[match[1]] = message; });
    if (Object.keys(errors).length) { setComponentErrors(errors); setNotice('Please correct the highlighted component fields.'); return; }
    setComponents((current) => editingId ? current.map((item) => item.id === editingId ? component : item) : [...current, component]);
    setComponentDraft(emptyComponent()); setEditingId(null); setComponentErrors({}); setNotice(`${component.name} ${editingId ? 'updated' : 'added'} successfully.`);
  };
  const removeComponent = (id: string) => { setComponents((current) => current.filter((item) => item.id !== id)); setDependencies((current) => current.filter((item) => item.sourceComponentId !== id && item.targetComponentId !== id)); if (editingId === id) { setEditingId(null); setComponentDraft(emptyComponent()); } };
  const addDependency = () => {
    const { sourceComponentId, targetComponentId, description } = dependencyDraft;
    if (!sourceComponentId || !targetComponentId || sourceComponentId === targetComponentId) { setNotice('Choose two different components for the dependency.'); return; }
    if (dependencies.some((item) => item.sourceComponentId === sourceComponentId && item.targetComponentId === targetComponentId)) { setNotice('That dependency is already listed.'); return; }
    setDependencies((current) => [...current, { sourceComponentId, targetComponentId, description: description.trim() }]);
    setDependencyDraft({ sourceComponentId: '', targetComponentId: '', description: '' }); setNotice('Dependency added. It describes a configuration need, not guaranteed startup ordering.');
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); if (status === 'sending') return;
    const validation = validateMahRequirements(requirements());
    const nextContactErrors = validateContactDetails(contact, contact.privacyConsent);
    setRequirementErrors(validation.errors); setContactErrors(nextContactErrors);
    const baseline = emptyComponent();
    const dirtyDraft = editingId || (Object.keys(baseline) as (keyof ComponentDraft)[]).some((key) => componentDraft[key] !== baseline[key]);
    if (method === 'images' && dirtyDraft) { setStatus('error'); setStatusMessage('Add or clear the component currently being edited before submitting.'); return; }
    if (Object.keys(validation.errors).length || Object.keys(nextContactErrors).length) { setStatus('error'); setStatusMessage('Please correct the highlighted fields and try again.'); return; }
    if (!security.token) { setStatus('error'); setStatusMessage('Please complete the security verification and try again.'); return; }
    setStatus('sending'); setStatusMessage(''); setReference('');
    try {
      submissionIdRef.current ??= createEnquirySubmissionId();
      const result = await submitWebsiteEnquiry({ formType: 'managed-application-hosting', fullName: contact.fullName, businessName: contact.businessName, email: contact.email, country: contact.country, phone: contact.phone, solution: 'Managed Application Hosting', message: contact.message, privacyConsent: contact.privacyConsent, honeypot: contact.honeypot, turnstileToken: security.token, submissionId: submissionIdRef.current, requirements: validation.requirements, ...getEnquiryMetadata() });
      if (!result.ok) { setContactErrors(result.errors ?? {}); setRequirementErrors(result.errors ?? {}); setStatus('error'); setStatusMessage(result.message || 'We could not submit your request. Please try again.'); return; }
      setStatus('success'); setReference(result.reference ?? ''); setStatusMessage(''); submissionIdRef.current = null;
    } catch { setStatus('error'); setStatusMessage('We could not submit your request. Please try again.'); }
    finally { security.reset(); }
  };

  const componentOptions = components.map((item) => item.id);
  const componentLabels = components.map((item) => item.name);
  const sourceSummary = method === 'helm' ? (helm.sourceType === 'oci' ? helm.ociReference : [helm.repositoryUrl, helm.chartName].filter(Boolean).join(' / ')) : `${components.length} component${components.length === 1 ? '' : 's'}`;

  return <section id="workload" className="py-16 sm:py-20"><div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-3xl text-center"><p className="text-sm font-semibold uppercase tracking-[0.26em] text-brand-600">WORKLOAD ASSESSMENT</p><h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-4xl">Describe your workload</h2><p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">Submit a Helm chart or describe your container images. Every request is reviewed for compatibility, security, resources, networking and pricing before anything is provisioned.</p></div>
    <div className="mt-9 space-y-5">
      <Panel title="1. Select a deployment method" description="Both methods are first-class Managed Application Hosting requests."><div className="grid gap-4 sm:grid-cols-2">{([
        ['helm', PackageOpen, 'Deploy using Helm Chart', 'Provide an existing HTTPS repository chart or OCI chart reference and its configuration requirements.'],
        ['images', Boxes, 'Deploy using Container Images', 'Describe one or more images, their resources, networking, storage and dependencies.']
      ] as const).map(([value, Icon, title, description]) => <button key={value} type="button" onClick={() => { setMethod(value); setRequirementErrors({}); setStatusMessage(''); }} aria-pressed={method === value} className={`rounded-2xl border p-5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${method === value ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-200' : 'border-slate-200 bg-white hover:border-brand-300'}`}><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm"><Icon size={21} /></span><span className="mt-4 block text-base font-semibold text-slate-900">{title}</span><span className="mt-1 block text-xs leading-5 text-slate-600">{description}</span></button>)}</div></Panel>

      <Panel title="2. Application information" description="Requested resources and exposure are assessment inputs, not guaranteed allocations."><div className="grid gap-4 sm:grid-cols-2">
        <Input id="mah-app-name" label="Application name" required value={application.name} onChange={(v) => updateApplication('name', v)} error={error('requirements.application.name')} maxLength={200} />
        <Select id="mah-environment" label="Preferred environment" required value={application.environment} onChange={(v) => updateApplication('environment', v)} options={MAH_ENVIRONMENTS} error={error('requirements.application.environment')} />
        <Input id="mah-category" label="Application type / category" optional value={application.category} onChange={(v) => updateApplication('category', v)} maxLength={200} placeholder="CRM, SaaS platform, internal tool..." />
        <Input id="mah-users" label="Expected users or concurrent load" optional value={application.expectedUsers} onChange={(v) => updateApplication('expectedUsers', v)} maxLength={500} placeholder="500 users, about 40 concurrent" />
        <div className="sm:col-span-2"><Textarea id="mah-description" label="Application description" optional value={application.description} onChange={(v) => updateApplication('description', v)} error={error('requirements.application.description')} /></div>
        <Input id="mah-domain" label="Preferred domain or hostname" optional value={application.preferredDomain} onChange={(v) => updateApplication('preferredDomain', v)} error={error('requirements.application.preferredDomain')} placeholder="app.example.com" />
        <Input id="mah-external" label="External dependencies" optional value={application.externalDependencies} onChange={(v) => updateApplication('externalDependencies', v)} error={error('requirements.application.externalDependencies')} placeholder="Managed database, email API, object store..." />
      </div></Panel>

      {method === 'helm' ? <Panel title="3. Helm chart source and configuration" description="We record this reference for review. The public form never fetches, parses or executes the chart."><div className="grid gap-4 sm:grid-cols-2">
        <Select id="mah-helm-source" label="Chart source type" required value={helm.sourceType} onChange={(v) => updateHelm('sourceType', v as 'https' | 'oci')} options={['https', 'oci']} labels={['Traditional HTTPS Helm repository', 'OCI Helm chart registry']} error={error('requirements.helm.sourceType')} />
        {helm.sourceType === 'https' ? <><Input id="mah-repository" label="HTTPS Helm repository URL" required type="url" value={helm.repositoryUrl} onChange={(v) => updateHelm('repositoryUrl', v)} error={error('requirements.helm.repositoryUrl')} placeholder="https://helm.plane.so/" /><Input id="mah-chart-name" label="Chart name" required value={helm.chartName} onChange={(v) => updateHelm('chartName', v)} error={error('requirements.helm.chartName')} placeholder="plane-ce" /></> : <div className="sm:col-span-2"><Input id="mah-oci" label="OCI chart reference" required value={helm.ociReference} onChange={(v) => updateHelm('ociReference', v)} error={error('requirements.helm.ociReference')} placeholder="oci://ghcr.io/example-org/charts/example-app" /></div>}
        <Input id="mah-chart-version" label="Exact chart version" required value={helm.chartVersion} onChange={(v) => updateHelm('chartVersion', v)} error={error('requirements.helm.chartVersion')} hint="Use a pinned version. latest is not accepted." />
        <Input id="mah-app-version" label="Application version" optional value={helm.applicationVersion} onChange={(v) => updateHelm('applicationVersion', v)} />
        <Input id="mah-docs" label="Documentation URL" optional type="url" value={helm.documentationUrl} onChange={(v) => updateHelm('documentationUrl', v)} error={error('requirements.helm.documentationUrl')} />
        <Input id="mah-values-url" label="Values file reference URL" optional type="url" value={helm.valuesFileReferenceUrl} onChange={(v) => updateHelm('valuesFileReferenceUrl', v)} error={error('requirements.helm.valuesFileReferenceUrl')} hint="Reference only; it is not fetched during submission." />
        <div className="sm:col-span-2"><Textarea id="mah-config-notes" label="Non-sensitive configuration notes" optional value={helm.configurationNotes} onChange={(v) => updateHelm('configurationNotes', v)} error={error('requirements.helm.configurationNotes')} /></div>
        <Textarea id="mah-secret-refs" label="Required secret names / references" optional value={helm.secretReferences.join('\n')} onChange={(v) => updateHelm('secretReferences', lines(v))} error={error('requirements.helm.secretReferences')} hint="Names only, one per line. Never paste secret values." />
        <Textarea id="mah-storage" label="Required persistent storage" optional value={helm.persistentStorage} onChange={(v) => updateHelm('persistentStorage', v)} error={error('requirements.helm.persistentStorage')} />
        <Textarea id="mah-ingress" label="Domain, ingress and TLS expectations" optional value={helm.ingressTlsExpectations} onChange={(v) => updateHelm('ingressTlsExpectations', v)} error={error('requirements.helm.ingressTlsExpectations')} />
        <Textarea id="mah-data-deps" label="External database or storage dependencies" optional value={helm.externalDataDependencies} onChange={(v) => updateHelm('externalDataDependencies', v)} error={error('requirements.helm.externalDataDependencies')} />
      </div><div className="mt-5 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-900"><ShieldAlert className="mt-0.5 shrink-0" size={18} /><p>Do not submit passwords, access tokens, kubeconfigs, private keys or raw credentials. SMEsCloud will arrange a secure exchange for confidential values during onboarding.</p></div></Panel> : <>
        <Panel title="3. Container image components" description="Add each deployable service, worker, job, database or supporting component. Up to 30 components are accepted."><div className="grid gap-4 sm:grid-cols-2">
          <Input id="mah-component-name" label="Component name" required value={componentDraft.name} onChange={(v) => updateComponent('name', v)} error={componentErrors.name} placeholder="API, Frontend, Worker..." />
          <Select id="mah-component-type" label="Component type" required value={componentDraft.componentType} onChange={(v) => updateComponent('componentType', v as MahComponentType)} options={MAH_COMPONENT_TYPES.slice(0, 11)} error={componentErrors.componentType} />
          {componentDraft.componentType === 'Other' && <Input id="mah-custom-type" label="Other component type" required value={componentDraft.customComponentType} onChange={(v) => updateComponent('customComponentType', v)} error={componentErrors.customComponentType} />}
          <Input id="mah-image" label="Container image reference" required value={componentDraft.containerImage} onChange={(v) => updateComponent('containerImage', v)} error={componentErrors.containerImage} placeholder="ghcr.io/your-org/api:1.4.2" />
          <Input id="mah-command" label="Entrypoint / command override" optional value={componentDraft.command} onChange={(v) => updateComponent('command', v)} error={componentErrors.command} />
          <Input id="mah-arguments" label="Arguments" optional value={componentDraft.arguments} onChange={(v) => updateComponent('arguments', v)} error={componentErrors.arguments} />
          <Input id="mah-replicas" label="Replicas" required type="number" min="1" step="1" value={componentDraft.replicas} onChange={(v) => updateComponent('replicas', v)} error={componentErrors.replicas} />
          <div />
          <Input id="mah-cpu-request" label="CPU request (vCPU per instance)" required type="number" min="0" step="any" value={componentDraft.cpuRequest} onChange={(v) => updateComponent('cpuRequest', v)} error={componentErrors.cpuRequest} />
          <Input id="mah-cpu-limit" label="CPU limit (vCPU per instance)" optional type="number" min="0" step="any" value={componentDraft.cpuLimit} onChange={(v) => updateComponent('cpuLimit', v)} error={componentErrors.cpuLimit} hint="Must be at least the request when supplied." />
          <Input id="mah-memory-request" label="Memory request (GiB per instance)" required type="number" min="0" step="any" value={componentDraft.memoryRequestGiB} onChange={(v) => updateComponent('memoryRequestGiB', v)} error={componentErrors.memoryRequestGiB} />
          <Input id="mah-memory-limit" label="Memory limit (GiB per instance)" optional type="number" min="0" step="any" value={componentDraft.memoryLimitGiB} onChange={(v) => updateComponent('memoryLimitGiB', v)} error={componentErrors.memoryLimitGiB} hint="Must be at least the request when supplied." />
          <Input id="mah-port" label="Container port" optional type="number" min="1" max="65535" step="1" value={componentDraft.port} onChange={(v) => updateComponent('port', v)} error={componentErrors.port} hint="Workers, CronJobs and one-time jobs may leave this blank." />
          {componentDraft.port && <Select id="mah-protocol" label="Protocol" required value={componentDraft.protocol} onChange={(v) => updateComponent('protocol', v as 'TCP' | 'UDP')} options={['TCP', 'UDP']} error={componentErrors.protocol} />}
          <Input id="mah-storage-size" label="Persistent storage size (GiB)" optional type="number" min="0" step="any" value={componentDraft.storageSizeGiB} onChange={(v) => updateComponent('storageSizeGiB', v)} error={componentErrors['storage.sizeGiB']} />
          {componentDraft.storageSizeGiB && <><Input id="mah-mount" label="Persistent volume mount path" required value={componentDraft.mountPath} onChange={(v) => updateComponent('mountPath', v)} error={componentErrors['storage.mountPath']} placeholder="/var/lib/app" /><Select id="mah-access-mode" label="Storage access mode" optional value={componentDraft.accessMode} onChange={(v) => updateComponent('accessMode', v as ComponentDraft['accessMode'])} options={MAH_STORAGE_ACCESS_MODES} error={componentErrors['storage.accessMode']} /></>}
          <Input id="mah-readiness" label="Readiness endpoint" optional value={componentDraft.readinessEndpoint} onChange={(v) => updateComponent('readinessEndpoint', v)} placeholder="/ready" />
          <Input id="mah-liveness" label="Liveness endpoint" optional value={componentDraft.livenessEndpoint} onChange={(v) => updateComponent('livenessEndpoint', v)} placeholder="/health" />
          {componentDraft.componentType === 'Scheduled Worker / CronJob' && <Input id="mah-schedule" label="Schedule expression" required value={componentDraft.schedule} onChange={(v) => updateComponent('schedule', v)} error={componentErrors.schedule} placeholder="0 2 * * *" />}
          <Textarea id="mah-env" label="Environment variable names and non-sensitive values" optional value={componentDraft.environmentVariables} onChange={(v) => updateComponent('environmentVariables', v)} error={componentErrors.environmentVariables} hint="One NAME=value pair per line. Use secret references for sensitive values." />
          <Textarea id="mah-component-secrets" label="Secret references" optional value={componentDraft.secretReferences} onChange={(v) => updateComponent('secretReferences', v)} error={componentErrors.secretReferences} hint="Names only, one per line." />
          <div className="sm:col-span-2"><Textarea id="mah-init" label="Initialization or migration notes" optional value={componentDraft.initializationNotes} onChange={(v) => updateComponent('initializationNotes', v)} /></div>
          <div className="sm:col-span-2 rounded-xl border border-slate-200 bg-slate-50 p-4"><label className="flex items-start gap-3"><input type="checkbox" checked={componentDraft.publiclyAccessible} onChange={(event) => updateComponent('publiclyAccessible', event.target.checked)} className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600" /><span><span className="block text-sm font-semibold text-slate-800">Request public access</span><span className="block text-xs leading-5 text-slate-500">This requests review only; it does not create an unrestricted ingress rule.</span></span></label>
            {componentDraft.publiclyAccessible && <div className="mt-4 grid gap-4 sm:grid-cols-2"><Input id="mah-public-host" label="Public hostname" optional value={componentDraft.publicHostname} onChange={(v) => updateComponent('publicHostname', v)} error={componentErrors.publicHostname} placeholder="api.example.com" /><Input id="mah-public-path" label="Public path" optional value={componentDraft.publicPath} onChange={(v) => updateComponent('publicPath', v)} error={componentErrors.publicPath} placeholder="/api" /></div>}
            {componentDraft.publiclyAccessible && componentDraft.componentType && isPrivateByDefaultComponent(componentDraft.componentType) && <p className="mt-3 flex gap-2 text-xs font-medium leading-5 text-amber-800"><ShieldAlert className="mt-0.5 shrink-0" size={16} />Databases, queues, caches, search and storage endpoints default to private. Public exposure requires explicit security and compatibility review.</p>}
          </div>
        </div><div className="mt-5 flex flex-wrap justify-end gap-3"><button type="button" onClick={() => { setComponentDraft(emptyComponent()); setEditingId(null); setComponentErrors({}); }} className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600">Clear</button><button type="button" onClick={saveComponent} className="rounded-lg bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700">{editingId ? 'Update component' : components.length ? 'Add another component' : 'Add component'}</button></div>
        {notice && <p role="status" className="mt-3 text-xs font-medium text-brand-700">{notice}</p>}{error('requirements.components') && <ErrorText message={error('requirements.components')} />}
        {components.length > 0 && <div className="mt-5 space-y-3"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">Added components</p>{components.map((component) => <div key={component.id} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><p className="text-sm font-semibold text-slate-900">{component.name} <span className="font-normal text-slate-500">({component.customComponentType || component.componentType})</span></p><p className="mt-1 truncate text-xs text-slate-600">{component.containerImage}</p><p className="mt-1 text-[11px] text-slate-500">{component.port ? `${component.protocol} ${component.port} · ` : 'No listening port · '}{component.replicas} replica{component.replicas === 1 ? '' : 's'} · {component.cpuRequest} vCPU request · {component.memoryRequestGiB} GiB request · {component.publiclyAccessible ? 'Public access requested' : 'Private'}</p></div><div className="flex shrink-0 gap-2"><button type="button" onClick={() => { setComponentDraft(toDraft(component)); setEditingId(component.id); setComponentErrors({}); }} className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600">Edit</button><button type="button" onClick={() => removeComponent(component.id)} className="rounded-md border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-600">Remove</button></div></div>)}</div>}
        </Panel>

        <Panel title="4. Dependencies" description="Describe configuration relationships. Kubernetes Pod startup ordering alone does not guarantee application readiness.">{components.length < 2 ? <p className="text-sm text-slate-500">Add at least two components to describe dependencies.</p> : <><div className="grid gap-4 sm:grid-cols-2"><Select id="mah-dep-source" label="Component" value={dependencyDraft.sourceComponentId} onChange={(v) => setDependencyDraft((current) => ({ ...current, sourceComponentId: v }))} options={componentOptions} labels={componentLabels} hint="The component that requires another component" /><Select id="mah-dep-target" label="Depends on" value={dependencyDraft.targetComponentId} onChange={(v) => setDependencyDraft((current) => ({ ...current, targetComponentId: v }))} options={componentOptions} labels={componentLabels} hint="The required component" /><div className="sm:col-span-2"><Input id="mah-dep-description" label="Dependency notes" optional value={dependencyDraft.description} onChange={(v) => setDependencyDraft((current) => ({ ...current, description: v }))} placeholder="API requires PostgreSQL connection and migrations" /></div></div><div className="mt-4 flex justify-end"><button type="button" onClick={addDependency} className="rounded-lg border border-brand-300 bg-brand-50 px-4 py-2 text-xs font-semibold text-brand-700">Add dependency</button></div></>}
          {dependencies.length > 0 && <ul className="mt-4 space-y-2">{dependencies.map((dependency, index) => <li key={`${dependency.sourceComponentId}-${dependency.targetComponentId}`} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700"><span><strong>{components.find((item) => item.id === dependency.sourceComponentId)?.name}</strong> depends on <strong>{components.find((item) => item.id === dependency.targetComponentId)?.name}</strong>{dependency.description ? ` — ${dependency.description}` : ''}</span><button type="button" onClick={() => setDependencies((current) => current.filter((_, itemIndex) => itemIndex !== index))} className="font-semibold text-rose-600">Remove</button></li>)}</ul>}{error('requirements.dependencies') && <ErrorText message={error('requirements.dependencies')} />}
        </Panel>
      </>}

      <Panel title={`${method === 'helm' ? '4' : '5'}. Operational requirements`}><div className="grid gap-4 sm:grid-cols-2"><Select id="mah-backup" label="Backup requirement" required value={backupRequirement} onChange={(v) => setBackupRequirement(v as typeof backupRequirement)} options={MAH_BACKUP_REQUIREMENTS} error={error('requirements.operationalRequirements.backupRequirement')} /><div className="sm:col-span-2"><Textarea id="mah-additional" label="Additional requirements / notes" optional value={additionalRequirements} onChange={setAdditionalRequirements} error={error('requirements.operationalRequirements.additionalRequirements')} /></div></div></Panel>

      <Panel title={`${method === 'helm' ? '5' : '6'}. Review and submit`} description="This is an intake and quotation request, not a confirmed order or automatic deployment."><div className="grid gap-3 rounded-xl border border-brand-100 bg-brand-50/60 p-4 sm:grid-cols-2 lg:grid-cols-3">{[
        ['Deployment method', method === 'helm' ? 'Helm Chart' : 'Container Images'], ['Source', sourceSummary || 'Not provided'], ['Application', application.name || 'Not provided'], ['Environment', application.environment], ['Domain', application.preferredDomain || 'Not provided'], ['Backup', backupRequirement], ...(method === 'helm' ? [['Chart version', helm.chartVersion || 'Not provided']] : [['Dependencies', String(dependencies.length)]])
      ].map(([label, value]) => <div key={label}><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</p><p className="mt-1 break-words text-xs font-semibold text-slate-800">{value}</p></div>)}</div>
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-5 text-slate-600">SMEsCloud will review chart/image compatibility, deployment scope, security, network exposure, resources and pricing before provisioning. Approved customers receive read-only Headlamp access to authorized MAH namespaces after onboarding; this form does not grant access.</div>
        <form id="workload-submit" onSubmit={submit} noValidate className="mt-6 scroll-mt-24 space-y-4"><SolutionStatusBanner status={status} errorMessage={statusMessage} successMessage="Thanks. Your application hosting request has been received for review." reference={reference} /><div className="grid gap-4 sm:grid-cols-2">
          <Input id="mah-full-name" label="Full name" required value={contact.fullName} onChange={(v) => updateContact('fullName', v)} error={contactErrors.fullName} />
          <Input id="mah-business-name" label="Business name" required value={contact.businessName} onChange={(v) => updateContact('businessName', v)} error={contactErrors.businessName} />
          <Input id="mah-email" label="Work email" required type="email" value={contact.email} onChange={(v) => updateContact('email', v)} error={contactErrors.email} />
          <CountrySelect id="mah-country" required value={contact.country} onChange={(v) => updateContact('country', v)} error={contactErrors.country} />
          <Input id="mah-phone" label="Phone" optional type="tel" value={contact.phone} onChange={(v) => updateContact('phone', v)} />
          <div className="sm:col-span-2"><Textarea id="mah-contact-notes" label="Additional contact notes" optional value={contact.message} onChange={(v) => updateContact('message', v)} error={contactErrors.message} hint="Do not include credentials or other secret values." /></div>
        </div><SolutionPrivacyConsent id="mah-privacy" checked={contact.privacyConsent} onChange={(v) => updateContact('privacyConsent', v)} error={contactErrors.privacyConsent} /><SolutionHoneypot value={contact.honeypot} onChange={(v) => updateContact('honeypot', v)} />{security.widget}<div className="flex justify-end"><SolutionSubmitButton status={status} disabled={!security.token} /></div></form>
      </Panel>
    </div>
  </div></section>;
}
