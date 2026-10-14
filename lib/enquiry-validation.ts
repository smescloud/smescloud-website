import type { EnquiryFormType } from './dolibarr/enquiries';
import {
  HOSTING_COMPONENT_TYPES,
  HOSTING_STORAGE_UNITS,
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
  NAMESPACE_STORAGE_OPTIONS,
  type ManagedHostingComponent
} from './dolibarr/project-extra-fields';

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
  const output: Record<string, unknown> = {
    businessType: optionalEnum(value, 'businessType', MBA_BUSINESS_TYPES, errors),
    otherBusinessType: optionalString(value, 'otherBusinessType', 200, errors),
    intendedApplication: optionalEnum(value, 'intendedApplication', MBA_APPLICATIONS, errors),
    otherApplication: optionalString(value, 'otherApplication', 200, errors),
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

function positiveNumber(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : undefined;
}

function validateManagedApplicationHosting(value: unknown): ValidationResult {
  const errors: Record<string, string> = {};
  if (!isRecord(value)) return { errors: { requirements: 'Requirements are required.' } };
  if (!Array.isArray(value.components) || value.components.length === 0) {
    return { errors: { 'requirements.components': 'At least one component is required.' } };
  }
  if (value.components.length > 30) return { errors: { 'requirements.components': 'No more than 30 components are allowed.' } };

  const components: ManagedHostingComponent[] = [];
  const sourceIds = new Set<string>();
  value.components.forEach((raw, index) => {
    const prefix = `requirements.components.${index}`;
    if (!isRecord(raw)) {
      errors[prefix] = 'Component must be an object.';
      return;
    }
    const getText = (key: string, max: number): string => {
      if (typeof raw[key] !== 'string') {
        errors[`${prefix}.${key}`] = `${key} must be text.`;
        return '';
      }
      const text = raw[key].trim();
      if (!text) errors[`${prefix}.${key}`] = `${key} is required.`;
      if (text.length > max) errors[`${prefix}.${key}`] = `${key} is too long.`;
      return text.slice(0, max);
    };
    const id = getText('id', 200);
    if (sourceIds.has(id)) errors[`${prefix}.id`] = 'Component IDs must be unique within a submission.';
    sourceIds.add(id);
    const name = getText('name', 255);
    const componentType = getText('componentType', 100);
    if (!HOSTING_COMPONENT_TYPES.includes(componentType as never)) errors[`${prefix}.componentType`] = 'componentType has an unsupported value.';
    let customComponentType: string | null = null;
    if (componentType === 'Other') customComponentType = getText('customComponentType', 255);
    else if (raw.customComponentType !== null && raw.customComponentType !== undefined && typeof raw.customComponentType !== 'string') {
      errors[`${prefix}.customComponentType`] = 'customComponentType must be text or null.';
    }
    const containerImage = getText('containerImage', 1000);
    const port = positiveNumber(raw.port);
    if (!port || !Number.isSafeInteger(port) || port > 65535) errors[`${prefix}.port`] = 'port must be a whole number from 1 to 65535.';
    const replicas = positiveNumber(raw.replicas);
    if (!replicas || !Number.isSafeInteger(replicas)) errors[`${prefix}.replicas`] = 'replicas must be a positive whole number.';
    const cpu = positiveNumber(raw.cpu);
    if (!cpu) errors[`${prefix}.cpu`] = 'cpu must be a positive number.';
    const memory = positiveNumber(raw.memory);
    if (!memory) errors[`${prefix}.memory`] = 'memory must be a positive number.';
    if (typeof raw.publiclyAccessible !== 'boolean') errors[`${prefix}.publiclyAccessible`] = 'publiclyAccessible must be true or false.';

    let storage: ManagedHostingComponent['storage'] = null;
    if (raw.storage !== null && raw.storage !== undefined) {
      if (!isRecord(raw.storage)) errors[`${prefix}.storage`] = 'storage must be an object or null.';
      else {
        const storageValue = positiveNumber(raw.storage.value);
        const unit = raw.storage.unit;
        if (!storageValue) errors[`${prefix}.storage.value`] = 'storage value must be a positive number.';
        if (typeof unit !== 'string' || !HOSTING_STORAGE_UNITS.includes(unit as never)) errors[`${prefix}.storage.unit`] = 'storage unit must be MB, GB, or TB.';
        if (storageValue && typeof unit === 'string' && HOSTING_STORAGE_UNITS.includes(unit as never)) {
          storage = { value: storageValue, unit: unit as 'MB' | 'GB' | 'TB' };
        }
      }
    }

    if (!Object.keys(errors).some((key) => key === prefix || key.startsWith(`${prefix}.`))) {
      components.push({
        id, name, componentType: componentType as ManagedHostingComponent['componentType'], customComponentType,
        containerImage, port: port!, replicas: replicas!, cpu: cpu!, memory: memory!, storage,
        publiclyAccessible: raw.publiclyAccessible as boolean
      });
    }
  });
  return { requirements: { components }, errors };
}

export function validateServiceRequirements(formType: EnquiryFormType, value: unknown): ValidationResult {
  if (formType === 'managed-business-applications') return validateManagedBusinessApplications(value);
  if (formType === 'managed-kubernetes-namespace') return validateManagedKubernetesNamespace(value);
  if (formType === 'managed-application-hosting') return validateManagedApplicationHosting(value);
  if (value === undefined || value === null) return { errors: {} };
  return isRecord(value) ? { requirements: value, errors: {} } : { errors: { requirements: 'Requirements must be an object.' } };
}
