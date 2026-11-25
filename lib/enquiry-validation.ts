import type { EnquiryFormType } from './dolibarr/enquiries';
import {
  MBA_ACCESS_SCOPES,
  MBA_ADMINISTRATOR_OPTIONS,
  MBA_APPLICATIONS,
  MBA_BACKUP_RETENTION_OPTIONS,
  MBA_BUSINESS_TYPES,
  MBA_DATA_VOLUMES,
  MBA_DOMAIN_OPTIONS,
  MBA_EXISTING_APPLICATIONS,
  MBA_FEATURES,
  MBA_FILE_STORAGE_OPTIONS,
  MBA_MIGRATION_OPTIONS,
  MBA_ONBOARDING_OPTIONS,
  MBA_RECOVERY_OPTIONS,
  MBA_REGULATED_INFO,
  MBA_SSO_OPTIONS,
  MBA_SUPPORT_OPTIONS,
  MBA_WORKING_HOURS,
  NAMESPACE_ACCESS_MODES,
  NAMESPACE_CPU_OPTIONS,
  NAMESPACE_MEMORY_OPTIONS,
  NAMESPACE_STORAGE_OPTIONS
} from './dolibarr/project-extra-fields';
import { validateMahRequirements } from './managed-application-hosting';
import { businessApplicationPlans, getBusinessApplicationPlan } from './pricing';

type ValidationResult = { requirements?: Record<string, unknown>; errors: Record<string, string> };

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function optionalString(
  input: Record<string, unknown>, key: string, maxLength: number, errors: Record<string, string>
): string {
  const value = input[key];
  if (value === undefined || value === null) return '';
  if (typeof value !== 'string') {
    errors[`requirements.${key}`] = `${key} must be text.`;
    return '';
  }
  const trimmed = value.trim();
  if (trimmed.length > maxLength) errors[`requirements.${key}`] = `${key} is too long.`;
  return trimmed.slice(0, maxLength);
}

function optionalEnum(
  input: Record<string, unknown>, key: string, allowed: readonly string[], errors: Record<string, string>
): string {
  const value = optionalString(input, key, 200, errors);
  if (value && !allowed.includes(value)) errors[`requirements.${key}`] = `${key} has an unsupported value.`;
  return value;
}

function requiredEnum(
  input: Record<string, unknown>, key: string, allowed: readonly string[], errors: Record<string, string>
): string {
  const value = optionalEnum(input, key, allowed, errors);
  if (!value && !errors[`requirements.${key}`]) errors[`requirements.${key}`] = `${key} is required.`;
  return value;
}

function optionalPositiveIntegerString(
  input: Record<string, unknown>, key: string, errors: Record<string, string>
): string {
  const value = optionalString(input, key, 20, errors);
  if (value && (!/^\d+$/.test(value) || Number(value) <= 0 || !Number.isSafeInteger(Number(value)))) {
    errors[`requirements.${key}`] = `${key} must be a positive whole number.`;
  }
  return value;
}

function validateManagedBusinessApplications(value: unknown): ValidationResult {
  const errors: Record<string, string> = {};
  if (!isRecord(value)) return { errors: { requirements: 'Requirements are required.' } };
  const hostingPlanId = requiredEnum(value, 'hostingPlanId', businessApplicationPlans.map((plan) => plan.id), errors);
  const selectedPlan = getBusinessApplicationPlan(hostingPlanId);
  const hostingPlanName = optionalString(value, 'hostingPlanName', 100, errors);
  if (!hostingPlanName) errors['requirements.hostingPlanName'] = 'hostingPlanName is required.';
  else if (selectedPlan && hostingPlanName !== selectedPlan.name) errors['requirements.hostingPlanName'] = 'hostingPlanName does not match the selected plan.';
  const advertisedMonthlyPriceCents = value.advertisedMonthlyPriceCents;
  if (!Number.isSafeInteger(advertisedMonthlyPriceCents) || Number(advertisedMonthlyPriceCents) < 0) {
    errors['requirements.advertisedMonthlyPriceCents'] = 'advertisedMonthlyPriceCents must be a non-negative integer.';
  } else if (selectedPlan && advertisedMonthlyPriceCents !== selectedPlan.monthlyPriceCents) {
    errors['requirements.advertisedMonthlyPriceCents'] = 'advertisedMonthlyPriceCents does not match the selected plan.';
  }
  const currency = requiredEnum(value, 'currency', ['EUR'], errors);
  const billingPeriod = requiredEnum(value, 'billingPeriod', ['monthly'], errors);
  if (value.vatExclusive !== true) errors['requirements.vatExclusive'] = 'vatExclusive must be true.';
  const customerType = requiredEnum(value, 'customerType', ['direct', 'agency'], errors);
  const agencyEndCustomerReference = optionalString(value, 'agencyEndCustomerReference', 500, errors);
  const administratorName = optionalString(value, 'administratorName', 200, errors);
  if (!administratorName) errors['requirements.administratorName'] = 'administratorName is required.';
  const administratorEmail = optionalString(value, 'administratorEmail', 254, errors);
  if (!administratorEmail) errors['requirements.administratorEmail'] = 'administratorEmail is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(administratorEmail)) errors['requirements.administratorEmail'] = 'administratorEmail must be a valid email address.';
  const intendedApplication = requiredEnum(value, 'intendedApplication', MBA_APPLICATIONS, errors);
  const otherApplication = optionalString(value, 'otherApplication', 200, errors);
  if (intendedApplication === 'Another application' && !otherApplication) {
    errors['requirements.otherApplication'] = 'otherApplication is required when requesting another application.';
  }
  const output: Record<string, unknown> = {
    hostingPlanId,
    hostingPlanName,
    advertisedMonthlyPriceCents,
    currency,
    billingPeriod,
    vatExclusive: value.vatExclusive === true,
    customerType,
    agencyEndCustomerReference: customerType === 'agency' ? agencyEndCustomerReference : '',
    administratorName,
    administratorEmail,
    businessType: optionalEnum(value, 'businessType', MBA_BUSINESS_TYPES, errors),
    otherBusinessType: optionalString(value, 'otherBusinessType', 200, errors),
    intendedApplication,
    otherApplication,
    existingApplication: optionalEnum(value, 'existingApplication', MBA_EXISTING_APPLICATIONS, errors),
    currentApplication: optionalString(value, 'currentApplication', 255, errors),
    users: optionalPositiveIntegerString(value, 'users', errors),
    concurrentUsers: optionalPositiveIntegerString(value, 'concurrentUsers', errors),
    accessScope: optionalEnum(value, 'accessScope', MBA_ACCESS_SCOPES, errors),
    accessCountries: optionalString(value, 'accessCountries', 500, errors),
    workingHours: optionalEnum(value, 'workingHours', MBA_WORKING_HOURS, errors),
    dataVolume: optionalEnum(value, 'dataVolume', MBA_DATA_VOLUMES, errors),
    migrationRequired: optionalEnum(value, 'migrationRequired', MBA_MIGRATION_OPTIONS, errors),
    currentSystem: optionalString(value, 'currentSystem', 255, errors),
    migrationDataSize: optionalEnum(value, 'migrationDataSize', MBA_DATA_VOLUMES, errors),
    migrationNotes: optionalString(value, 'migrationNotes', 5000, errors),
    fileStorage: optionalEnum(value, 'fileStorage', MBA_FILE_STORAGE_OPTIONS, errors),
    regulatedInfo: optionalEnum(value, 'regulatedInfo', MBA_REGULATED_INFO, errors),
    domainChoice: optionalEnum(value, 'domainChoice', MBA_DOMAIN_OPTIONS, errors),
    domainName: optionalString(value, 'domainName', 253, errors),
    administrators: optionalEnum(value, 'administrators', MBA_ADMINISTRATOR_OPTIONS, errors),
    sso: optionalEnum(value, 'sso', MBA_SSO_OPTIONS, errors),
    backupRetention: optionalEnum(value, 'backupRetention', MBA_BACKUP_RETENTION_OPTIONS, errors),
    recoveryExpectation: optionalEnum(value, 'recoveryExpectation', MBA_RECOVERY_OPTIONS, errors),
    onboarding: optionalEnum(value, 'onboarding', MBA_ONBOARDING_OPTIONS, errors),
    supportLevel: optionalEnum(value, 'supportLevel', MBA_SUPPORT_OPTIONS, errors),
    launchDate: optionalString(value, 'launchDate', 10, errors)
  };

  if (value.requiredFeatures === undefined || value.requiredFeatures === null) {
    output.requiredFeatures = [];
  } else if (!Array.isArray(value.requiredFeatures)) {
    errors['requirements.requiredFeatures'] = 'requiredFeatures must be a list.';
    output.requiredFeatures = [];
  } else {
    const features = value.requiredFeatures.filter((item): item is string => typeof item === 'string').map((item) => item.trim());
    if (features.length !== value.requiredFeatures.length || features.some((item) => !MBA_FEATURES.includes(item as never))) {
      errors['requirements.requiredFeatures'] = 'requiredFeatures contains an unsupported value.';
    }
    output.requiredFeatures = [...new Set(features)].slice(0, MBA_FEATURES.length);
  }
  output.otherFeature = optionalString(value, 'otherFeature', 500, errors);

  if (value.concurrencyUnknown !== undefined && typeof value.concurrencyUnknown !== 'boolean') {
    errors['requirements.concurrencyUnknown'] = 'concurrencyUnknown must be true or false.';
  }
  output.concurrencyUnknown = value.concurrencyUnknown === true;

  if (value.noFixedLaunchDate !== undefined && typeof value.noFixedLaunchDate !== 'boolean') {
    errors['requirements.noFixedLaunchDate'] = 'noFixedLaunchDate must be true or false.';
  }
  output.noFixedLaunchDate = value.noFixedLaunchDate === true;
  const launchDate = output.launchDate as string;
  if (launchDate && !output.noFixedLaunchDate) {
    const parsed = new Date(`${launchDate}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(launchDate) || Number.isNaN(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== launchDate) {
      errors['requirements.launchDate'] = 'launchDate must be a valid YYYY-MM-DD date.';
    }
  }

  return { requirements: output, errors };
}

function validateManagedKubernetesNamespace(value: unknown): ValidationResult {
  const errors: Record<string, string> = {};
  if (!isRecord(value)) return { errors: { requirements: 'Requirements are required.' } };
  const output: Record<string, unknown> = {
    cpu: requiredEnum(value, 'cpu', NAMESPACE_CPU_OPTIONS, errors),
    memory: requiredEnum(value, 'memory', NAMESPACE_MEMORY_OPTIONS, errors),
    persistentStorage: requiredEnum(value, 'persistentStorage', NAMESPACE_STORAGE_OPTIONS, errors),
    accessMode: requiredEnum(value, 'accessMode', NAMESPACE_ACCESS_MODES, errors),
    domain: optionalString(value, 'domain', 253, errors),
    persistentVolumeNotes: optionalString(value, 'persistentVolumeNotes', 5000, errors),
    workloadNotes: optionalString(value, 'workloadNotes', 5000, errors),
    availabilityRequirements: optionalString(value, 'availabilityRequirements', 5000, errors),
    backupRequirements: optionalString(value, 'backupRequirements', 5000, errors)
  };
  for (const key of ['backup', 'https', 'highAvailability'] as const) {
    if (typeof value[key] !== 'boolean') errors[`requirements.${key}`] = `${key} must be true or false.`;
    else output[key] = value[key];
  }
  return { requirements: output, errors };
}

function validateManagedApplicationHosting(value: unknown): ValidationResult {
  // The MAH validator normalizes legacy/v2 documents and, for v3, replaces any
  // client-provided quotation with the deterministic server-side snapshot.
  const { requirements, errors } = validateMahRequirements(value);
  return { requirements: requirements as unknown as Record<string, unknown> | undefined, errors };
}

export function validateServiceRequirements(formType: EnquiryFormType, value: unknown): ValidationResult {
  if (formType === 'managed-business-applications') return validateManagedBusinessApplications(value);
  if (formType === 'managed-kubernetes-namespace') return validateManagedKubernetesNamespace(value);
  if (formType === 'managed-application-hosting') return validateManagedApplicationHosting(value);
  if (value === undefined || value === null) return { errors: {} };
  return isRecord(value) ? { requirements: value, errors: {} } : { errors: { requirements: 'Requirements must be an object.' } };
}
