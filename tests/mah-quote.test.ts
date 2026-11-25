import { describe, expect, it } from 'vitest';
import { calculateMahQuote, formatEurCents, type MahQuoteComponent } from '../lib/mah-quote';
import { validateMahRequirements, type MahRequirementsV3 } from '../lib/managed-application-hosting';
import { mapManagedApplicationHostingProject } from '../lib/dolibarr/project-extra-fields';

const component = (overrides: Partial<MahQuoteComponent> = {}): MahQuoteComponent => ({
  runtimeCategory: 'continuous', instanceCount: 1, vcpuPerInstance: 0.5,
  memoryGiBPerInstance: 1, persistentStorageGiB: 10, ...overrides
});

const v3 = (components: MahRequirementsV3['components'], assessment = false) => ({
  schemaVersion: 3 as const,
  deploymentMethod: 'images' as const,
  application: { name: 'Plane', description: 'Project management platform', environment: 'Production' as const },
  artifactReference: '', resourceAssessmentRequested: assessment, helm: null,
  components
});

const resourceComponent = (id: string, overrides: Partial<MahRequirementsV3['components'][number]> = {}): MahRequirementsV3['components'][number] => ({
  id, name: id, componentType: 'API / Backend', customComponentType: null, containerImage: '',
  runtimeCategory: 'continuous', instanceCount: 1, vcpuPerInstance: 0.5,
  memoryGiBPerInstance: 1, persistentStorageGiB: 0, ...overrides
});

describe('MAH resource quotation', () => {
  it('prices the €3 baseline configuration in integer cents', () => {
    const quote = calculateMahQuote({ deploymentMethod: 'images', components: [component()] });
    expect(quote).toMatchObject({
      monthlyCpuChargeCents: 100, monthlyMemoryChargeCents: 100,
      monthlyLogicalSsdChargeCents: 100, estimatedMonthlySubtotalCents: 300
    });
  });

  it('calculates a representative Plane inventory', () => {
    const quote = calculateMahQuote({ deploymentMethod: 'images', components: [
      component({ instanceCount: 2, persistentStorageGiB: 0 }),
      component({ vcpuPerInstance: 1, memoryGiBPerInstance: 2, persistentStorageGiB: 0 }),
      component({ persistentStorageGiB: 0 }),
      component({ vcpuPerInstance: 1, memoryGiBPerInstance: 2, persistentStorageGiB: 50 }),
      component({ vcpuPerInstance: 0.25, memoryGiBPerInstance: 0.5, persistentStorageGiB: 5 }),
      component({ runtimeCategory: 'one-time-job', vcpuPerInstance: 2, memoryGiBPerInstance: 4, persistentStorageGiB: 0 })
    ] });
    expect(quote).toMatchObject({
      totalContinuousVcpu: 3.75, totalContinuousMemoryGiB: 7.5,
      temporaryJobVcpu: 2, temporaryJobMemoryGiB: 4,
      totalLogicalPersistentSsdGiB: 55, estimatedMonthlySubtotalCents: 2050
    });
  });

  it('excludes one-time Job compute but keeps its persistent storage recurring', () => {
    const quote = calculateMahQuote({ deploymentMethod: 'images', components: [
      component({ runtimeCategory: 'one-time-job', instanceCount: 3, vcpuPerInstance: 2, memoryGiBPerInstance: 4, persistentStorageGiB: 20 })
    ] });
    expect(quote).toMatchObject({
      totalContinuousVcpu: 0, totalContinuousMemoryGiB: 0,
      temporaryJobVcpu: 6, temporaryJobMemoryGiB: 12,
      monthlyCpuChargeCents: 0, monthlyMemoryChargeCents: 0,
      monthlyLogicalSsdChargeCents: 200, estimatedMonthlySubtotalCents: 300
    });
  });

  it('multiplies application compute by instance count without multiplying aggregate storage', () => {
    const quote = calculateMahQuote({ deploymentMethod: 'images', components: [
      component({ instanceCount: 3, vcpuPerInstance: 0.5, memoryGiBPerInstance: 2, persistentStorageGiB: 20 }),
      component({ instanceCount: 2, persistentStorageGiB: 10 })
    ] });
    expect(quote.totalContinuousVcpu).toBe(2.5);
    expect(quote.totalContinuousMemoryGiB).toBe(8);
    expect(quote.totalLogicalPersistentSsdGiB).toBe(30);
  });

  it('marks incomplete resources for review and supports zero persistent storage', () => {
    const incomplete = calculateMahQuote({ deploymentMethod: 'images', resourceAssessmentRequested: true, components: [component({ vcpuPerInstance: null, persistentStorageGiB: 0 })] });
    expect(incomplete.status).toBe('manual-review');
    expect(incomplete.estimatedMonthlySubtotalCents).toBeNull();
    const complete = calculateMahQuote({ deploymentMethod: 'images', components: [component({ persistentStorageGiB: 0 })] });
    expect(complete.totalLogicalPersistentSsdGiB).toBe(0);
  });

  it('formats EUR consistently and includes two storage replicas without double billing', () => {
    expect(formatEurCents(2050)).toBe('€20.50');
    const quote = calculateMahQuote({ deploymentMethod: 'images', components: [component({ persistentStorageGiB: 25 })] });
    expect(quote.includedStorageReplicas).toBe(2);
    expect(quote.totalLogicalPersistentSsdGiB).toBe(25);
    expect(quote.monthlyLogicalSsdChargeCents).toBe(250);
  });
});

describe('MAH schema v3 validation and persistence', () => {
  it.each([
    [{ vcpuPerInstance: -1 }, 'requirements.components.0.vcpuPerInstance'],
    [{ memoryGiBPerInstance: 0 }, 'requirements.components.0.memoryGiBPerInstance'],
    [{ persistentStorageGiB: -1 }, 'requirements.components.0.persistentStorageGiB']
  ])('rejects invalid resource quantities', (override, path) => {
    expect(validateMahRequirements(v3([resourceComponent('api', override)])).errors[path]).toBeTruthy();
  });

  it('recalculates and stores the quote snapshot instead of trusting submitted money', () => {
    const result = validateMahRequirements({
      ...v3([resourceComponent('api', { instanceCount: 2, persistentStorageGiB: 10 })]),
      quotation: { estimatedMonthlySubtotalCents: 1, tariffVersion: 'customer-value' }
    });
    expect(result.errors).toEqual({});
    expect(result.requirements?.schemaVersion).toBe(3);
    if (result.requirements?.schemaVersion !== 3) throw new Error('Expected schema v3.');
    expect(result.requirements.quotation.estimatedMonthlySubtotalCents).toBe(500);
    expect(result.requirements.quotation.tariffVersion).not.toBe('customer-value');
  });

  it('maps recurring totals with replicas and preserves the complete inventory snapshot', () => {
    const validated = validateMahRequirements(v3([
      resourceComponent('api', { instanceCount: 3, vcpuPerInstance: 0.5, memoryGiBPerInstance: 2, persistentStorageGiB: 20 }),
      resourceComponent('job', { runtimeCategory: 'one-time-job', instanceCount: 2, vcpuPerInstance: 4, memoryGiBPerInstance: 8, persistentStorageGiB: 5 })
    ])).requirements!;
    const fields = mapManagedApplicationHostingProject(validated, '550e8400-e29b-41d4-a716-446655440000');
    expect(fields).toMatchObject({
      options_component_count: 2, options_total_requested_cpu: 1.5,
      options_total_requested_memory_gb: 6, options_total_requested_storage_gb: 25
    });
    expect(JSON.parse(String(fields.options_workload_definition_json))).toEqual(validated);
  });
});
