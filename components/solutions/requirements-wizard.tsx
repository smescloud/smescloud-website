'use client';

import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from 'react';
import {
  ContactDetailsSection,
  SolutionCheckbox,
  SolutionCheckboxGroup,
  SolutionHoneypot,
  SolutionInput,
  SolutionPrivacyConsent,
  SolutionReviewSummary,
  SolutionSelect,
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
import { countryNames } from '../../data/countries';
import { businessApplicationPlans, formatBusinessApplicationPlanPrice, getBusinessApplicationPlan } from '../../lib/pricing';

const steps = ['Business and application', 'Users and access', 'Data and migration', 'Operations and support', 'Contact and review'];

const BUSINESS_TYPES = ['Solo founder / independent professional', 'Small business', 'Startup', 'Agency / consultancy', 'Software / SaaS company', 'Non-profit', 'Other'];
const CUSTOMER_TYPES = ['Business / Direct Customer', 'Agency / Service Provider'];

const INTENDED_APPLICATIONS = ['EspoCRM', 'Twenty CRM', 'Dolibarr ERP/CRM', 'Not sure yet', 'Another application'];

const FEATURE_OPTIONS = [
  'Customer / lead management',
  'Sales pipeline',
  'Quotes / proposals',
  'Invoices / billing',
  'Products / inventory',
  'Projects / tasks',
  'Customer support',
  'Email integration',
  'Reports / dashboards',
  'File / document management',
  'API integration',
  'Single Sign-On',
  'User / role management',
  'Other'
];

const EXISTING_APPLICATION_OPTIONS = ['No, starting fresh', 'Yes, currently using another application', 'Yes, using the same application elsewhere', 'Not sure'];

const ACCESS_SCOPE_OPTIONS = ['Single country', 'Multiple countries', 'Global / worldwide', 'Not sure'];

const WORKING_HOURS_OPTIONS = ['Standard business hours', 'Extended business hours', '24x5', '24x7', 'Variable / not sure'];

const DATA_VOLUME_OPTIONS = ['Less than 1 GB', '1 - 10 GB', '10 - 50 GB', '50 - 100 GB', 'More than 100 GB', 'Not sure'];

const MIGRATION_OPTIONS = ['No', 'Yes', 'Not sure'];

const FILE_STORAGE_OPTIONS = ['No significant file storage', 'Less than 10 GB', '10 - 50 GB', '50 - 100 GB', '100 - 250 GB', '250 - 500 GB', 'More than 500 GB', 'Not sure'];

const REGULATED_INFO_OPTIONS = ['No', 'Possibly', 'Yes', 'Not sure'];

const DOMAIN_OPTIONS = ['Use SMEsCloud-provided domain initially', 'Use our existing domain', 'Register/configure a new domain', 'Not sure'];

const ADMINISTRATOR_OPTIONS = ['1', '2', '3', '4+', 'Not sure'];

const SSO_OPTIONS = ['Not required', 'Required', 'Would like to discuss', 'Not sure'];

const BACKUP_RETENTION_OPTIONS = ['Basic protection', '7 days', '14 days', '30 days', 'Longer retention', 'Not sure / recommend a plan'];

const RECOVERY_OPTIONS = ['Standard recovery', 'Priority recovery', 'Business-critical / discuss requirements', 'Not sure'];

const ONBOARDING_OPTIONS = ['Self-service guidance', 'Standard onboarding assistance', 'Migration/onboarding assistance', 'Not sure'];

const SUPPORT_LEVEL_OPTIONS = ['Standard support', 'Priority support', 'Need help choosing'];

/** Maps application card names from the selector onto wizard choices. */
const APPLICATION_ALIASES: Record<string, string> = {
  espocrm: 'EspoCRM',
  'twenty crm': 'Twenty CRM',
  dolibarr: 'Dolibarr ERP/CRM'
};

function resolveApplication(name: string): {
  intendedApplication: string;
  otherApplication: string;
} {
  const alias = APPLICATION_ALIASES[name.trim().toLowerCase()];
  if (alias) return { intendedApplication: alias, otherApplication: '' };
  if ((INTENDED_APPLICATIONS as string[]).includes(name)) return { intendedApplication: name, otherApplication: '' };
  return { intendedApplication: 'Another application', otherApplication: name };
}

type RequirementsData = {
  hostingPlanId: string;
  customerType: string;
  agencyEndCustomerReference: string;
  administratorName: string;
  administratorEmail: string;
  businessType: string;
  otherBusinessType: string;
  intendedApplication: string;
  otherApplication: string;
  requiredFeatures: string[];
  otherFeature: string;
  existingApplication: string;
  currentApplication: string;
  users: string;
  concurrentUsers: string;
  concurrencyUnknown: boolean;
  accessScope: string;
  accessCountries: string;
  workingHours: string;
  dataVolume: string;
  migrationRequired: string;
  currentSystem: string;
  migrationDataSize: string;
  migrationNotes: string;
  fileStorage: string;
  regulatedInfo: string;
  domainChoice: string;
  domainName: string;
  administrators: string;
  sso: string;
  backupRetention: string;
  recoveryExpectation: string;
  onboarding: string;
  supportLevel: string;
  launchDate: string;
  noFixedLaunchDate: boolean;
};

const emptyRequirements = (): RequirementsData => ({
  hostingPlanId: '',
  customerType: '',
  agencyEndCustomerReference: '',
  administratorName: '',
  administratorEmail: '',
  businessType: '',
  otherBusinessType: '',
  intendedApplication: '',
  otherApplication: '',
  requiredFeatures: [],
  otherFeature: '',
  existingApplication: '',
  currentApplication: '',
  users: '',
  concurrentUsers: '',
  concurrencyUnknown: false,
  accessScope: '',
  accessCountries: '',
  workingHours: '',
  dataVolume: '',
  migrationRequired: '',
  currentSystem: '',
  migrationDataSize: '',
  migrationNotes: '',
  fileStorage: '',
  regulatedInfo: '',
  domainChoice: '',
  domainName: '',
  administrators: '',
  sso: '',
  backupRetention: '',
  recoveryExpectation: '',
  onboarding: '',
  supportLevel: '',
  launchDate: '',
  noFixedLaunchDate: false
});

export function RequirementsWizard({ defaultApplication, defaultPlanId }: { solution: string; defaultApplication?: string | null; defaultPlanId?: string | null }) {
  const security = useTurnstile();
  const submissionIdRef = useRef<string | null>(null);
  const [step, setStep] = useState(0);
  const [requirements, setRequirements] = useState<RequirementsData>(emptyRequirements());
  const [contact, setContact] = useState<ContactDetails>(emptyContactDetails());
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmissionState>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [reference, setReference] = useState('');

  useEffect(() => {
    if (defaultApplication) {
      const resolved = resolveApplication(defaultApplication);
      setRequirements((current) => ({ ...current, ...resolved }));
    }
  }, [defaultApplication]);

  useEffect(() => {
    if (defaultPlanId && getBusinessApplicationPlan(defaultPlanId)) {
      setRequirements((current) => ({ ...current, hostingPlanId: defaultPlanId }));
    }
  }, [defaultPlanId]);

  const goNext = () => setStep((current) => Math.min(current + 1, steps.length - 1));
  const goBack = () => setStep((current) => Math.max(current - 1, 0));

  const setReq = <K extends keyof RequirementsData>(field: K, value: RequirementsData[K]) => {
    setRequirements((current) => ({ ...current, [field]: value }));
  };

  const setContactField = (field: keyof ContactDetails, value: string) => {
    setContact((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const toggleFeature = (feature: string) => {
    setRequirements((current) => ({
      ...current,
      requiredFeatures: current.requiredFeatures.includes(feature) ? current.requiredFeatures.filter((item) => item !== feature) : [...current.requiredFeatures, feature]
    }));
  };

  const id = (field: string) => `wizard-${field}`;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    const nextErrors = validateContactDetails(contact, privacyConsent);
    const selectedPlan = getBusinessApplicationPlan(requirements.hostingPlanId);
    if (!selectedPlan) nextErrors['requirements.hostingPlanId'] = 'Please select a hosting plan.';
    if (!CUSTOMER_TYPES.includes(requirements.customerType)) nextErrors['requirements.customerType'] = 'Please select a customer type.';
    if (!requirements.intendedApplication) nextErrors['requirements.intendedApplication'] = 'Please select an application.';
    if (requirements.intendedApplication === 'Another application' && !requirements.otherApplication.trim()) nextErrors['requirements.otherApplication'] = 'Please enter the application name.';
    if (!requirements.administratorName.trim()) nextErrors['requirements.administratorName'] = 'Please enter the application administrator name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(requirements.administratorEmail.trim())) nextErrors['requirements.administratorEmail'] = 'Please enter a valid administrator email.';
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus('error');
      setServerMessage('Please correct the highlighted fields and try again.');
      // Contact fields live on the final step — the customer is already there.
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
        formType: 'managed-business-applications',
        fullName: contact.fullName,
        businessName: contact.businessName,
        email: contact.email,
        country: contact.country,
        phone: contact.phone,
        solution: 'Managed Business Applications',
        message: contact.message,
        privacyConsent,
        honeypot,
        turnstileToken: security.token,
        submissionId: submissionIdRef.current,
        requirements: {
          hostingPlanId: selectedPlan!.id,
          hostingPlanName: selectedPlan!.name,
          advertisedMonthlyPriceCents: selectedPlan!.monthlyPriceCents,
          currency: selectedPlan!.currency,
          billingPeriod: selectedPlan!.billingPeriod,
          vatExclusive: selectedPlan!.vatExclusive,
          customerType: requirements.customerType === 'Agency / Service Provider' ? 'agency' : 'direct',
          agencyEndCustomerReference: requirements.customerType === 'Agency / Service Provider' ? requirements.agencyEndCustomerReference : '',
          administratorName: requirements.administratorName,
          administratorEmail: requirements.administratorEmail,
          businessType: requirements.businessType,
          otherBusinessType: requirements.businessType === 'Other' ? requirements.otherBusinessType : '',
          intendedApplication: requirements.intendedApplication,
          otherApplication: requirements.intendedApplication === 'Another application' ? requirements.otherApplication : '',
          requiredFeatures: requirements.requiredFeatures,
          otherFeature: requirements.requiredFeatures.includes('Other') ? requirements.otherFeature : '',
          existingApplication: requirements.existingApplication,
          currentApplication: requirements.existingApplication.startsWith('Yes') ? requirements.currentApplication : '',
          users: requirements.users,
          concurrentUsers: requirements.concurrencyUnknown ? '' : requirements.concurrentUsers,
          concurrencyUnknown: requirements.concurrencyUnknown,
          accessScope: requirements.accessScope,
          accessCountries: requirements.accessCountries,
          workingHours: requirements.workingHours,
          dataVolume: requirements.dataVolume,
          migrationRequired: requirements.migrationRequired,
          currentSystem: requirements.migrationRequired === 'Yes' ? requirements.currentSystem : '',
          migrationDataSize: requirements.migrationRequired === 'Yes' ? requirements.migrationDataSize : '',
          migrationNotes: requirements.migrationRequired === 'Yes' ? requirements.migrationNotes : '',
          fileStorage: requirements.fileStorage,
          regulatedInfo: requirements.regulatedInfo,
          domainChoice: requirements.domainChoice,
          domainName: requirements.domainChoice === 'Use our existing domain' ? requirements.domainName : '',
          administrators: requirements.administrators,
          sso: requirements.sso,
          backupRetention: requirements.backupRetention,
          recoveryExpectation: requirements.recoveryExpectation,
          onboarding: requirements.onboarding,
          supportLevel: requirements.supportLevel,
          launchDate: requirements.noFixedLaunchDate ? '' : requirements.launchDate,
          noFixedLaunchDate: requirements.noFixedLaunchDate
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
      setStep(steps.length - 1);
      submissionIdRef.current = null;
    } catch {
      setStatus('error');
      setServerMessage('We could not submit your request. Please try again.');
    } finally {
      security.reset();
    }
  };

  // Prevent Enter from implicitly submitting the form before the review step.
  const handleKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.key === 'Enter' && step < steps.length - 1 && (event.target as HTMLElement).tagName === 'INPUT') {
      event.preventDefault();
    }
  };

  const selectedPlan = getBusinessApplicationPlan(requirements.hostingPlanId);
  const reviewGroups: ReviewGroup[] = [
    {
      title: 'Plan',
      items: [
        { label: 'Hosting plan', value: selectedPlan?.name },
        { label: 'Advertised price', value: selectedPlan ? `${formatBusinessApplicationPlanPrice(selectedPlan)} /mo, excl. VAT` : '' },
        { label: 'Resources', value: selectedPlan ? `${selectedPlan.memoryGiB} GB RAM · ${selectedPlan.vcpu} vCPU · ${selectedPlan.storageGiB} GB SSD` : '' }
      ]
    },
    {
      title: 'Business',
      items: [
        { label: 'Customer type', value: requirements.customerType },
        { label: 'Agency client / project', value: requirements.customerType === 'Agency / Service Provider' ? requirements.agencyEndCustomerReference : '' },
        {
          label: 'Business type',
          value: requirements.businessType === 'Other' ? requirements.otherBusinessType || 'Other' : requirements.businessType
        },
        { label: 'Working hours', value: requirements.workingHours }
      ]
    },
    {
      title: 'Application',
      items: [
        {
          label: 'Application',
          value: requirements.intendedApplication === 'Another application' ? requirements.otherApplication || 'Another application' : requirements.intendedApplication
        },
        { label: 'Features', value: requirements.requiredFeatures.join(', ') },
        {
          label: 'Existing application',
          value: requirements.existingApplication
        },
        {
          label: 'Current platform',
          value: requirements.existingApplication.startsWith('Yes') ? requirements.currentApplication : ''
        }
      ]
    },
    {
      title: 'Users & Access',
      items: [
        { label: 'Users', value: requirements.users },
        {
          label: 'Concurrent users',
          value: requirements.concurrencyUnknown ? 'Not sure' : requirements.concurrentUsers
        },
        { label: 'Access', value: requirements.accessScope },
        { label: 'Access countries', value: requirements.accessCountries },
        { label: 'Administrators', value: requirements.administrators },
        { label: 'Administrator name', value: requirements.administratorName },
        { label: 'Administrator email', value: requirements.administratorEmail },
        { label: 'SSO', value: requirements.sso }
      ]
    },
    {
      title: 'Data & Migration',
      items: [
        { label: 'Data volume', value: requirements.dataVolume },
        { label: 'Migration required', value: requirements.migrationRequired },
        {
          label: 'Current system',
          value: requirements.migrationRequired === 'Yes' ? requirements.currentSystem : ''
        },
        { label: 'File storage', value: requirements.fileStorage },
        { label: 'Regulated info', value: requirements.regulatedInfo }
      ]
    },
    {
      title: 'Identity & Domain',
      items: [
        { label: 'Domain', value: requirements.domainChoice },
        {
          label: 'Domain name',
          value: requirements.domainChoice === 'Use our existing domain' ? requirements.domainName : ''
        }
      ]
    },
    {
      title: 'Protection & Support',
      items: [
        { label: 'Backup retention', value: requirements.backupRetention },
        { label: 'Recovery', value: requirements.recoveryExpectation },
        { label: 'Onboarding', value: requirements.onboarding },
        { label: 'Support level', value: requirements.supportLevel },
        {
          label: 'Launch date',
          value: requirements.noFixedLaunchDate ? 'No fixed date yet' : requirements.launchDate
        }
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
    <form className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-6" onSubmit={handleSubmit} onKeyDown={handleKeyDown} noValidate>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-600">Requirements wizard</p>
        <p className="text-xs text-slate-500">
          Step {step + 1} of {steps.length}
        </p>
      </div>
      <div className="space-y-6">
        <h3 className="text-xl font-semibold tracking-[-0.04em] text-slate-900">{steps[step]}</h3>

        {step === 0 && (
          <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
            <SolutionSelect
              id={id('hostingPlanId')}
              label="Hosting plan"
              required
              value={selectedPlan?.name ?? ''}
              options={businessApplicationPlans.map((plan) => plan.name)}
              placeholder="Select a hosting plan"
              onChange={(value) => setReq('hostingPlanId', businessApplicationPlans.find((plan) => plan.name === value)?.id ?? '')}
              error={errors['requirements.hostingPlanId']}
            />
            <SolutionSelect id={id('customerType')} label="Customer type" required value={requirements.customerType} options={CUSTOMER_TYPES} placeholder="Select customer type" onChange={(v) => setReq('customerType', v)} error={errors['requirements.customerType']} />
            {requirements.customerType === 'Agency / Service Provider' && (
              <div className="sm:col-span-2">
                <SolutionInput id={id('agencyEndCustomerReference')} label="End-customer / project reference" optional value={requirements.agencyEndCustomerReference} onChange={(v) => setReq('agencyEndCustomerReference', v)} placeholder="Optional internal client or project reference" />
                <p className="mt-2 text-xs leading-5 text-slate-500">The agency remains the contractual customer and manages its downstream client relationship and application support unless separately agreed.</p>
              </div>
            )}
            <SolutionSelect id={id('businessType')} label="Business type" required value={requirements.businessType} options={BUSINESS_TYPES} placeholder="Select business type" onChange={(v) => setReq('businessType', v)} />
            {requirements.businessType === 'Other' && (
              <SolutionInput id={id('otherBusinessType')} label="Other business type" value={requirements.otherBusinessType} onChange={(v) => setReq('otherBusinessType', v)} placeholder="Describe your business type" />
            )}
            <SolutionSelect
              id={id('intendedApplication')}
              label="Intended application"
              value={requirements.intendedApplication}
              options={INTENDED_APPLICATIONS}
              placeholder="Select an application"
              onChange={(v) => setReq('intendedApplication', v)}
              error={errors['requirements.intendedApplication']}
            />
            {requirements.intendedApplication === 'Another application' && (
              <SolutionInput id={id('otherApplication')} label="Application name" value={requirements.otherApplication} onChange={(v) => setReq('otherApplication', v)} error={errors['requirements.otherApplication']} placeholder="e.g. SuiteCRM, Odoo" />
            )}
            <SolutionCheckboxGroup legend="Required features" options={FEATURE_OPTIONS} selected={requirements.requiredFeatures} onToggle={toggleFeature} />
            {requirements.requiredFeatures.includes('Other') && (
              <div className="sm:col-span-2">
                <SolutionInput id={id('otherFeature')} label="Other feature" value={requirements.otherFeature} onChange={(v) => setReq('otherFeature', v)} placeholder="Describe the feature you need" />
              </div>
            )}
            <div className="sm:col-span-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-900">
              Application and plan compatibility is assessed before acceptance. Selecting App Starter does not guarantee that every application or usage profile will fit its allocation; SMEsCloud may recommend a higher plan.
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
            <SolutionInput
              id={id('users')}
              label="Number of users"
              type="number"
              inputMode="numeric"
              min={1}
              value={requirements.users}
              onChange={(v) => setReq('users', v)}
              placeholder="10"
              hint="Approximate total number of people who will use the application"
            />
            <div>
              <SolutionInput
                id={id('concurrentUsers')}
                label="Concurrent users"
                type="number"
                inputMode="numeric"
                min={1}
                value={requirements.concurrentUsers}
                onChange={(v) => setReq('concurrentUsers', v)}
                placeholder="5"
                hint="How many people use it at the same time"
              />
              <div className="mt-2">
                <SolutionCheckbox id={id('concurrencyUnknown')} label="Not sure" checked={requirements.concurrencyUnknown} onChange={(checked) => setReq('concurrencyUnknown', checked)} />
              </div>
            </div>
            <SolutionSelect id={id('accessScope')} label="Where will users access from?" value={requirements.accessScope} options={ACCESS_SCOPE_OPTIONS} placeholder="Select access scope" onChange={(v) => setReq('accessScope', v)} />
            {(requirements.accessScope === 'Single country' || requirements.accessScope === 'Multiple countries') && (
              <SolutionSelect id={id('accessCountries')} label="Access country" value={requirements.accessCountries} options={countryNames} placeholder="Select your country" onChange={(v) => setReq('accessCountries', v)} />
            )}
            <SolutionSelect id={id('workingHours')} label="Working hours" value={requirements.workingHours} options={WORKING_HOURS_OPTIONS} placeholder="Select working hours" onChange={(v) => setReq('workingHours', v)} />
            <SolutionSelect id={id('administrators')} label="Administrators" value={requirements.administrators} options={ADMINISTRATOR_OPTIONS} placeholder="Select administrator count" onChange={(v) => setReq('administrators', v)} />
            <SolutionInput id={id('administratorName')} label="Primary application administrator" required value={requirements.administratorName} onChange={(v) => setReq('administratorName', v)} error={errors['requirements.administratorName']} placeholder="Administrator name" />
            <SolutionInput id={id('administratorEmail')} label="Administrator email" required type="email" inputMode="email" value={requirements.administratorEmail} onChange={(v) => setReq('administratorEmail', v)} error={errors['requirements.administratorEmail']} placeholder="admin@company.com" />
            <SolutionSelect
              id={id('sso')}
              label="Single Sign-On (SSO)"
              value={requirements.sso}
              options={SSO_OPTIONS}
              placeholder="Select SSO preference"
              hint="SSO availability may depend on the application's license"
              onChange={(v) => setReq('sso', v)}
            />
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
            <SolutionSelect
              id={id('existingApplication')}
              label="Existing application"
              value={requirements.existingApplication}
              options={EXISTING_APPLICATION_OPTIONS}
              placeholder="Select one"
              onChange={(v) => setReq('existingApplication', v)}
            />
            {requirements.existingApplication.startsWith('Yes') && (
              <SolutionInput id={id('currentApplication')} label="Current application / platform" value={requirements.currentApplication} onChange={(v) => setReq('currentApplication', v)} placeholder="e.g. spreadsheets, Salesforce" />
            )}
            <SolutionSelect id={id('dataVolume')} label="Data volume" value={requirements.dataVolume} options={DATA_VOLUME_OPTIONS} placeholder="Select data volume" onChange={(v) => setReq('dataVolume', v)} />
            <SolutionSelect id={id('migrationRequired')} label="Migration required" value={requirements.migrationRequired} options={MIGRATION_OPTIONS} placeholder="Select one" onChange={(v) => setReq('migrationRequired', v)} />
            {requirements.migrationRequired === 'Yes' && (
              <>
                <SolutionInput id={id('currentSystem')} label="Current system" value={requirements.currentSystem} onChange={(v) => setReq('currentSystem', v)} placeholder="e.g. self-hosted Dolibarr" />
                <SolutionSelect
                  id={id('migrationDataSize')}
                  label="Approximate data size"
                  value={requirements.migrationDataSize}
                  options={DATA_VOLUME_OPTIONS}
                  placeholder="Select data size"
                  onChange={(v) => setReq('migrationDataSize', v)}
                />
                <div className="sm:col-span-2">
                  <SolutionTextarea id={id('migrationNotes')} label="Migration notes" optional value={requirements.migrationNotes} onChange={(v) => setReq('migrationNotes', v)} placeholder="Anything we should know about the migration?" />
                </div>
              </>
            )}
            <SolutionSelect id={id('fileStorage')} label="File storage" value={requirements.fileStorage} options={FILE_STORAGE_OPTIONS} placeholder="Select file storage needs" onChange={(v) => setReq('fileStorage', v)} />
            <SolutionSelect
              id={id('regulatedInfo')}
              label="Regulated / sensitive information"
              value={requirements.regulatedInfo}
              options={REGULATED_INFO_OPTIONS}
              placeholder="Select one"
              hint="Examples include personal, financial, health or otherwise regulated information."
              onChange={(v) => setReq('regulatedInfo', v)}
            />
            <SolutionSelect id={id('domainChoice')} label="Domain" value={requirements.domainChoice} options={DOMAIN_OPTIONS} placeholder="Select domain option" onChange={(v) => setReq('domainChoice', v)} />
            {requirements.domainChoice === 'Use our existing domain' && (
              <SolutionInput id={id('domainName')} label="Domain name" value={requirements.domainName} onChange={(v) => setReq('domainName', v)} placeholder="e.g. crm.yourcompany.com" />
            )}
          </div>
        )}

        {step === 3 && (
          <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
            <SolutionSelect
              id={id('backupRetention')}
              label="Backup retention"
              value={requirements.backupRetention}
              options={BACKUP_RETENTION_OPTIONS}
              placeholder="Select backup retention"
              hint="Final scope is subject to review."
              onChange={(v) => setReq('backupRetention', v)}
            />
            <SolutionSelect
              id={id('recoveryExpectation')}
              label="Recovery expectation"
              value={requirements.recoveryExpectation}
              options={RECOVERY_OPTIONS}
              placeholder="Select recovery expectation"
              onChange={(v) => setReq('recoveryExpectation', v)}
            />
            <SolutionSelect id={id('onboarding')} label="Onboarding" value={requirements.onboarding} options={ONBOARDING_OPTIONS} placeholder="Select onboarding preference" onChange={(v) => setReq('onboarding', v)} />
            <SolutionSelect id={id('supportLevel')} label="Support level" value={requirements.supportLevel} options={SUPPORT_LEVEL_OPTIONS} placeholder="Select support level" onChange={(v) => setReq('supportLevel', v)} />
            <div>
              <SolutionInput id={id('launchDate')} label="Preferred launch date" type="date" value={requirements.launchDate} onChange={(v) => setReq('launchDate', v)} />
              <div className="mt-2">
                <SolutionCheckbox id={id('noFixedLaunchDate')} label="No fixed date yet" checked={requirements.noFixedLaunchDate} onChange={(checked) => setReq('noFixedLaunchDate', checked)} />
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 text-sm leading-7 text-slate-600">
            <p>Review your selected requirements before submitting. The advertised monthly price is informational until application compatibility, resource policy, backup scope and service terms have been reviewed and accepted by SMEsCloud.</p>
            <SolutionReviewSummary groups={reviewGroups} />
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <ContactDetailsSection idPrefix="wizard" value={contact} errors={errors} onChange={setContactField} legend="Contact details" />
              <div className="mt-4">
                <SolutionPrivacyConsent
                  id={id('privacyConsent')}
                  checked={privacyConsent}
                  onChange={(checked) => {
                    setPrivacyConsent(checked);
                    setErrors((current) => ({
                      ...current,
                      privacyConsent: ''
                    }));
                  }}
                  error={errors.privacyConsent}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <SolutionHoneypot value={honeypot} onChange={setHoneypot} />

      <div className="mt-6">
        <SolutionStatusBanner status={status} errorMessage={serverMessage} successMessage="Thanks. Your request has been received." reference={reference} />
      </div>

      {step === steps.length - 1 && <div className="mt-4">{security.widget}</div>}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={goBack}
          disabled={step === 0}
          className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
        >
          Back
        </button>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {step < steps.length - 1 ? (
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              Next step
            </button>
          ) : (
            <SolutionSubmitButton status={status} disabled={!security.token} />
          )}
          <p className="text-xs text-slate-500">Solution: Managed Business Applications</p>
        </div>
      </div>
    </form>
  );
}
