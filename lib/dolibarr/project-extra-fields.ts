export type ManagedBusinessApplicationRequirements = Record<string, unknown>;

export type DolibarrProjectExtraFields = Record<string, string | number>;

export type MappingWarningHandler = (message: string) => void;

const SUBMISSION_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function asTrimmedString(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed || undefined;
}

function normalizeLabel(value: unknown): string {
  return (asTrimmedString(value) ?? '')
    .replace(/[\u2010-\u2015\u2212]/g, '-')
    .replace(/â€“|â€”/g, '-')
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
  if (!mapped) warn(`Omitting unsupported Managed Business Applications value for ${field}.`);
  return mapped;
}

function parseOptionalPositiveInteger(field: string, value: unknown, warn: MappingWarningHandler): number | undefined {
  if (value === undefined || value === null || value === '') return undefined;
  const text = typeof value === 'string' ? value.trim() : value;
  if (text === '') return undefined;
  const parsed = typeof text === 'number' ? text : Number(text);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    warn(`Omitting invalid positive integer for ${field}.`);
    return undefined;
  }
  return parsed;
}

export function isValidSubmissionId(value: string): boolean {
  return SUBMISSION_ID_PATTERN.test(value);
}

export function mapApplication(value: unknown): string | undefined {
  switch (normalizeLabel(value)) {
    case 'espocrm':
      return 'espocrm';
    case 'dolibarr':
    case 'dolibarr erp/crm':
      return 'dolibarr';
    case 'business workspace':
      return 'business_workspace';
    case 'other':
    case 'another application':
      return 'other';
    default:
      return undefined;
  }
}

export function mapBusinessType(value: unknown): string | undefined {
  switch (normalizeLabel(value)) {
    case 'solo / freelancer':
    case 'solo founder / independent professional':
      return 'solo';
    case 'small business':
      return 'small';
    case 'medium business':
      return 'medium';
    case 'enterprise':
      return 'enterprise';
    case 'non-profit':
    case 'nonprofit':
      return 'nonprofit';
    case '':
      return undefined;
    default:
      return 'other';
  }
}

export function mapDataVolume(value: unknown): string | undefined {
  switch (normalizeLabel(value)) {
    case '< 10 gb':
    case '<10 gb':
    case 'less than 1 gb':
    case '1-10 gb':
      return 'lt10';
    case '10-50 gb':
      return '10_50';
    case '50-100 gb':
      return '50_100';
    case '100-250 gb':
      return '100_250';
    case '250-500 gb':
      return '250_500';
    case 'more than 500 gb':
      return 'gt500';
    case 'not sure':
    case 'unknown':
      return 'unknown';
    default:
      return undefined;
  }
}

export function mapMigrationDataSize(value: unknown): string | undefined {
  switch (normalizeLabel(value)) {
    case '< 10 gb':
    case '<10 gb':
    case 'less than 1 gb':
    case '1-10 gb':
      return 'lt10';
    case '10-50 gb':
      return '10_50';
    case '50-100 gb':
      return '50_100';
    case '100-250 gb':
      return '100_250';
    case 'more than 250 gb':
      return 'gt250';
    case 'not sure':
    case 'unknown':
      return 'unknown';
    default:
      return undefined;
  }
}

export function mapFileStorage(value: unknown): string | undefined {
  switch (normalizeLabel(value)) {
    case 'no significant file storage':
      return 'minimal';
    case 'light':
      return 'light';
    case 'moderate':
      return 'moderate';
    case 'heavy':
      return 'heavy';
    case 'not sure':
      return 'unknown';
    default:
      return undefined;
  }
}

export function mapMigrationRequired(value: unknown): string | undefined {
  switch (normalizeLabel(value)) {
    case 'yes':
      return 'yes';
    case 'no':
      return 'no';
    case 'not sure':
    case 'unknown':
      return 'unknown';
    default:
      return undefined;
  }
}

export function mapAccessScope(value: unknown): string | undefined {
  switch (normalizeLabel(value)) {
    case 'single country':
      return 'single_country';
    case 'multiple countries':
      return 'multiple_countries';
    case 'global':
    case 'global / worldwide':
      return 'global';
    default:
      return undefined;
  }
}

export function mapWorkingHours(value: unknown): string | undefined {
  switch (normalizeLabel(value)) {
    case 'standard business hours':
      return 'standard';
    case 'extended business hours':
      return 'extended';
    case '24x5':
      return '24x5';
    case '24x7':
      return '24x7';
    case 'variable':
    case 'variable / not sure':
      return 'variable';
    default:
      return undefined;
  }
}

export function mapDomainRequirement(value: unknown): string | undefined {
  switch (normalizeLabel(value)) {
    case 'use our existing domain':
    case 'register/configure a new domain':
      return 'yes';
    case 'no custom domain':
    case 'use smescloud-provided domain initially':
      return 'no';
    case 'decide later':
    case 'not sure':
      return 'later';
    default:
      return undefined;
  }
}

export function mapSsoRequirement(value: unknown): string | undefined {
  switch (normalizeLabel(value)) {
    case 'required':
    case 'yes':
      return 'yes';
    case 'not required':
    case 'no':
      return 'no';
    case 'not sure':
    case 'unknown':
      return 'unknown';
    default:
      return undefined;
  }
}

export function mapRegulatedData(value: unknown): string | undefined {
  switch (normalizeLabel(value)) {
    case 'yes':
      return 'yes';
    case 'no':
      return 'no';
    case 'possibly':
      return 'possibly';
    case 'not sure':
    case 'unknown':
      return 'unknown';
    default:
      return undefined;
  }
}

export function mapBackupPlan(value: unknown): string | undefined {
  switch (normalizeLabel(value)) {
    case 'none':
      return 'none';
    case 'basic protection':
      return 'basic';
    case 'extended protection':
      return 'extended';
    case 'custom':
      return 'custom';
    default:
      return undefined;
  }
}

export function mapRecoveryExpectation(value: unknown): string | undefined {
  switch (normalizeLabel(value)) {
    case 'standard recovery':
      return 'standard';
    case 'priority recovery':
      return 'priority';
    case 'custom recovery requirement':
    case 'business-critical / discuss requirements':
      return 'custom';
    default:
      return undefined;
  }
}

export function mapDeploymentType(requirements: ManagedBusinessApplicationRequirements): string | undefined {
  if (normalizeLabel(requirements.existingApplication) === 'no, starting fresh') return 'new';

  const currentSystem = asTrimmedString(requirements.currentApplication) ?? asTrimmedString(requirements.currentSystem);
  if (!currentSystem) return undefined;
  return normalizeLabel(requirements.migrationRequired) === 'yes' ? 'migration' : 'existing';
}

const REQUIRED_FEATURE_KEYS: Record<string, string> = {
  'customer / lead management': 'customer_management',
  'sales pipeline': 'sales_pipeline',
  'invoices / billing': 'billing',
  'customer support': 'customer_support',
  'email integration': 'email_integration',
  reporting: 'reporting',
  'reports / dashboards': 'reporting',
  'workflow automation': 'automation',
  'api / integrations': 'api',
  'api integration': 'api',
  other: 'other'
};

/**
 * Dolibarr's Select list (n choices) extra fields use the same storage format
 * as checkbox/select multi-values: a comma-separated string of option keys.
 * Keeping that version-specific serialization here makes it easy to adjust if
 * the Dolibarr API contract changes later.
 */
export function mapRequiredFeaturesForDolibarr(value: unknown): string | undefined {
  if (!Array.isArray(value)) return undefined;
  const keys = value
    .map((item) => REQUIRED_FEATURE_KEYS[normalizeLabel(item)])
    .filter((item): item is string => Boolean(item));
  const uniqueKeys = [...new Set(keys)];
  return uniqueKeys.length > 0 ? uniqueKeys.join(',') : undefined;
}

function isValidHostname(value: string): boolean {
  if (value.length > 253 || value.includes('://') || /[\s/@]/.test(value)) return false;
  const hostname = value.endsWith('.') ? value.slice(0, -1) : value;
  return hostname
    .split('.')
    .every((label) => label.length > 0 && label.length <= 63 && /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i.test(label));
}

export function buildDolibarrProjectExtraFields(
  requirements: ManagedBusinessApplicationRequirements,
  submissionId: string,
  warn: MappingWarningHandler = console.warn
): DolibarrProjectExtraFields {
  if (!isValidSubmissionId(submissionId)) {
    throw new Error('Managed Business Applications submission ID must be a valid UUID.');
  }

  const fields: DolibarrProjectExtraFields = {
    options_service_type: 'managed_business_applications',
    options_submission_id: submissionId,
    options_lead_source: 'website',
    options_provisioning_status: 'requirements_review'
  };

  const add = (key: string, value: string | number | undefined) => {
    if (value !== undefined) fields[key] = value;
  };

  add(
    'options_application',
    mappedValue('intendedApplication', requirements.intendedApplication, mapApplication, warn)
  );
  add('options_business_type', mappedValue('businessType', requirements.businessType, mapBusinessType, warn));
  add('options_deployment_type', mapDeploymentType(requirements));
  add('options_expected_users', parseOptionalPositiveInteger('users', requirements.users, warn));
  add('options_concurrent_users', parseOptionalPositiveInteger('concurrentUsers', requirements.concurrentUsers, warn));
  add('options_users_12m', parseOptionalPositiveInteger('users12m', requirements.users12m, warn));
  add('options_data_volume', mappedValue('dataVolume', requirements.dataVolume, mapDataVolume, warn));
  add('options_file_storage', mappedValue('fileStorage', requirements.fileStorage, mapFileStorage, warn));

  const requiredFeatures = mapRequiredFeaturesForDolibarr(requirements.requiredFeatures);
  add('options_required_features', requiredFeatures);
  if (Array.isArray(requirements.requiredFeatures)) {
    const uniqueLabels = [...new Set(requirements.requiredFeatures.map(normalizeLabel).filter(Boolean))];
    if (uniqueLabels.some((label) => !REQUIRED_FEATURE_KEYS[label])) {
      warn('Omitting one or more unsupported Managed Business Applications required features.');
    }
  }

  add(
    'options_migration_required',
    mappedValue('migrationRequired', requirements.migrationRequired, mapMigrationRequired, warn)
  );
  const existingApplication =
    asTrimmedString(requirements.currentApplication) ?? asTrimmedString(requirements.currentSystem);
  add('options_existing_application', existingApplication);
  add(
    'options_migration_data_size',
    mappedValue('migrationDataSize', requirements.migrationDataSize, mapMigrationDataSize, warn)
  );
  add('options_migration_notes', asTrimmedString(requirements.migrationNotes));
  add('options_access_scope', mappedValue('accessScope', requirements.accessScope, mapAccessScope, warn));
  add('options_primary_country', asTrimmedString(requirements.accessCountries));
  add('options_working_hours', mappedValue('workingHours', requirements.workingHours, mapWorkingHours, warn));
  add(
    'options_custom_domain_required',
    mappedValue('domainChoice', requirements.domainChoice, mapDomainRequirement, warn)
  );

  const hostname = asTrimmedString(requirements.domainName);
  if (hostname && isValidHostname(hostname)) {
    add('options_customer_hostname', hostname);
  } else if (hostname) {
    warn('Omitting invalid customer hostname from Managed Business Applications submission.');
  } else if (requirements.domainName !== undefined && typeof requirements.domainName !== 'string') {
    warn('Omitting non-string customer hostname from Managed Business Applications submission.');
  }

  add('options_sso_required', mappedValue('sso', requirements.sso, mapSsoRequirement, warn));
  add('options_regulated_data', mappedValue('regulatedInfo', requirements.regulatedInfo, mapRegulatedData, warn));
  add('options_backup_plan', mappedValue('backupRetention', requirements.backupRetention, mapBackupPlan, warn));
  add(
    'options_recovery_expectation',
    mappedValue('recoveryExpectation', requirements.recoveryExpectation, mapRecoveryExpectation, warn)
  );

  // TODO: map administrators only if options_administrators is added to the
  // configured Dolibarr project extra fields. It remains in the audit note.
  return fields;
}
