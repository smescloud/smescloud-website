import { describe, expect, it, vi } from 'vitest';
import {
  buildDolibarrProjectExtraFields,
  mapDeploymentType,
  mapManagedApplicationHostingComponent,
  mapManagedApplicationHostingProject,
  mapManagedKubernetesNamespaceRequirements,
  mapRequiredFeaturesForDolibarr,
  storageToGb,
  type ManagedHostingComponent
} from '../lib/dolibarr/project-extra-fields';
import type { MahRequirementsV2 } from '../lib/managed-application-hosting';

const submissionId = '550e8400-e29b-41d4-a716-446655440000';

describe('Managed Business Applications Dolibarr extra fields', () => {
  it('maps the required MBA fields to their configured stable values', () => {
    const fields = buildDolibarrProjectExtraFields({
      businessType: 'Small business', intendedApplication: 'EspoCRM',
      existingApplication: 'Yes, currently using another application', currentApplication: 'Spreadsheets',
      users: '10', concurrentUsers: '5', administrators: '2',
      requiredFeatures: ['Customer / lead management', 'Email integration'],
      fileStorage: 'Less than 10 GB', migrationRequired: 'No', accessScope: 'Multiple countries',
      workingHours: 'Standard business hours', dataVolume: '10 - 50 GB', regulatedInfo: 'Possibly',
      sso: 'Required', backupRetention: '7 days', recoveryExpectation: 'Standard recovery',
      onboarding: 'Self-service guidance', supportLevel: 'Standard support',
      launchDate: '2026-10-15', noFixedLaunchDate: false
    }, submissionId);

    expect(fields).toMatchObject({
      options_service_type: 'managed_business_applications', options_submission_id: submissionId,
      options_lead_source: 'website', options_provisioning_status: 'requirements_review',
      options_application: 'espocrm', options_business_type: 'small', options_deployment_type: 'existing',
      options_expected_users: 10, options_concurrent_users: 5, options_administrators: '2',
      options_required_features: 'customer_management,email_integration', options_file_storage: 'lt10',
      options_migration_required: 'no', options_existing_application: 'Spreadsheets',
      options_access_scope: 'multiple_countries', options_working_hours: 'standard', options_data_volume: '10_50',
      options_regulated_data: 'possibly', options_sso_required: 'yes', options_backup_retention_days: 7,
      options_recovery_expectation: 'standard', options_onboarding_plan: 'self_service',
      options_support_plan: 'standard', options_target_launch_date: '2026-10-15', options_launch_date_status: 'fixed'
    });
    expect(fields).not.toHaveProperty('options_backup_plan');
    expect(fields).not.toHaveProperty('options_cluster');
  });

  it('sets no-fixed-date state without inventing a date', () => {
    const fields = buildDolibarrProjectExtraFields({ launchDate: '2026-10-15', noFixedLaunchDate: true }, submissionId);
    expect(fields.options_target_launch_date).toBeNull();
    expect(fields.options_launch_date_status).toBe('no_fixed_date');
  });

  it('never carries a hostname from one submission into another', () => {
    const first = buildDolibarrProjectExtraFields({ domainChoice: 'Use our existing domain', domainName: 'crm.tinkle.com' }, submissionId);
    const second = buildDolibarrProjectExtraFields({ domainChoice: 'Register/configure a new domain', domainName: '' }, '650e8400-e29b-41d4-a716-446655440000');
    const third = buildDolibarrProjectExtraFields({ domainChoice: 'Use SMEsCloud-provided domain initially', domainName: 'must-not-survive.example' }, '750e8400-e29b-41d4-a716-446655440000');
    expect(first.options_customer_hostname).toBe('crm.tinkle.com');
    expect(second.options_custom_domain_required).toBe('yes');
    expect(second.options_customer_hostname).toBeNull();
    expect(third.options_custom_domain_required).toBe('no');
    expect(third.options_customer_hostname).toBeNull();
  });

  it('derives new, migration, and existing deployments without inventing uncertain values', () => {
    expect(mapDeploymentType({ existingApplication: 'No, starting fresh' })).toBe('new');
    expect(mapDeploymentType({ existingApplication: 'Yes, currently using another application', currentApplication: 'Legacy CRM', migrationRequired: 'Yes' })).toBe('migration');
    expect(mapDeploymentType({ existingApplication: 'Yes, using the same application elsewhere', currentApplication: 'Dolibarr', migrationRequired: 'No' })).toBe('existing');
    expect(mapDeploymentType({ existingApplication: 'Not sure', migrationRequired: 'Not sure' })).toBeUndefined();
  });

  it('serializes supported multi-choice features once in stable order', () => {
    expect(mapRequiredFeaturesForDolibarr([' Sales pipeline ', 'sales PIPELINE', '', 'Workflow Automation', 'Unsupported feature', 'API / Integrations', 'Reports / dashboards'])).toBe('sales_pipeline,automation,api,reporting');
  });

  it('omits invalid optional values and emits warnings', () => {
    const warn = vi.fn();
    const fields = buildDolibarrProjectExtraFields({
      users: 'not a number', intendedApplication: 'Unknown CRM', domainChoice: 'Use our existing domain',
      domainName: 'https://invalid.example', requiredFeatures: ['Reporting', 'Unknown feature']
    }, submissionId, warn);
    expect(fields.options_required_features).toBe('reporting');
    expect(fields.options_customer_hostname).toBeNull();
    expect(fields).not.toHaveProperty('options_expected_users');
    expect(fields).not.toHaveProperty('options_application');
    expect(warn).toHaveBeenCalled();
  });

  it('requires a website submission UUID', () => {
    expect(() => buildDolibarrProjectExtraFields({}, 'not-a-uuid')).toThrow(/valid UUID/);
  });
});

describe('Managed Kubernetes Namespace Dolibarr extra fields', () => {
  it('maps all resource and true boolean fields', () => {
    const fields = mapManagedKubernetesNamespaceRequirements({
      cpu: '2 vCPU', memory: '2 GB', persistentStorage: '20 GB', accessMode: 'Managed GitOps',
      backup: true, https: true, highAvailability: true, domain: 'tinkle.com', persistentVolumeNotes: '',
      workloadNotes: '', availabilityRequirements: '', backupRequirements: ''
    }, submissionId);
    expect(fields).toMatchObject({
      options_service_type: 'managed_kubernetes_namespace', options_namespace_requested_cpu: '2',
      options_namespace_requested_memory_gb: '2', options_namespace_requested_storage_gb: '20',
      options_namespace_access_mode: 'managed_gitops', options_backup_requested: 1,
      options_https_requested: 1, options_high_availability_requested: 1,
      options_requested_domain: 'tinkle.com', options_provisioning_status: 'requirements_review',
      options_lead_source: 'website'
    });
    expect(fields).not.toHaveProperty('options_persistent_volume_notes');
  });

  it('preserves explicit false booleans as zero', () => {
    const fields = mapManagedKubernetesNamespaceRequirements({
      cpu: '1 vCPU', memory: '4 GB', persistentStorage: '50 GB', accessMode: 'Direct Kubernetes Access',
      backup: false, https: false, highAvailability: false
    }, submissionId);
    expect(fields.options_backup_requested).toBe(0);
    expect(fields.options_https_requested).toBe(0);
    expect(fields.options_high_availability_requested).toBe(0);
  });
});

describe('Managed Application Hosting Dolibarr extra fields', () => {
  const components: ManagedHostingComponent[] = [
    { id: 'api-1', name: 'API', componentType: 'Web Service', customComponentType: null, containerImage: 'ghcr.io/api', port: 8080, replicas: 1, cpu: 0.5, memory: 2, storage: { value: 5, unit: 'GB' }, publiclyAccessible: true },
    { id: 'database-1', name: 'Database', componentType: 'Database', customComponentType: null, containerImage: 'ghcr.io/database', port: 1443, replicas: 1, cpu: 0.5, memory: 2, storage: { value: 10, unit: 'GB' }, publiclyAccessible: false }
  ];

  it('calculates the project summary and preserves the original submission audit snapshot', () => {
    const fields = mapManagedApplicationHostingProject(components, submissionId);
    expect(fields).toMatchObject({
      options_service_type: 'managed_application_hosting', options_component_count: 2,
      options_total_requested_cpu: 1, options_total_requested_memory_gb: 4,
      options_total_requested_storage_gb: 15, options_public_component_count: 1
    });
    expect(JSON.parse(String(fields.options_workload_definition_json))).toEqual(components);
  });

  it('stores a complete Helm request without inventing component resources', () => {
    const requirements: MahRequirementsV2 = {
      schemaVersion: 2, deploymentMethod: 'helm',
      application: { name: 'Plane', description: '', category: 'Project management', environment: 'Production', expectedUsers: '50', preferredDomain: 'plane.example.com', externalDependencies: '' },
      helm: { sourceType: 'oci', repositoryUrl: '', ociReference: 'oci://ghcr.io/acme/charts/plane', chartName: '', chartVersion: '1.2.3', applicationVersion: '', documentationUrl: '', valuesFileReferenceUrl: '', configurationNotes: '', secretReferences: ['plane-secrets'], persistentStorage: '50 GiB', ingressTlsExpectations: 'TLS required', externalDataDependencies: 'PostgreSQL' },
      components: [], dependencies: [], operationalRequirements: { backupRequirement: 'Required', additionalRequirements: 'Review HA' }
    };
    const fields = mapManagedApplicationHostingProject(requirements, submissionId);
    expect(fields).toMatchObject({ options_component_count: 0, options_total_requested_cpu: 0, options_total_requested_memory_gb: 0 });
    expect(JSON.parse(String(fields.options_workload_definition_json))).toEqual(requirements);
  });

  it('maps requested task fields and leaves provisioning fields untouched', () => {
    const fields = mapManagedApplicationHostingComponent({
      id: 'component-123', name: 'API', componentType: 'Web Service', customComponentType: null,
      containerImage: 'ghcr.io/yourorg/api:latest', port: 8080, replicas: 1, cpu: 1, memory: 2,
      storage: { value: 10, unit: 'GB' }, publiclyAccessible: true
    });

    expect(fields).toMatchObject({
      options_component_source_id: 'component-123', options_component_type: 'web_service',
      options_container_image: 'ghcr.io/yourorg/api:latest', options_container_port: 8080,
      options_replicas: 1, options_component_requested_cpu: 1,
      options_component_requested_memory_gb: 2, options_component_requested_storage_value: 10,
      options_component_requested_storage_unit: 'gb', options_publicly_accessible: 1,
      options_component_status: 'requested'
    });
    expect(fields).not.toHaveProperty('options_kubernetes_workload_type');
    expect(fields).not.toHaveProperty('options_kubernetes_workload_name');
    expect(fields).not.toHaveProperty('options_kubernetes_service_name');
    expect(fields).not.toHaveProperty('options_kubernetes_namespace');
    expect(fields).not.toHaveProperty('options_deployed_image');
    expect(fields).not.toHaveProperty('options_ingress_hostname');
    expect(fields).not.toHaveProperty('options_deployment_date');
    expect(fields).not.toHaveProperty('options_last_sync_date');
    expect(fields).not.toHaveProperty('options_provisioning_notes');
  });

  it('maps a private component to zero with requested status', () => {
    const fields = mapManagedApplicationHostingComponent(components[1]);
    expect(fields.options_publicly_accessible).toBe(0);
    expect(fields.options_component_status).toBe('requested');
  });

  it('preserves the custom type for an Other component', () => {
    const fields = mapManagedApplicationHostingComponent({
      ...components[0], componentType: 'Other', customComponentType: 'Custom Engine'
    });
    expect(fields).toMatchObject({
      options_component_type: 'other', options_custom_component_type: 'Custom Engine',
      options_component_status: 'requested'
    });
  });

  it('omits requested storage fields when storage is null', () => {
    const fields = mapManagedApplicationHostingComponent({ ...components[0], storage: null });
    expect(fields.options_component_status).toBe('requested');
    expect(fields).not.toHaveProperty('options_component_requested_storage_value');
    expect(fields).not.toHaveProperty('options_component_requested_storage_unit');
  });

  it('does not map a fake port for a modern background worker', () => {
    const fields = mapManagedApplicationHostingComponent({
      id: 'worker-1', name: 'Worker', componentType: 'Worker', customComponentType: null,
      containerImage: 'ghcr.io/acme/worker:1.0.0', command: '', arguments: '', replicas: 2,
      cpuRequest: 0.25, cpuLimit: 0.5, memoryRequestGiB: 0.5, memoryLimitGiB: 1,
      port: null, protocol: null, storage: null, readinessEndpoint: '', livenessEndpoint: '',
      environmentVariables: [], secretReferences: ['worker-secrets'], publiclyAccessible: false,
      publicHostname: '', publicPath: '', dependencyComponentIds: [], schedule: '', initializationNotes: ''
    });
    expect(fields).not.toHaveProperty('options_container_port');
    expect(fields.options_component_requested_cpu).toBe(0.25);
  });

  it('converts MB and TB to GB using binary units', () => {
    expect(storageToGb({ value: 1024, unit: 'MB' })).toBe(1);
    expect(storageToGb({ value: 1, unit: 'TB' })).toBe(1024);
  });
});
