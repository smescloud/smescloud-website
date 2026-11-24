import { describe, expect, it } from 'vitest';
import { validateServiceRequirements } from '../lib/enquiry-validation';

const baseComponent = {
  id: 'api-1', name: 'API', componentType: 'Web Service', customComponentType: null,
  containerImage: 'ghcr.io/acme/api:latest', port: 8080, replicas: 1,
  cpu: 0.5, memory: 2, storage: { value: 5, unit: 'GB' }, publiclyAccessible: false
};

describe('service requirement validation', () => {
  it('normalizes a valid hosting component without rounding decimals', () => {
    const result = validateServiceRequirements('managed-application-hosting', { components: [baseComponent] });
    expect(result.errors).toEqual({});
    expect(result.requirements).toMatchObject({
      schemaVersion: 2,
      deploymentMethod: 'images',
      components: [{ id: 'api-1', cpuRequest: 0.5, memoryRequestGiB: 2, port: 8080 }]
    });
  });

  it.each([
    ['port', { port: 0 }],
    ['replicas', { replicas: 1.5 }],
    ['cpu', { cpu: 0 }],
    ['memory', { memory: '2' }],
    ['storage.unit', { storage: { value: 5, unit: 'PB' } }],
    ['publiclyAccessible', { publiclyAccessible: 'false' }]
  ])('rejects an invalid hosting %s', (_field, change) => {
    const result = validateServiceRequirements('managed-application-hosting', {
      components: [{ ...baseComponent, ...change }]
    });
    expect(Object.keys(result.errors).length).toBeGreaterThan(0);
  });

  it('rejects duplicate component source IDs within one project request', () => {
    const result = validateServiceRequirements('managed-application-hosting', {
      components: [baseComponent, { ...baseComponent, name: 'Second API' }]
    });
    expect(result.errors['requirements.components.1.id']).toBeTruthy();
  });

  it('rejects unsupported namespace enums and string booleans', () => {
    const result = validateServiceRequirements('managed-kubernetes-namespace', {
      cpu: '8 vCPU', memory: '2 GB', persistentStorage: '20 GB', accessMode: 'Managed GitOps',
      backup: 'false', https: false, highAvailability: false
    });
    expect(result.errors['requirements.cpu']).toBeTruthy();
    expect(result.errors['requirements.backup']).toBeTruthy();
  });

  it('rejects arbitrary browser-supplied values rather than passing them through', () => {
    const result = validateServiceRequirements('managed-business-applications', {
      fileStorage: 'options_cluster', requiredFeatures: ['options_api_key']
    });
    expect(result.errors['requirements.fileStorage']).toBeTruthy();
    expect(result.errors['requirements.requiredFeatures']).toBeTruthy();
  });
});
