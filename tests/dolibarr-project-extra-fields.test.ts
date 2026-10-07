import { describe, expect, it, vi } from 'vitest';
import {
  buildDolibarrProjectExtraFields,
  mapDeploymentType,
  mapRequiredFeaturesForDolibarr
} from '../lib/dolibarr/project-extra-fields';

const submissionId = '550e8400-e29b-41d4-a716-446655440000';

describe('Managed Business Applications Dolibarr extra fields', () => {
  it('maps the exact real submission into supported project extra fields', () => {
    const fields = buildDolibarrProjectExtraFields(
      {
        businessType: 'Small business',
        intendedApplication: 'EspoCRM',
        requiredFeatures: [
          'Customer / lead management',
          'Sales pipeline',
          'Invoices / billing',
          'Customer support',
          'Email integration'
        ],
        existingApplication: 'No, starting fresh',
        users: '',
        concurrentUsers: '',
        accessScope: 'Multiple countries',
        accessCountries: 'United Arab Emirates',
        workingHours: 'Standard business hours',
        dataVolume: '50 - 100 GB',
        migrationRequired: 'Not sure',
        migrationDataSize: '',
        migrationNotes: '',
        fileStorage: 'No significant file storage',
        regulatedInfo: 'Possibly',
        domainChoice: 'Use our existing domain',
        domainName: ' crm.tinkle.com ',
        administrators: '1',
        sso: 'Required',
        backupRetention: 'Basic protection',
        recoveryExpectation: 'Standard recovery',
        onboarding: 'Standard onboarding assistance',
        supportLevel: 'Standard support',
        launchDate: '',
        noFixedLaunchDate: true
      },
      submissionId
    );

    expect(fields).toEqual({
      options_service_type: 'managed_business_applications',
      options_submission_id: submissionId,
      options_lead_source: 'website',
      options_provisioning_status: 'requirements_review',
      options_application: 'espocrm',
      options_business_type: 'small',
      options_deployment_type: 'new',
      options_data_volume: '50_100',
      options_file_storage: 'minimal',
      options_required_features: 'customer_management,sales_pipeline,billing,customer_support,email_integration',
      options_migration_required: 'unknown',
      options_access_scope: 'multiple_countries',
      options_primary_country: 'United Arab Emirates',
      options_working_hours: 'standard',
      options_custom_domain_required: 'yes',
      options_customer_hostname: 'crm.tinkle.com',
      options_sso_required: 'yes',
      options_regulated_data: 'possibly',
      options_backup_plan: 'basic',
      options_recovery_expectation: 'standard'
    });
    expect(fields).not.toHaveProperty('options_expected_users');
    expect(fields).not.toHaveProperty('options_concurrent_users');
    expect(fields).not.toHaveProperty('options_existing_application');
    expect(fields).not.toHaveProperty('options_administrators');
    expect(fields).not.toHaveProperty('options_cluster');
  });

  it('derives new, migration, and existing deployments without inventing uncertain values', () => {
    expect(mapDeploymentType({ existingApplication: 'No, starting fresh' })).toBe('new');
    expect(
      mapDeploymentType({
        existingApplication: 'Yes, currently using another application',
        currentApplication: 'Legacy CRM',
        migrationRequired: 'Yes'
      })
    ).toBe('migration');
    expect(
      mapDeploymentType({
        existingApplication: 'Yes, using the same application elsewhere',
        currentApplication: 'Dolibarr',
        migrationRequired: 'No'
      })
    ).toBe('existing');
    expect(
      mapDeploymentType({
        existingApplication: 'Not sure',
        migrationRequired: 'Not sure'
      })
    ).toBeUndefined();
  });

  it('serializes supported multi-choice features once in stable order', () => {
    expect(
      mapRequiredFeaturesForDolibarr([
        ' Sales pipeline ',
        'sales PIPELINE',
        '',
        'Workflow Automation',
        'Unsupported feature',
        'API / Integrations',
        'Reports / dashboards'
      ])
    ).toBe('sales_pipeline,automation,api,reporting');
  });

  it('parses positive integers, tolerates dash/case spacing, and omits invalid optional values', () => {
    const warn = vi.fn();
    const fields = buildDolibarrProjectExtraFields(
      {
        users: ' 25 ',
        concurrentUsers: 7,
        users12m: 'not a number',
        dataVolume: ' 50–100 gb ',
        intendedApplication: 'Unknown CRM',
        domainName: 'https://invalid.example',
        requiredFeatures: ['Reporting', 'Reporting', 'Unknown feature']
      },
      submissionId,
      warn
    );

    expect(fields.options_expected_users).toBe(25);
    expect(fields.options_concurrent_users).toBe(7);
    expect(fields.options_data_volume).toBe('50_100');
    expect(fields.options_required_features).toBe('reporting');
    expect(fields).not.toHaveProperty('options_users_12m');
    expect(fields).not.toHaveProperty('options_application');
    expect(fields).not.toHaveProperty('options_customer_hostname');
    expect(warn).toHaveBeenCalled();
  });

  it('requires the website submission id to be a UUID', () => {
    expect(() => buildDolibarrProjectExtraFields({}, 'not-a-uuid')).toThrow(/valid UUID/);
  });
});
