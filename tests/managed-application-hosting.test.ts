import { describe, expect, it } from 'vitest';
import { validateMahRequirements, type MahRequirementsV2 } from '../lib/managed-application-hosting';

const application = {
  name: 'Acme Platform', description: 'Customer portal', category: 'SaaS', environment: 'Production' as const,
  expectedUsers: '100 concurrent', preferredDomain: 'app.acme.example', externalDependencies: 'Email API'
};
const operationalRequirements = { backupRequirement: 'Required' as const, additionalRequirements: 'Review for HA' };
const helmBase: MahRequirementsV2 = {
  schemaVersion: 2, deploymentMethod: 'helm', application, components: [], dependencies: [], operationalRequirements,
  helm: {
    sourceType: 'https', repositoryUrl: 'https://helm.plane.so/', ociReference: '', chartName: 'plane-ce',
    chartVersion: '1.2.3', applicationVersion: '', documentationUrl: 'https://docs.example.com/plane',
    valuesFileReferenceUrl: '', configurationNotes: 'Enable the web service', secretReferences: ['smtp-credentials'],
    persistentStorage: '100 GiB for uploads', ingressTlsExpectations: 'TLS for app.acme.example',
    externalDataDependencies: 'Managed PostgreSQL'
  }
};

function component(id: string, componentType: MahRequirementsV2['components'][number]['componentType'], port: number | null) {
  return {
    id, name: id, componentType, customComponentType: null, containerImage: `ghcr.io/acme/${id}:1.2.3`,
    command: '', arguments: '', replicas: 1, cpuRequest: 0.5, cpuLimit: 1,
    memoryRequestGiB: 1, memoryLimitGiB: 2, port, protocol: port ? 'TCP' as const : null,
    storage: null, readinessEndpoint: '', livenessEndpoint: '', environmentVariables: [{ name: 'LOG_LEVEL', value: 'info' }],
    secretReferences: ['app-secrets'], publiclyAccessible: false, publicHostname: '', publicPath: '',
    dependencyComponentIds: [], schedule: '', initializationNotes: ''
  };
}

describe('MAH v2 requirements', () => {
  it('accepts a valid HTTPS Helm chart submission', () => {
    const result = validateMahRequirements(helmBase);
    expect(result.errors).toEqual({});
    expect(result.requirements?.helm).toMatchObject({ repositoryUrl: 'https://helm.plane.so/', chartName: 'plane-ce', chartVersion: '1.2.3' });
    expect(result.requirements?.components).toEqual([]);
  });

  it('accepts a valid OCI Helm chart submission', () => {
    const result = validateMahRequirements({ ...helmBase, helm: { ...helmBase.helm!, sourceType: 'oci', repositoryUrl: '', chartName: '', ociReference: 'oci://ghcr.io/acme/charts/platform' } });
    expect(result.errors).toEqual({});
    expect(result.requirements?.helm?.ociReference).toBe('oci://ghcr.io/acme/charts/platform');
  });

  it.each([
    [{ ...helmBase.helm!, chartVersion: '' }, 'requirements.helm.chartVersion'],
    [{ ...helmBase.helm!, chartVersion: 'latest' }, 'requirements.helm.chartVersion'],
    [{ ...helmBase.helm!, repositoryUrl: 'https://user:password@example.com/charts' }, 'requirements.helm.repositoryUrl'],
    [{ ...helmBase.helm!, sourceType: 'oci', repositoryUrl: '', chartName: '', ociReference: 'https://ghcr.io/acme/chart' }, 'requirements.helm.ociReference']
  ])('rejects an invalid Helm source or version', (helm, expectedError) => {
    expect(validateMahRequirements({ ...helmBase, helm }).errors[expectedError]).toBeTruthy();
  });

  it('accepts a realistic multi-component image deployment, including workers with no ports', () => {
    const components = [
      component('frontend', 'Web Frontend', 3000), component('api', 'API / Backend', 8080),
      component('worker', 'Worker', null), component('postgres', 'Database', 5432), component('rabbitmq', 'Message Queue', 5672)
    ];
    const cron = { ...component('nightly', 'Scheduled Worker / CronJob', null), schedule: '0 2 * * *' };
    const result = validateMahRequirements({
      schemaVersion: 2, deploymentMethod: 'images', application, helm: null,
      components: [...components, cron],
      dependencies: [
        { sourceComponentId: 'frontend', targetComponentId: 'api', description: '' },
        { sourceComponentId: 'api', targetComponentId: 'postgres', description: 'Primary database' },
        { sourceComponentId: 'worker', targetComponentId: 'rabbitmq', description: 'Consumes jobs' }
      ], operationalRequirements
    });
    expect(result.errors).toEqual({});
    expect(result.requirements?.components.find((item) => item.id === 'worker')?.port).toBeNull();
    expect(result.requirements?.components.find((item) => item.id === 'nightly')?.schedule).toBe('0 2 * * *');
  });

  it('rejects invalid dependency references and request/limit ordering', () => {
    const api = { ...component('api', 'API / Backend', 8080), cpuLimit: 0.25, memoryLimitGiB: 0.5 };
    const result = validateMahRequirements({
      schemaVersion: 2, deploymentMethod: 'images', application, helm: null, components: [api],
      dependencies: [{ sourceComponentId: 'api', targetComponentId: 'missing', description: '' }], operationalRequirements
    });
    expect(result.errors['requirements.components.0.cpuLimit']).toBeTruthy();
    expect(result.errors['requirements.components.0.memoryLimitGiB']).toBeTruthy();
    expect(result.errors['requirements.dependencies.0.targetComponentId']).toBeTruthy();
  });

  it('rejects secret values but safely ignores unrelated unexpected fields', () => {
    const payload = { ...helmBase, unexpected: 'ignored', helm: { ...helmBase.helm!, configurationNotes: 'password=do-not-store' } };
    expect(validateMahRequirements(payload).errors['requirements.helm.configurationNotes']).toMatch(/Do not submit/);
    const safe = validateMahRequirements({ ...helmBase, unexpected: 'ignored' });
    expect(safe.errors).toEqual({});
    expect(safe.requirements).not.toHaveProperty('unexpected');
  });
});
