import { calculateMahQuote, type MahQuoteSnapshot } from './mah-quote';

export const MAH_COMPONENT_TYPES = [
  'Web Frontend',
  'API / Backend',
  'Worker',
  'Scheduled Worker / CronJob',
  'One-time Job',
  'Database',
  'Cache',
  'Message Queue',
  'Object Storage',
  'Search Engine',
  'Other',
  // Accepted for existing clients. New forms use the values above.
  'Web Service',
  'Cache / Queue',
  'Storage'
] as const;

export const MAH_RESOURCE_COMPONENT_TYPES = [
  'Web Frontend', 'API / Backend', 'Worker', 'Scheduled Worker / CronJob',
  'One-time Job', 'Database', 'Cache', 'Message Queue', 'Object Storage',
  'Search Engine', 'Other'
] as const satisfies readonly MahComponentType[];

export const MAH_ENVIRONMENTS = ['Production', 'Staging', 'Development'] as const;
export const MAH_BACKUP_REQUIREMENTS = ['Required', 'Not required', 'Need guidance'] as const;
export const MAH_STORAGE_ACCESS_MODES = ['ReadWriteOnce', 'ReadOnlyMany', 'ReadWriteMany'] as const;
export const MAH_CHART_SOURCE_TYPES = ['https', 'oci'] as const;

export type MahComponentType = typeof MAH_COMPONENT_TYPES[number];
export type MahEnvironment = typeof MAH_ENVIRONMENTS[number];
export type MahBackupRequirement = typeof MAH_BACKUP_REQUIREMENTS[number];

export type MahApplication = {
  name: string;
  description: string;
  category: string;
  environment: MahEnvironment;
  expectedUsers: string;
  preferredDomain: string;
  externalDependencies: string;
};

export type MahHelmRequirements = {
  sourceType: 'https' | 'oci';
  repositoryUrl: string;
  ociReference: string;
  chartName: string;
  chartVersion: string;
  applicationVersion: string;
  documentationUrl: string;
  valuesFileReferenceUrl: string;
  configurationNotes: string;
  secretReferences: string[];
  persistentStorage: string;
  ingressTlsExpectations: string;
  externalDataDependencies: string;
};

export type MahComponent = {
  id: string;
  name: string;
  componentType: MahComponentType;
  customComponentType: string | null;
  containerImage: string;
  command: string;
  arguments: string;
  replicas: number;
  cpuRequest: number;
  cpuLimit: number | null;
  memoryRequestGiB: number;
  memoryLimitGiB: number | null;
  port: number | null;
  protocol: 'TCP' | 'UDP' | null;
  storage: {
    sizeGiB: number;
    mountPath: string;
    accessMode: 'ReadWriteOnce' | 'ReadOnlyMany' | 'ReadWriteMany' | null;
  } | null;
  readinessEndpoint: string;
  livenessEndpoint: string;
  environmentVariables: Array<{ name: string; value: string }>;
  secretReferences: string[];
  publiclyAccessible: boolean;
  publicHostname: string;
  publicPath: string;
  dependencyComponentIds: string[];
  schedule: string;
  initializationNotes: string;
};

export type MahDependency = {
  sourceComponentId: string;
  targetComponentId: string;
  description: string;
};

export type MahRequirementsV2 = {
  schemaVersion: 2;
  deploymentMethod: 'helm' | 'images';
  application: MahApplication;
  helm: MahHelmRequirements | null;
  components: MahComponent[];
  dependencies: MahDependency[];
  operationalRequirements: {
    backupRequirement: MahBackupRequirement;
    additionalRequirements: string;
  };
};

export type MahRuntimeCategory = 'continuous' | 'one-time-job';

export type MahResourceComponent = {
  id: string;
  name: string;
  componentType: MahComponentType;
  customComponentType: string | null;
  containerImage: string;
  runtimeCategory: MahRuntimeCategory;
  instanceCount: number;
  vcpuPerInstance: number | null;
  memoryGiBPerInstance: number | null;
  /** Aggregate customer-visible logical storage; never multiplied by instances or Longhorn replicas. */
  persistentStorageGiB: number;
};

export type MahRequirementsV3 = {
  schemaVersion: 3;
  deploymentMethod: 'helm' | 'images';
  application: {
    name: string;
    description: string;
    environment: MahEnvironment;
  };
  artifactReference: string;
  resourceAssessmentRequested: boolean;
  helm: {
    chartReference: string;
    estimatedTotalVcpu: number | null;
    estimatedTotalMemoryGiB: number | null;
    estimatedTotalStorageGiB: number | null;
  } | null;
  components: MahResourceComponent[];
  quotation: MahQuoteSnapshot;
};

export type MahRequirements = MahRequirementsV2 | MahRequirementsV3;

export type MahValidationResult<T extends MahRequirements = MahRequirements> = {
  requirements?: T;
  errors: Record<string, string>;
};

const NETWORK_COMPONENT_TYPES: readonly MahComponentType[] = [
  'Web Frontend', 'API / Backend', 'Web Service', 'Database', 'Cache', 'Message Queue',
  'Cache / Queue', 'Object Storage', 'Search Engine'
];
const PRIVATE_BY_DEFAULT_TYPES: readonly MahComponentType[] = [
  'Database', 'Cache', 'Message Queue', 'Cache / Queue', 'Object Storage', 'Storage', 'Search Engine'
];
const MAX_COMPONENTS = 30;
const MAX_DEPENDENCIES = 120;
const SECRET_VALUE_PATTERN = /-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:password|passwd|(?:access|api|auth|bearer)?[_ -]?token|api[_ -]?key|client[_ -]?secret)\s*[:=]\s*\S+|\w+:\/\/[^/\s:@]+:[^@\s]+@|client-certificate-data\s*:|\bclusters\s*:\s*\n/i;

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function text(
  input: Record<string, unknown>, key: string, path: string, max: number,
  errors: Record<string, string>, required = false
): string {
  const value = input[key];
  if (value === undefined || value === null || value === '') {
    if (required) errors[path] = `${key} is required.`;
    return '';
  }
  if (typeof value !== 'string') {
    errors[path] = `${key} must be text.`;
    return '';
  }
  const result = value.trim();
  if (required && !result) errors[path] = `${key} is required.`;
  if (result.length > max) errors[path] = `${key} must be ${max} characters or fewer.`;
  if (SECRET_VALUE_PATTERN.test(result)) errors[path] = 'Do not submit passwords, tokens, private keys, or other secret values.';
  return result;
}

function enumValue<T extends string>(
  input: Record<string, unknown>, key: string, path: string, allowed: readonly T[],
  errors: Record<string, string>, required = true
): T | '' {
  const value = text(input, key, path, 100, errors, required);
  if (value && !allowed.includes(value as T)) errors[path] = `${key} has an unsupported value.`;
  return allowed.includes(value as T) ? value as T : '';
}

function positiveNumber(value: unknown, path: string, errors: Record<string, string>, required = true): number | null {
  if (value === undefined || value === null || value === '') {
    if (required) errors[path] = 'A positive number is required.';
    return null;
  }
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0 || value > 1000000) {
    errors[path] = 'Enter a positive number.';
    return null;
  }
  return value;
}

function optionalUrl(value: string, path: string, errors: Record<string, string>, protocols = ['https:']): string {
  if (!value) return '';
  try {
    const parsed = new URL(value);
    const sensitiveQuery = [...parsed.searchParams.keys()].some((key) => /(token|secret|password|signature|credential|api.?key)/i.test(key));
    if (!protocols.includes(parsed.protocol) || parsed.username || parsed.password || sensitiveQuery) throw new Error();
    return value;
  } catch {
    errors[path] = 'Enter a valid URL without embedded credentials.';
    return value;
  }
}

function hostname(value: string, path: string, errors: Record<string, string>): string {
  if (!value) return '';
  if (value.includes('://') || !/^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)*[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(value)) {
    errors[path] = 'Enter a hostname only, without a protocol or path.';
  }
  return value;
}

function stringList(value: unknown, path: string, errors: Record<string, string>, maxItems = 30): string[] {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || value.length > maxItems) {
    errors[path] = `Provide a list with no more than ${maxItems} items.`;
    return [];
  }
  const result: string[] = [];
  value.forEach((item, index) => {
    if (typeof item !== 'string' || !item.trim() || item.trim().length > 200) {
      errors[`${path}.${index}`] = 'Each reference must be non-empty text of 200 characters or fewer.';
    } else if (SECRET_VALUE_PATTERN.test(item)) {
      errors[`${path}.${index}`] = 'Provide a secret name or reference, never a secret value.';
    } else {
      result.push(item.trim());
    }
  });
  return [...new Set(result)];
}

function validateApplication(value: unknown, prefix: string, errors: Record<string, string>, legacy = false): MahApplication {
  if (!isRecord(value)) {
    if (!legacy) errors[prefix] = 'Application information is required.';
    value = {};
  }
  const input = value as Record<string, unknown>;
  const environment = enumValue(input, 'environment', `${prefix}.environment`, MAH_ENVIRONMENTS, errors, !legacy);
  return {
    name: text(input, 'name', `${prefix}.name`, 200, errors, !legacy) || (legacy ? 'Legacy image workload' : ''),
    description: text(input, 'description', `${prefix}.description`, 5000, errors),
    category: text(input, 'category', `${prefix}.category`, 200, errors),
    environment: (environment || 'Production') as MahEnvironment,
    expectedUsers: text(input, 'expectedUsers', `${prefix}.expectedUsers`, 500, errors),
    preferredDomain: hostname(text(input, 'preferredDomain', `${prefix}.preferredDomain`, 253, errors), `${prefix}.preferredDomain`, errors),
    externalDependencies: text(input, 'externalDependencies', `${prefix}.externalDependencies`, 5000, errors)
  };
}

function validateHelm(value: unknown, prefix: string, errors: Record<string, string>): MahHelmRequirements | null {
  if (!isRecord(value)) {
    errors[prefix] = 'Helm chart information is required.';
    return null;
  }
  const sourceType = enumValue(value, 'sourceType', `${prefix}.sourceType`, MAH_CHART_SOURCE_TYPES, errors);
  let repositoryUrl = text(value, 'repositoryUrl', `${prefix}.repositoryUrl`, 1000, errors, sourceType === 'https');
  const ociReference = text(value, 'ociReference', `${prefix}.ociReference`, 1000, errors, sourceType === 'oci');
  const chartName = text(value, 'chartName', `${prefix}.chartName`, 255, errors, sourceType === 'https');
  const chartVersion = text(value, 'chartVersion', `${prefix}.chartVersion`, 128, errors, true);
  if (sourceType === 'https') repositoryUrl = optionalUrl(repositoryUrl, `${prefix}.repositoryUrl`, errors);
  if (sourceType === 'oci' && ociReference) {
    if (!/^oci:\/\/[a-z0-9][a-z0-9._:-]*(?:\/[a-z0-9][a-z0-9._-]*)+$/i.test(ociReference) || /@|\s|[?#]/.test(ociReference)) {
      errors[`${prefix}.ociReference`] = 'Enter a valid OCI chart reference such as oci://ghcr.io/org/charts/app.';
    }
  }
  if (chartVersion && (chartVersion.toLowerCase() === 'latest' || !/^[0-9A-Za-z][0-9A-Za-z.+_-]{0,127}$/.test(chartVersion))) {
    errors[`${prefix}.chartVersion`] = 'Enter an exact chart version; latest is not accepted.';
  }
  const documentationUrl = optionalUrl(text(value, 'documentationUrl', `${prefix}.documentationUrl`, 1000, errors), `${prefix}.documentationUrl`, errors);
  const valuesFileReferenceUrl = optionalUrl(text(value, 'valuesFileReferenceUrl', `${prefix}.valuesFileReferenceUrl`, 1000, errors), `${prefix}.valuesFileReferenceUrl`, errors);
  return {
    sourceType: (sourceType || 'https') as 'https' | 'oci',
    repositoryUrl: sourceType === 'https' ? repositoryUrl : '',
    ociReference: sourceType === 'oci' ? ociReference : '',
    chartName: sourceType === 'https' ? chartName : '',
    chartVersion,
    applicationVersion: text(value, 'applicationVersion', `${prefix}.applicationVersion`, 128, errors),
    documentationUrl,
    valuesFileReferenceUrl,
    configurationNotes: text(value, 'configurationNotes', `${prefix}.configurationNotes`, 5000, errors),
    secretReferences: stringList(value.secretReferences, `${prefix}.secretReferences`, errors),
    persistentStorage: text(value, 'persistentStorage', `${prefix}.persistentStorage`, 2000, errors),
    ingressTlsExpectations: text(value, 'ingressTlsExpectations', `${prefix}.ingressTlsExpectations`, 2000, errors),
    externalDataDependencies: text(value, 'externalDataDependencies', `${prefix}.externalDataDependencies`, 3000, errors)
  };
}

function validateEnvironmentVariables(value: unknown, prefix: string, errors: Record<string, string>): Array<{ name: string; value: string }> {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || value.length > 50) {
    errors[prefix] = 'Provide no more than 50 environment variables.';
    return [];
  }
  const result: Array<{ name: string; value: string }> = [];
  value.forEach((raw, index) => {
    const path = `${prefix}.${index}`;
    if (!isRecord(raw)) {
      errors[path] = 'Environment variable must be an object.';
      return;
    }
    const name = text(raw, 'name', `${path}.name`, 128, errors, true);
    const itemValue = text(raw, 'value', `${path}.value`, 1000, errors);
    if (name && !/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) errors[`${path}.name`] = 'Use a valid environment variable name.';
    if (name && /(PASSWORD|PASSWD|TOKEN|SECRET|PRIVATE_KEY|API_KEY)/i.test(name) && itemValue) {
      errors[`${path}.value`] = 'Secret values are not accepted. Add the name under secret references instead.';
    }
    result.push({ name, value: itemValue });
  });
  return result;
}

function validateComponent(raw: unknown, index: number, errors: Record<string, string>, legacy: boolean): MahComponent | null {
  const prefix = `requirements.components.${index}`;
  if (!isRecord(raw)) {
    errors[prefix] = 'Component must be an object.';
    return null;
  }
  const id = text(raw, 'id', `${prefix}.id`, 200, errors, true);
  const componentType = enumValue(raw, 'componentType', `${prefix}.componentType`, MAH_COMPONENT_TYPES, errors);
  const customComponentType = componentType === 'Other'
    ? text(raw, 'customComponentType', `${prefix}.customComponentType`, 255, errors, true)
    : null;
  const image = text(raw, 'containerImage', `${prefix}.containerImage`, 1000, errors, true);
  if (image && (!/^[A-Za-z0-9][A-Za-z0-9._/-]*(?::[A-Za-z0-9_][A-Za-z0-9._-]{0,127}|@sha256:[a-fA-F0-9]{64})?$/.test(image) || image.includes('://'))) {
    errors[`${prefix}.containerImage`] = 'Enter a valid container image reference, not a URL or command.';
  }
  const replicasValue = positiveNumber(raw.replicas, `${prefix}.replicas`, errors);
  if (replicasValue !== null && !Number.isSafeInteger(replicasValue)) errors[`${prefix}.replicas`] = 'Replicas must be a positive whole number.';

  const cpuRequest = positiveNumber(legacy ? raw.cpu : raw.cpuRequest, `${prefix}.${legacy ? 'cpu' : 'cpuRequest'}`, errors);
  const memoryRequest = positiveNumber(legacy ? raw.memory : raw.memoryRequestGiB, `${prefix}.${legacy ? 'memory' : 'memoryRequestGiB'}`, errors);
  const cpuLimit = legacy ? null : positiveNumber(raw.cpuLimit, `${prefix}.cpuLimit`, errors, false);
  const memoryLimit = legacy ? null : positiveNumber(raw.memoryLimitGiB, `${prefix}.memoryLimitGiB`, errors, false);
  if (cpuRequest !== null && cpuLimit !== null && cpuLimit < cpuRequest) errors[`${prefix}.cpuLimit`] = 'CPU limit cannot be lower than the CPU request.';
  if (memoryRequest !== null && memoryLimit !== null && memoryLimit < memoryRequest) errors[`${prefix}.memoryLimitGiB`] = 'Memory limit cannot be lower than the memory request.';

  let port: number | null = null;
  if (raw.port !== null && raw.port !== undefined && raw.port !== '') {
    port = positiveNumber(raw.port, `${prefix}.port`, errors);
    if (port !== null && (!Number.isSafeInteger(port) || port > 65535)) errors[`${prefix}.port`] = 'Port must be a whole number from 1 to 65535.';
  }
  if (componentType && (NETWORK_COMPONENT_TYPES.includes(componentType) || raw.publiclyAccessible === true) && port === null) {
    errors[`${prefix}.port`] = 'A listening port is required for this network-facing component.';
  }
  const protocol = port === null ? null : enumValue(raw, 'protocol', `${prefix}.protocol`, ['TCP', 'UDP'] as const, errors, !legacy) || 'TCP';
  if (typeof raw.publiclyAccessible !== 'boolean') errors[`${prefix}.publiclyAccessible`] = 'publiclyAccessible must be true or false.';
  const publiclyAccessible = raw.publiclyAccessible === true;
  const publicHostname = hostname(text(raw, 'publicHostname', `${prefix}.publicHostname`, 253, errors), `${prefix}.publicHostname`, errors);
  const publicPath = text(raw, 'publicPath', `${prefix}.publicPath`, 500, errors);
  if (publicPath && !publicPath.startsWith('/')) errors[`${prefix}.publicPath`] = 'Public path must start with /.';
  if (!publiclyAccessible && (publicHostname || publicPath)) errors[`${prefix}.publiclyAccessible`] = 'Enable public access before supplying a public hostname or path.';

  let storage: MahComponent['storage'] = null;
  if (raw.storage !== null && raw.storage !== undefined) {
    if (!isRecord(raw.storage)) errors[`${prefix}.storage`] = 'Storage must be an object or null.';
    else if (legacy) {
      const value = positiveNumber(raw.storage.value, `${prefix}.storage.value`, errors);
      const unit = enumValue(raw.storage, 'unit', `${prefix}.storage.unit`, ['MB', 'GB', 'TB'] as const, errors);
      const multiplier = unit === 'MB' ? 1 / 1024 : unit === 'TB' ? 1024 : 1;
      storage = value === null ? null : { sizeGiB: value * multiplier, mountPath: '', accessMode: null };
    } else {
      const size = positiveNumber(raw.storage.sizeGiB, `${prefix}.storage.sizeGiB`, errors);
      const mountPath = text(raw.storage, 'mountPath', `${prefix}.storage.mountPath`, 500, errors, true);
      if (mountPath && !mountPath.startsWith('/')) errors[`${prefix}.storage.mountPath`] = 'Mount path must be absolute.';
      const accessMode = enumValue(raw.storage, 'accessMode', `${prefix}.storage.accessMode`, MAH_STORAGE_ACCESS_MODES, errors, false);
      storage = size === null ? null : { sizeGiB: size, mountPath, accessMode: accessMode || null };
    }
  }

  const schedule = text(raw, 'schedule', `${prefix}.schedule`, 200, errors, componentType === 'Scheduled Worker / CronJob');
  if (schedule && (schedule.split(/\s+/).length < 5 || schedule.split(/\s+/).length > 6)) errors[`${prefix}.schedule`] = 'Enter a valid 5- or 6-field cron expression.';
  const dependencyComponentIds = legacy ? [] : stringList(raw.dependencyComponentIds, `${prefix}.dependencyComponentIds`, errors, MAX_COMPONENTS);
  const secretReferences = legacy ? [] : stringList(raw.secretReferences, `${prefix}.secretReferences`, errors);
  const environmentVariables = legacy ? [] : validateEnvironmentVariables(raw.environmentVariables, `${prefix}.environmentVariables`, errors);

  return {
    id,
    name: text(raw, 'name', `${prefix}.name`, 255, errors, true),
    componentType: (componentType || 'Other') as MahComponentType,
    customComponentType,
    containerImage: image,
    command: legacy ? '' : text(raw, 'command', `${prefix}.command`, 1000, errors),
    arguments: legacy ? '' : text(raw, 'arguments', `${prefix}.arguments`, 2000, errors),
    replicas: replicasValue ?? 1,
    cpuRequest: cpuRequest ?? 0,
    cpuLimit,
    memoryRequestGiB: memoryRequest ?? 0,
    memoryLimitGiB: memoryLimit,
    port,
    protocol: protocol as 'TCP' | 'UDP' | null,
    storage,
    readinessEndpoint: legacy ? '' : text(raw, 'readinessEndpoint', `${prefix}.readinessEndpoint`, 500, errors),
    livenessEndpoint: legacy ? '' : text(raw, 'livenessEndpoint', `${prefix}.livenessEndpoint`, 500, errors),
    environmentVariables,
    secretReferences,
    publiclyAccessible,
    publicHostname,
    publicPath,
    dependencyComponentIds,
    schedule,
    initializationNotes: legacy ? '' : text(raw, 'initializationNotes', `${prefix}.initializationNotes`, 3000, errors)
  };
}

function validateDependencies(value: unknown, ids: Set<string>, errors: Record<string, string>): MahDependency[] {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || value.length > MAX_DEPENDENCIES) {
    errors['requirements.dependencies'] = `Provide no more than ${MAX_DEPENDENCIES} dependencies.`;
    return [];
  }
  const result: MahDependency[] = [];
  const pairs = new Set<string>();
  value.forEach((raw, index) => {
    const prefix = `requirements.dependencies.${index}`;
    if (!isRecord(raw)) {
      errors[prefix] = 'Dependency must be an object.';
      return;
    }
    const source = text(raw, 'sourceComponentId', `${prefix}.sourceComponentId`, 200, errors, true);
    const target = text(raw, 'targetComponentId', `${prefix}.targetComponentId`, 200, errors, true);
    if (source && !ids.has(source)) errors[`${prefix}.sourceComponentId`] = 'Select an existing component.';
    if (target && !ids.has(target)) errors[`${prefix}.targetComponentId`] = 'Select an existing component.';
    if (source && source === target) errors[`${prefix}.targetComponentId`] = 'A component cannot depend on itself.';
    const pair = `${source}\u0000${target}`;
    if (pairs.has(pair)) errors[prefix] = 'This dependency is already listed.';
    pairs.add(pair);
    result.push({
      sourceComponentId: source,
      targetComponentId: target,
      description: text(raw, 'description', `${prefix}.description`, 500, errors)
    });
  });
  return result;
}

function validateMahRequirementsV2(value: unknown): MahValidationResult {
  const errors: Record<string, string> = {};
  if (!isRecord(value)) return { errors: { requirements: 'Requirements are required.' } };
  const legacy = value.deploymentMethod === undefined && Array.isArray(value.components);
  if (!legacy && value.schemaVersion !== 2) errors['requirements.schemaVersion'] = 'schemaVersion must be 2.';
  const deploymentMethod = legacy ? 'images' : enumValue(value, 'deploymentMethod', 'requirements.deploymentMethod', ['helm', 'images'] as const, errors);
  const application = validateApplication(value.application, 'requirements.application', errors, legacy);
  const operationalInput = isRecord(value.operationalRequirements) ? value.operationalRequirements : {};
  if (!legacy && !isRecord(value.operationalRequirements)) errors['requirements.operationalRequirements'] = 'Operational requirements are required.';
  const backup = enumValue(operationalInput, 'backupRequirement', 'requirements.operationalRequirements.backupRequirement', MAH_BACKUP_REQUIREMENTS, errors, !legacy);
  const operationalRequirements = {
    backupRequirement: (backup || 'Need guidance') as MahBackupRequirement,
    additionalRequirements: text(operationalInput, 'additionalRequirements', 'requirements.operationalRequirements.additionalRequirements', 5000, errors)
  };

  const helm = deploymentMethod === 'helm' ? validateHelm(value.helm, 'requirements.helm', errors) : null;
  const rawComponents = value.components;
  const components: MahComponent[] = [];
  if (deploymentMethod === 'images') {
    if (!Array.isArray(rawComponents) || rawComponents.length === 0) errors['requirements.components'] = 'At least one component is required.';
    else if (rawComponents.length > MAX_COMPONENTS) errors['requirements.components'] = `No more than ${MAX_COMPONENTS} components are allowed.`;
    else rawComponents.forEach((raw, index) => {
      const component = validateComponent(raw, index, errors, legacy);
      if (component) components.push(component);
    });
  } else if (rawComponents !== undefined && (!Array.isArray(rawComponents) || rawComponents.length > 0)) {
    errors['requirements.components'] = 'Helm submissions must not include image components.';
  }

  const ids = new Set<string>();
  components.forEach((component, index) => {
    if (ids.has(component.id)) errors[`requirements.components.${index}.id`] = 'Component IDs must be unique within a submission.';
    ids.add(component.id);
  });
  const dependencies = deploymentMethod === 'images' && !legacy ? validateDependencies(value.dependencies, ids, errors) : [];
  components.forEach((component, index) => {
    component.dependencyComponentIds.forEach((id, dependencyIndex) => {
      if (!ids.has(id)) errors[`requirements.components.${index}.dependencyComponentIds.${dependencyIndex}`] = 'Select an existing component.';
      if (id === component.id) errors[`requirements.components.${index}.dependencyComponentIds.${dependencyIndex}`] = 'A component cannot depend on itself.';
    });
    if (PRIVATE_BY_DEFAULT_TYPES.includes(component.componentType) && component.publiclyAccessible) {
      // It is permitted as a review request; the warning is intentionally retained in the structured document.
    }
  });

  if (Object.keys(errors).length > 0) return { errors };
  return {
    requirements: {
      schemaVersion: 2,
      deploymentMethod: deploymentMethod as 'helm' | 'images',
      application,
      helm,
      components,
      dependencies,
      operationalRequirements
    },
    errors
  };
}

function nonNegativeNumber(
  value: unknown, path: string, errors: Record<string, string>, required: boolean
): number | null {
  if (value === undefined || value === null || value === '') {
    if (required) errors[path] = 'A non-negative number is required.';
    return null;
  }
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 1000000) {
    errors[path] = 'Enter a non-negative number.';
    return null;
  }
  if (Math.round(value * 1000) !== value * 1000) errors[path] = 'Use no more than three decimal places.';
  return value;
}

function optionalPositiveResource(value: unknown, path: string, errors: Record<string, string>): number | null {
  if (value === undefined || value === null || value === '') return null;
  const result = positiveNumber(value, path, errors);
  if (result !== null && Math.round(result * 1000) !== result * 1000) errors[path] = 'Use no more than three decimal places.';
  return result;
}

function validateMahRequirementsV3(value: Record<string, unknown>): MahValidationResult {
  const errors: Record<string, string> = {};
  const deploymentMethod = enumValue(value, 'deploymentMethod', 'requirements.deploymentMethod', ['helm', 'images'] as const, errors);
  const applicationInput = isRecord(value.application) ? value.application : {};
  if (!isRecord(value.application)) errors['requirements.application'] = 'Application details are required.';
  const environment = enumValue(applicationInput, 'environment', 'requirements.application.environment', MAH_ENVIRONMENTS, errors);
  const application = {
    name: text(applicationInput, 'name', 'requirements.application.name', 200, errors, true),
    description: text(applicationInput, 'description', 'requirements.application.description', 5000, errors, true),
    environment: (environment || 'Production') as MahEnvironment
  };
  const artifactReference = text(value, 'artifactReference', 'requirements.artifactReference', 1000, errors);
  if (artifactReference && SECRET_VALUE_PATTERN.test(artifactReference)) {
    errors['requirements.artifactReference'] = 'Do not include registry credentials or secret values.';
  }
  if (typeof value.resourceAssessmentRequested !== 'boolean') {
    errors['requirements.resourceAssessmentRequested'] = 'resourceAssessmentRequested must be true or false.';
  }
  const resourceAssessmentRequested = value.resourceAssessmentRequested === true;

  let helm: MahRequirementsV3['helm'] = null;
  const components: MahResourceComponent[] = [];
  if (deploymentMethod === 'helm') {
    const input = isRecord(value.helm) ? value.helm : {};
    if (!isRecord(value.helm)) errors['requirements.helm'] = 'Helm chart details are required.';
    const chartReference = text(input, 'chartReference', 'requirements.helm.chartReference', 1000, errors, true);
    if (chartReference && SECRET_VALUE_PATTERN.test(chartReference)) {
      errors['requirements.helm.chartReference'] = 'Do not include credentials or secret values.';
    }
    helm = {
      chartReference,
      estimatedTotalVcpu: optionalPositiveResource(input.estimatedTotalVcpu, 'requirements.helm.estimatedTotalVcpu', errors),
      estimatedTotalMemoryGiB: optionalPositiveResource(input.estimatedTotalMemoryGiB, 'requirements.helm.estimatedTotalMemoryGiB', errors),
      estimatedTotalStorageGiB: nonNegativeNumber(input.estimatedTotalStorageGiB, 'requirements.helm.estimatedTotalStorageGiB', errors, false)
    };
    if (value.components !== undefined && (!Array.isArray(value.components) || value.components.length > 0)) {
      errors['requirements.components'] = 'Helm submissions must not include image components.';
    }
  } else if (deploymentMethod === 'images') {
    if (!Array.isArray(value.components) || value.components.length === 0) {
      errors['requirements.components'] = 'At least one component is required.';
    } else if (value.components.length > MAX_COMPONENTS) {
      errors['requirements.components'] = `No more than ${MAX_COMPONENTS} components are allowed.`;
    } else {
      value.components.forEach((raw, index) => {
        const prefix = `requirements.components.${index}`;
        if (!isRecord(raw)) {
          errors[prefix] = 'Component must be an object.';
          return;
        }
        const componentType = enumValue(raw, 'componentType', `${prefix}.componentType`, MAH_RESOURCE_COMPONENT_TYPES, errors);
        const runtimeCategory = enumValue(raw, 'runtimeCategory', `${prefix}.runtimeCategory`, ['continuous', 'one-time-job'] as const, errors);
        const image = text(raw, 'containerImage', `${prefix}.containerImage`, 1000, errors);
        if (image && (!/^[A-Za-z0-9][A-Za-z0-9._/-]*(?::[A-Za-z0-9_][A-Za-z0-9._-]{0,127}|@sha256:[a-fA-F0-9]{64})?$/.test(image) || image.includes('://'))) {
          errors[`${prefix}.containerImage`] = 'Enter an image reference without a URL scheme or credentials.';
        }
        const instanceCount = positiveNumber(raw.instanceCount, `${prefix}.instanceCount`, errors);
        if (instanceCount !== null && !Number.isSafeInteger(instanceCount)) errors[`${prefix}.instanceCount`] = 'Instance count must be a positive whole number.';
        const requireCompute = !resourceAssessmentRequested;
        const vcpuPerInstance = requireCompute
          ? positiveNumber(raw.vcpuPerInstance, `${prefix}.vcpuPerInstance`, errors)
          : optionalPositiveResource(raw.vcpuPerInstance, `${prefix}.vcpuPerInstance`, errors);
        const memoryGiBPerInstance = requireCompute
          ? positiveNumber(raw.memoryGiBPerInstance, `${prefix}.memoryGiBPerInstance`, errors)
          : optionalPositiveResource(raw.memoryGiBPerInstance, `${prefix}.memoryGiBPerInstance`, errors);
        if (vcpuPerInstance !== null && Math.round(vcpuPerInstance * 1000) !== vcpuPerInstance * 1000) {
          errors[`${prefix}.vcpuPerInstance`] = 'Use no more than three decimal places.';
        }
        if (memoryGiBPerInstance !== null && Math.round(memoryGiBPerInstance * 1000) !== memoryGiBPerInstance * 1000) {
          errors[`${prefix}.memoryGiBPerInstance`] = 'Use no more than three decimal places.';
        }
        const persistentStorageGiB = nonNegativeNumber(raw.persistentStorageGiB, `${prefix}.persistentStorageGiB`, errors, true);
        components.push({
          id: text(raw, 'id', `${prefix}.id`, 200, errors, true),
          name: text(raw, 'name', `${prefix}.name`, 255, errors, true),
          componentType: (componentType || 'Other') as MahComponentType,
          customComponentType: componentType === 'Other'
            ? text(raw, 'customComponentType', `${prefix}.customComponentType`, 255, errors, true)
            : null,
          containerImage: image,
          runtimeCategory: (runtimeCategory || 'continuous') as MahRuntimeCategory,
          instanceCount: instanceCount ?? 1,
          vcpuPerInstance,
          memoryGiBPerInstance,
          persistentStorageGiB: persistentStorageGiB ?? 0
        });
      });
    }
    if (value.helm !== undefined && value.helm !== null) errors['requirements.helm'] = 'Image submissions must not include Helm details.';
  }

  const ids = new Set<string>();
  components.forEach((component, index) => {
    if (ids.has(component.id)) errors[`requirements.components.${index}.id`] = 'Component IDs must be unique within a submission.';
    ids.add(component.id);
  });
  if (Object.keys(errors).length) return { errors };

  // Submitted monetary values are deliberately ignored. The API always stores
  // this freshly calculated server-side snapshot.
  const quotation = calculateMahQuote({
    deploymentMethod: deploymentMethod as 'helm' | 'images',
    components,
    resourceAssessmentRequested,
    helmEstimates: helm ? {
      totalVcpu: helm.estimatedTotalVcpu,
      totalMemoryGiB: helm.estimatedTotalMemoryGiB,
      totalStorageGiB: helm.estimatedTotalStorageGiB
    } : null
  });
  return {
    requirements: {
      schemaVersion: 3,
      deploymentMethod: deploymentMethod as 'helm' | 'images',
      application,
      artifactReference,
      resourceAssessmentRequested,
      helm,
      components,
      quotation
    },
    errors
  };
}

export function validateMahRequirements(value: MahRequirementsV2): MahValidationResult<MahRequirementsV2>;
export function validateMahRequirements(value: MahRequirementsV3): MahValidationResult<MahRequirementsV3>;
export function validateMahRequirements(value: unknown): MahValidationResult;
export function validateMahRequirements(value: unknown): MahValidationResult {
  if (isRecord(value) && value.schemaVersion === 3) return validateMahRequirementsV3(value);
  return validateMahRequirementsV2(value);
}

export function isPrivateByDefaultComponent(type: MahComponentType): boolean {
  return PRIVATE_BY_DEFAULT_TYPES.includes(type);
}

export function containsPotentialSecret(value: string): boolean {
  return SECRET_VALUE_PATTERN.test(value);
}
