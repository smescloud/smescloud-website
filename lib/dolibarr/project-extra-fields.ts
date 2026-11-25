import type { MahComponent, MahComponentType, MahRequirements, MahResourceComponent } from '../managed-application-hosting';

export type ManagedBusinessApplicationRequirements = Record<string, unknown>;

export type DolibarrExtraFieldValue = string | number | null;
export type DolibarrProjectExtraFields = Record<string, DolibarrExtraFieldValue>;
export type MappingWarningDetails = { field: string; value?: unknown; category?: string };
export type MappingWarningHandler = (message: string, details?: MappingWarningDetails) => void;

export type ManagedHostingStorage = { value: number; unit: 'MB' | 'GB' | 'TB' };
export type ManagedHostingComponent = {
  id: string;
  name: string;
  componentType: 'Web Service' | 'Database' | 'Worker' | 'Cache / Queue' | 'Storage' | 'Other';
  customComponentType: string | null;
  containerImage: string;
  port: number;
  replicas: number;
  cpu: number;
  memory: number;
  storage: ManagedHostingStorage | null;
  publiclyAccessible: boolean;
};

export const MBA_BUSINESS_TYPES = [
  'Solo founder / independent professional',
  'Small business',
  'Startup',
  'Agency / consultancy',
  'Software / SaaS company',
  'Non-profit',
  'Other'
] as const;
export const MBA_APPLICATIONS = ['EspoCRM', 'Twenty CRM', 'Dolibarr ERP/CRM', 'Not sure yet', 'Another application'] as const;
export const MBA_FEATURES = [
  'Customer / lead management', 'Sales pipeline', 'Quotes / proposals', 'Invoices / billing',
  'Products / inventory', 'Projects / tasks', 'Customer support', 'Email integration',
  'Reports / dashboards', 'File / document management', 'API integration', 'Single Sign-On',
  'User / role management', 'Other'
] as const;
export const MBA_EXISTING_APPLICATIONS = [
  'No, starting fresh', 'Yes, currently using another application',
  'Yes, using the same application elsewhere', 'Not sure'
] as const;
export const MBA_ACCESS_SCOPES = ['Single country', 'Multiple countries', 'Global / worldwide', 'Not sure'] as const;
export const MBA_WORKING_HOURS = ['Standard business hours', 'Extended business hours', '24x5', '24x7', 'Variable / not sure'] as const;
export const MBA_DATA_VOLUMES = ['Less than 1 GB', '1 - 10 GB', '10 - 50 GB', '50 - 100 GB', 'More than 100 GB', 'Not sure'] as const;
export const MBA_MIGRATION_OPTIONS = ['No', 'Yes', 'Not sure'] as const;
export const MBA_FILE_STORAGE_OPTIONS = [
  'No significant file storage', 'Less than 10 GB', '10 - 50 GB', '50 - 100 GB',
  '100 - 250 GB', '250 - 500 GB', 'More than 500 GB', 'Not sure'
] as const;
export const MBA_REGULATED_INFO = ['No', 'Possibly', 'Yes', 'Not sure'] as const;
export const MBA_DOMAIN_OPTIONS = [
  'Use SMEsCloud-provided domain initially', 'Use our existing domain',
  'Register/configure a new domain', 'Not sure'
] as const;
export const MBA_ADMINISTRATOR_OPTIONS = ['1', '2', '3', '4+', 'Not sure'] as const;
export const MBA_SSO_OPTIONS = ['Not required', 'Required', 'Would like to discuss', 'Not sure'] as const;
export const MBA_BACKUP_RETENTION_OPTIONS = [
  'Basic protection', '7 days', '14 days', '30 days', 'Longer retention', 'Not sure / recommend a plan'
] as const;
export const MBA_RECOVERY_OPTIONS = ['Standard recovery', 'Priority recovery', 'Business-critical / discuss requirements', 'Not sure'] as const;
export const MBA_ONBOARDING_OPTIONS = ['Self-service guidance', 'Standard onboarding assistance', 'Migration/onboarding assistance', 'Not sure'] as const;
export const MBA_SUPPORT_OPTIONS = ['Standard support', 'Priority support', 'Need help choosing'] as const;

export const NAMESPACE_CPU_OPTIONS = ['1 vCPU', '2 vCPU', '4 vCPU', 'Custom / discuss'] as const;
export const NAMESPACE_MEMORY_OPTIONS = ['2 GB', '4 GB', '8 GB', '16 GB', 'Custom / discuss'] as const;
export const NAMESPACE_STORAGE_OPTIONS = ['20 GB', '50 GB', '100 GB', '200 GB', 'Custom / discuss'] as const;
export const NAMESPACE_ACCESS_MODES = ['Managed GitOps', 'Direct Kubernetes Access', 'Need help choosing'] as const;
export const HOSTING_COMPONENT_TYPES = ['Web Service', 'Database', 'Worker', 'Cache / Queue', 'Storage', 'Other'] as const;
export const HOSTING_STORAGE_UNITS = ['MB', 'GB', 'TB'] as const;

const SUBMISSION_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function asTrimmedString(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed || undefined;
}
function normalizeLabel(value: unknown): string {
  return (asTrimmedString(value) ?? '')
    .replace(/[\u2010-\u2015\u2212]/g, '-')
    .replace(/\s*-\s*/g, '-')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function mappedValue(
  field: string,
  value: unknown,
  mapper: (input: unknown) => string | undefined,
  warn: MappingWarningHandler
): string | undefined {
  const text = asTrimmedString(value);
  if (!text) return undefined;
  const mapped = mapper(text);
  if (!mapped) warn(`Omitting unsupported value for ${field}.`, { field, value: text, category: 'unsupported_value' });
  return mapped;
}

function parseOptionalPositiveInteger(field: string, value: unknown, warn: MappingWarningHandler): number | undefined {
  if (value === undefined || value === null || value === '') return undefined;
  const text = typeof value === 'string' ? value.trim() : value;
  if (text === '') return undefined;
  const parsed = typeof text === 'number' ? text : Number(text);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    warn(`Omitting invalid positive integer for ${field}.`, { field, value, category: 'invalid_number' });
    return undefined;
  }
  return parsed;
}

function add(fields: DolibarrProjectExtraFields, key: string, value: DolibarrExtraFieldValue | undefined) {
  if (value !== undefined) fields[key] = value;
}

function baseProjectFields(serviceType: string, submissionId: string): DolibarrProjectExtraFields {
  if (!isValidSubmissionId(submissionId)) throw new Error('Website submission ID must be a valid UUID.');
  return {
    options_service_type: serviceType,
    options_submission_id: submissionId,
    options_lead_source: 'website',
    options_provisioning_status: 'requirements_review'
  };
}

export function isValidSubmissionId(value: string): boolean {
  return SUBMISSION_ID_PATTERN.test(value);
}

export function mapApplication(value: unknown): string | undefined {
  const values: Record<string, string> = {
    espocrm: 'espocrm', dolibarr: 'dolibarr',
    'dolibarr erp/crm': 'dolibarr', 'business workspace': 'business_workspace',
    other: 'other', 'another application': 'other'
  };
  return values[normalizeLabel(value)];
}

export function mapBusinessType(value: unknown): string | undefined {
  const values: Record<string, string> = {
    'solo / freelancer': 'solo', 'solo founder / independent professional': 'solo',
    'small business': 'small', 'medium business': 'medium',
    enterprise: 'enterprise', 'non-profit': 'nonprofit', nonprofit: 'nonprofit', other: 'other'
  };
  return values[normalizeLabel(value)];
}

export function mapDataVolume(value: unknown): string | undefined {
  const values: Record<string, string> = {
    '< 10 gb': 'lt10', '<10 gb': 'lt10', 'less than 1 gb': 'lt10', '1-10 gb': 'lt10',
    '10-50 gb': '10_50', '50-100 gb': '50_100',
    'not sure': 'unknown', unknown: 'unknown'
  };
  return values[normalizeLabel(value)];
}

export function mapMigrationDataSize(value: unknown): string | undefined {
  const values: Record<string, string> = {
    '< 10 gb': 'lt10', '<10 gb': 'lt10', 'less than 1 gb': 'lt10', '1-10 gb': 'lt10',
    '10-50 gb': '10_50', '50-100 gb': '50_100', '100-250 gb': '100_250',
    'more than 250 gb': 'gt250', 'not sure': 'unknown', unknown: 'unknown'
  };
  return values[normalizeLabel(value)];
}

export function mapFileStorage(value: unknown): string | undefined {
  const values: Record<string, string> = {
    'no significant file storage': 'none', 'less than 10 gb': 'lt10', '10-50 gb': '10_50',
    '50-100 gb': '50_100', '100-250 gb': '100_250', '250-500 gb': '250_500',
    'more than 500 gb': 'gt500', 'not sure': 'unknown'
  };
  return values[normalizeLabel(value)];
}

export function mapMigrationRequired(value: unknown): string | undefined {
  return ({ yes: 'yes', no: 'no', 'not sure': 'unknown', unknown: 'unknown' } as Record<string, string>)[normalizeLabel(value)];
}

export function mapAccessScope(value: unknown): string | undefined {
  return ({
    'single country': 'single_country', 'multiple countries': 'multiple_countries', global: 'global',
    'global / worldwide': 'global', 'not sure': 'unknown'
  } as Record<string, string>)[normalizeLabel(value)];
}

export function mapWorkingHours(value: unknown): string | undefined {
  return ({
    'standard business hours': 'standard', 'extended business hours': 'extended', '24x5': '24x5',
    '24x7': '24x7', variable: 'variable', 'variable / not sure': 'variable'
  } as Record<string, string>)[normalizeLabel(value)];
}

export function mapDomainRequirement(value: unknown): string | undefined {
  return ({
    'use our existing domain': 'yes', 'register/configure a new domain': 'yes', 'no custom domain': 'no',
    'use smescloud-provided domain initially': 'no', 'decide later': 'later', 'not sure': 'later'
  } as Record<string, string>)[normalizeLabel(value)];
}

export function mapSsoRequirement(value: unknown): string | undefined {
  return ({
    required: 'yes', yes: 'yes', 'not required': 'no', no: 'no', 'would like to discuss': 'unknown',
    'not sure': 'unknown', unknown: 'unknown'
  } as Record<string, string>)[normalizeLabel(value)];
}

export function mapRegulatedData(value: unknown): string | undefined {
  return ({ yes: 'yes', no: 'no', possibly: 'possibly', 'not sure': 'unknown', unknown: 'unknown' } as Record<string, string>)[normalizeLabel(value)];
}

export function mapRecoveryExpectation(value: unknown): string | undefined {
  return ({
    'standard recovery': 'standard', 'priority recovery': 'priority', 'custom recovery requirement': 'custom',
    'business-critical / discuss requirements': 'custom', 'not sure': 'unknown'
  } as Record<string, string>)[normalizeLabel(value)];
}

export function mapDeploymentType(requirements: ManagedBusinessApplicationRequirements): string | undefined {
  if (normalizeLabel(requirements.existingApplication) === 'no, starting fresh') return 'new';
  const currentSystem = asTrimmedString(requirements.currentApplication) ?? asTrimmedString(requirements.currentSystem);
  if (!currentSystem) return undefined;
  return normalizeLabel(requirements.migrationRequired) === 'yes' ? 'migration' : 'existing';
}

const REQUIRED_FEATURE_KEYS: Record<string, string> = {
  'customer / lead management': 'customer_management', 'sales pipeline': 'sales_pipeline',
  'invoices / billing': 'billing', 'customer support': 'customer_support', 'email integration': 'email_integration',
  reporting: 'reporting', 'reports / dashboards': 'reporting',
  'workflow automation': 'automation', 'api / integrations': 'api', 'api integration': 'api',
  other: 'other'
};

export function mapRequiredFeaturesForDolibarr(value: unknown): string | undefined {
  if (!Array.isArray(value)) return undefined;
  const keys = value.map((item) => REQUIRED_FEATURE_KEYS[normalizeLabel(item)]).filter((item): item is string => Boolean(item));
  const uniqueKeys = [...new Set(keys)];
  return uniqueKeys.length > 0 ? uniqueKeys.join(',') : undefined;
}

function isValidHostname(value: string): boolean {
  if (value.length > 253 || value.includes('://') || /[\s/@]/.test(value)) return false;
  const hostname = value.endsWith('.') ? value.slice(0, -1) : value;
  return hostname.split('.').every((label) => label.length > 0 && label.length <= 63 && /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i.test(label));
}

const ONBOARDING_KEYS: Record<string, string> = {
  'self-service guidance': 'self_service', 'standard onboarding assistance': 'standard',
  'migration/onboarding assistance': 'migration_assistance', 'not sure': 'unknown'
};
const SUPPORT_KEYS: Record<string, string> = {
  'standard support': 'standard', 'priority support': 'priority', 'need help choosing': 'need_help'
};

function mapBackupRetention(value: unknown): number | undefined {
  return ({ '7 days': 7, '14 days': 14, '30 days': 30 } as Record<string, number>)[normalizeLabel(value)];
}

function mapAdministrators(value: unknown, warn: MappingWarningHandler): string | undefined {
  const text = asTrimmedString(value);
  if (!text) return undefined;
  if (['1', '2', '3', '4+'].includes(text)) return text;
  warn('Omitting administrators without an exact customer estimate.', {
    field: 'administrators', value: text, category: 'unsupported_value'
  });
  return undefined;
}

function mapLaunchDate(value: unknown): string | undefined {
  const date = asTrimmedString(value);
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return undefined;
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === date ? date : undefined;
}

export function buildDolibarrProjectExtraFields(
  requirements: ManagedBusinessApplicationRequirements,
  submissionId: string,
  warn: MappingWarningHandler = (message, details) => console.warn(message, details)
): DolibarrProjectExtraFields {
  const fields = baseProjectFields('managed_business_applications', submissionId);
  // Preserve the selected plan, price snapshot, customer type and requirements
  // without requiring new Dolibarr custom fields.
  fields.options_workload_definition_json = JSON.stringify(requirements);
  add(fields, 'options_application', mappedValue('intendedApplication', requirements.intendedApplication, mapApplication, warn));
  add(fields, 'options_business_type', mappedValue('businessType', requirements.businessType, mapBusinessType, warn));
  add(fields, 'options_deployment_type', mapDeploymentType(requirements));
  add(fields, 'options_expected_users', parseOptionalPositiveInteger('users', requirements.users, warn));
  add(fields, 'options_concurrent_users', parseOptionalPositiveInteger('concurrentUsers', requirements.concurrentUsers, warn));
  add(fields, 'options_administrators', mapAdministrators(requirements.administrators, warn));
  add(fields, 'options_users_12m', parseOptionalPositiveInteger('users12m', requirements.users12m, warn));
  add(fields, 'options_data_volume', mappedValue('dataVolume', requirements.dataVolume, mapDataVolume, warn));
  add(fields, 'options_file_storage', mappedValue('fileStorage', requirements.fileStorage, mapFileStorage, warn));

  add(fields, 'options_required_features', mapRequiredFeaturesForDolibarr(requirements.requiredFeatures));
  if (Array.isArray(requirements.requiredFeatures)) {
    for (const feature of requirements.requiredFeatures) {
      if (asTrimmedString(feature) && !REQUIRED_FEATURE_KEYS[normalizeLabel(feature)]) {
        warn('Omitting unsupported required feature.', { field: 'requiredFeatures', value: feature, category: 'unsupported_value' });
      }
    }
  }

  add(fields, 'options_migration_required', mappedValue('migrationRequired', requirements.migrationRequired, mapMigrationRequired, warn));
  add(fields, 'options_existing_application', asTrimmedString(requirements.currentApplication) ?? asTrimmedString(requirements.currentSystem));
  add(fields, 'options_migration_data_size', mappedValue('migrationDataSize', requirements.migrationDataSize, mapMigrationDataSize, warn));
  add(fields, 'options_migration_notes', asTrimmedString(requirements.migrationNotes));
  add(fields, 'options_access_scope', mappedValue('accessScope', requirements.accessScope, mapAccessScope, warn));
  add(fields, 'options_primary_country', asTrimmedString(requirements.accessCountries));
  add(fields, 'options_working_hours', mappedValue('workingHours', requirements.workingHours, mapWorkingHours, warn));

  const domainRequirement = mappedValue('domainChoice', requirements.domainChoice, mapDomainRequirement, warn);
  add(fields, 'options_custom_domain_required', domainRequirement);
  if (domainRequirement) {
    fields.options_customer_hostname = null;
    if (normalizeLabel(requirements.domainChoice) === 'use our existing domain') {
      const hostname = asTrimmedString(requirements.domainName);
      if (hostname && isValidHostname(hostname)) fields.options_customer_hostname = hostname;
      else if (hostname) warn('Omitting invalid customer hostname.', { field: 'domainName', value: hostname, category: 'invalid_hostname' });
    }
  }

  add(fields, 'options_sso_required', mappedValue('sso', requirements.sso, mapSsoRequirement, warn));
  add(fields, 'options_regulated_data', mappedValue('regulatedInfo', requirements.regulatedInfo, mapRegulatedData, warn));
  const retentionInput = asTrimmedString(requirements.backupRetention);
  const retention = mapBackupRetention(retentionInput);
  add(fields, 'options_backup_retention_days', retention);
  if (retentionInput && retention === undefined) {
    warn('Omitting backup retention without an exact day count.', { field: 'backupRetention', value: retentionInput, category: 'unsupported_value' });
  }
  add(fields, 'options_recovery_expectation', mappedValue('recoveryExpectation', requirements.recoveryExpectation, mapRecoveryExpectation, warn));
  add(fields, 'options_onboarding_plan', mappedValue('onboarding', requirements.onboarding, (value) => ONBOARDING_KEYS[normalizeLabel(value)], warn));
  add(fields, 'options_support_plan', mappedValue('supportLevel', requirements.supportLevel, (value) => SUPPORT_KEYS[normalizeLabel(value)], warn));

  if (requirements.noFixedLaunchDate === true) {
    fields.options_target_launch_date = null;
    fields.options_launch_date_status = 'no_fixed_date';
  } else {
    const launchDate = mapLaunchDate(requirements.launchDate);
    add(fields, 'options_target_launch_date', launchDate);
    if (launchDate) fields.options_launch_date_status = 'fixed';
    else if (asTrimmedString(requirements.launchDate)) {
      warn('Omitting invalid launch date.', { field: 'launchDate', value: requirements.launchDate, category: 'invalid_date' });
    }
  }
  return fields;
}
function mapExact(value: unknown, values: Record<string, string>): string | undefined {
  const text = asTrimmedString(value);
  return text ? values[text] : undefined;
}

export function mapManagedKubernetesNamespaceRequirements(
  requirements: Record<string, unknown>, submissionId: string
): DolibarrProjectExtraFields {
  const fields = baseProjectFields('managed_kubernetes_namespace', submissionId);
  add(fields, 'options_namespace_requested_cpu', mapExact(requirements.cpu, { '1 vCPU': '1', '2 vCPU': '2', '4 vCPU': '4', 'Custom / discuss': 'custom' }));
  add(fields, 'options_namespace_requested_memory_gb', mapExact(requirements.memory, { '2 GB': '2', '4 GB': '4', '8 GB': '8', '16 GB': '16', 'Custom / discuss': 'custom' }));
  add(fields, 'options_namespace_requested_storage_gb', mapExact(requirements.persistentStorage, { '20 GB': '20', '50 GB': '50', '100 GB': '100', '200 GB': '200', 'Custom / discuss': 'custom' }));
  add(fields, 'options_namespace_access_mode', mapExact(requirements.accessMode, {
    'Managed GitOps': 'managed_gitops', 'Direct Kubernetes Access': 'direct_kubernetes', 'Need help choosing': 'need_help'
  }));
  if (typeof requirements.backup === 'boolean') fields.options_backup_requested = requirements.backup ? 1 : 0;
  if (typeof requirements.https === 'boolean') fields.options_https_requested = requirements.https ? 1 : 0;
  if (typeof requirements.highAvailability === 'boolean') fields.options_high_availability_requested = requirements.highAvailability ? 1 : 0;
  add(fields, 'options_requested_domain', asTrimmedString(requirements.domain));
  add(fields, 'options_persistent_volume_notes', asTrimmedString(requirements.persistentVolumeNotes));
  add(fields, 'options_workload_notes', asTrimmedString(requirements.workloadNotes));
  add(fields, 'options_availability_requirements', asTrimmedString(requirements.availabilityRequirements));
  add(fields, 'options_backup_requirements', asTrimmedString(requirements.backupRequirements));
  return fields;
}

export function storageToGb(storage: ManagedHostingStorage | null): number {
  if (!storage) return 0;
  if (storage.unit === 'MB') return storage.value / 1024;
  if (storage.unit === 'TB') return storage.value * 1024;
  return storage.value;
}

export function mapManagedApplicationHostingProject(
  requirementsOrComponents: MahRequirements | ManagedHostingComponent[], submissionId: string
): DolibarrProjectExtraFields {
  const components = Array.isArray(requirementsOrComponents)
    ? requirementsOrComponents
    : requirementsOrComponents.components;
  const fields = baseProjectFields('managed_application_hosting', submissionId);
  fields.options_component_count = components.length;
  fields.options_total_requested_cpu = components.reduce((sum, component) => {
    if ('runtimeCategory' in component) return sum + (component.runtimeCategory === 'continuous' ? (component.vcpuPerInstance ?? 0) * component.instanceCount : 0);
    if ('cpuRequest' in component) return sum + (component.componentType === 'One-time Job' ? 0 : component.cpuRequest * component.replicas);
    return sum + component.cpu * component.replicas;
  }, 0);
  fields.options_total_requested_memory_gb = components.reduce((sum, component) => {
    if ('runtimeCategory' in component) return sum + (component.runtimeCategory === 'continuous' ? (component.memoryGiBPerInstance ?? 0) * component.instanceCount : 0);
    if ('memoryRequestGiB' in component) return sum + (component.componentType === 'One-time Job' ? 0 : component.memoryRequestGiB * component.replicas);
    return sum + component.memory * component.replicas;
  }, 0);
  fields.options_total_requested_storage_gb = components.reduce((sum, component) => {
    if ('runtimeCategory' in component) return sum + component.persistentStorageGiB;
    if (!component.storage) return sum;
    return sum + ('sizeGiB' in component.storage ? component.storage.sizeGiB : storageToGb(component.storage));
  }, 0);
  fields.options_public_component_count = components.filter((component) => 'publiclyAccessible' in component && component.publiclyAccessible).length;
  // The complete, validated document is the audit snapshot. Project Tasks hold
  // the supported current component fields for image-based submissions.
  fields.options_workload_definition_json = JSON.stringify(requirementsOrComponents);
  return fields;
}

export function mapManagedApplicationHostingComponent(component: ManagedHostingComponent | MahComponent | MahResourceComponent): DolibarrProjectExtraFields {
  const componentTypes: Record<MahComponentType, string> = {
    'Web Frontend': 'web_service', 'API / Backend': 'web_service', 'Web Service': 'web_service',
    Database: 'database', Worker: 'worker', 'Scheduled Worker / CronJob': 'worker',
    'One-time Job': 'worker', Cache: 'cache_queue', 'Message Queue': 'cache_queue',
    'Cache / Queue': 'cache_queue', 'Object Storage': 'storage', Storage: 'storage',
    'Search Engine': 'other', Other: 'other'
  };
  const resourceOrder = 'runtimeCategory' in component;
  const modern = 'cpuRequest' in component;
  const fields: DolibarrProjectExtraFields = {
    options_component_source_id: component.id,
    options_component_type: componentTypes[component.componentType],
    options_container_image: component.containerImage,
    options_replicas: resourceOrder ? component.instanceCount : component.replicas,
    options_publicly_accessible: !resourceOrder && component.publiclyAccessible ? 1 : 0,
    options_component_status: 'requested'
  };
  const cpu = resourceOrder ? component.vcpuPerInstance : modern ? component.cpuRequest : component.cpu;
  const memory = resourceOrder ? component.memoryGiBPerInstance : modern ? component.memoryRequestGiB : component.memory;
  if (cpu !== null) fields.options_component_requested_cpu = cpu;
  if (memory !== null) fields.options_component_requested_memory_gb = memory;
  if (!resourceOrder && component.port !== null) fields.options_container_port = component.port;
  if (component.componentType === 'Other' && component.customComponentType) fields.options_custom_component_type = component.customComponentType;
  if (resourceOrder && component.persistentStorageGiB > 0) {
    fields.options_component_requested_storage_value = component.persistentStorageGiB;
    fields.options_component_requested_storage_unit = 'gb';
  } else if (!resourceOrder && component.storage) {
    fields.options_component_requested_storage_value = modern ? component.storage.sizeGiB : component.storage.value;
    fields.options_component_requested_storage_unit = modern ? 'gb' : component.storage.unit.toLowerCase();
  }
  return fields;
}
