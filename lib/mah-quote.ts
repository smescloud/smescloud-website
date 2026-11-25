import { provisionalMahResourceTariff } from './pricing';

export type MahQuoteComponent = {
  runtimeCategory: 'continuous' | 'one-time-job';
  instanceCount: number;
  vcpuPerInstance: number | null;
  memoryGiBPerInstance: number | null;
  persistentStorageGiB: number;
};

export type MahQuoteSnapshot = {
  tariffVersion: string;
  currency: 'EUR';
  vatExclusive: true;
  status: 'estimated' | 'manual-review';
  totalContinuousVcpu: number;
  totalContinuousMemoryGiB: number;
  totalLogicalPersistentSsdGiB: number;
  temporaryJobVcpu: number;
  temporaryJobMemoryGiB: number;
  monthlyCpuChargeCents: number;
  monthlyMemoryChargeCents: number;
  monthlyLogicalSsdChargeCents: number;
  minimumMonthlyChargeCents: number;
  estimatedMonthlySubtotalCents: number | null;
  includedStorageReplicas: number;
  manualReviewReasons: string[];
};

type QuoteInput = {
  deploymentMethod: 'helm' | 'images';
  components?: MahQuoteComponent[];
  resourceAssessmentRequested?: boolean;
  helmEstimates?: { totalVcpu: number | null; totalMemoryGiB: number | null; totalStorageGiB: number | null } | null;
};

const SCALE = 1000;

function scaled(value: number): number {
  return Math.round(value * SCALE);
}

function unscaled(value: number): number {
  return value / SCALE;
}

function chargeCents(quantityScaled: number, rateCents: number): number {
  return Math.round((quantityScaled * rateCents) / SCALE);
}

/** Deterministic quote calculation: all monetary results are integer cents. */
export function calculateMahQuote(input: QuoteInput): MahQuoteSnapshot {
  const reasons: string[] = [];
  let continuousCpu = 0;
  let continuousMemory = 0;
  let storage = 0;
  let jobCpu = 0;
  let jobMemory = 0;

  if (input.deploymentMethod === 'helm') {
    const estimate = input.helmEstimates;
    continuousCpu = scaled(estimate?.totalVcpu ?? 0);
    continuousMemory = scaled(estimate?.totalMemoryGiB ?? 0);
    storage = scaled(estimate?.totalStorageGiB ?? 0);
    reasons.push('Helm resource estimates require chart verification.');
    if (estimate?.totalVcpu === null || estimate?.totalMemoryGiB === null) {
      reasons.push('CPU or memory estimate is missing.');
    }
  } else {
    for (const component of input.components ?? []) {
      const instances = scaled(component.instanceCount);
      storage += scaled(component.persistentStorageGiB);
      const cpu = component.vcpuPerInstance === null ? null : Math.round((instances * scaled(component.vcpuPerInstance)) / SCALE);
      const memory = component.memoryGiBPerInstance === null ? null : Math.round((instances * scaled(component.memoryGiBPerInstance)) / SCALE);
      if (component.runtimeCategory === 'continuous') {
        if (cpu === null || memory === null) {
          reasons.push('A continuous component is missing CPU or memory.');
        } else {
          continuousCpu += cpu;
          continuousMemory += memory;
        }
      } else {
        if (cpu === null || memory === null) reasons.push('A one-time job is missing CPU or memory.');
        else {
          jobCpu += cpu;
          jobMemory += memory;
        }
      }
    }
  }

  if (input.resourceAssessmentRequested) reasons.push('The customer requested a manual resource assessment.');
  const monthlyCpuChargeCents = chargeCents(continuousCpu, provisionalMahResourceTariff.cpuPerVcpuCents);
  const monthlyMemoryChargeCents = chargeCents(continuousMemory, provisionalMahResourceTariff.memoryPerGiBCents);
  const monthlyLogicalSsdChargeCents = chargeCents(storage, provisionalMahResourceTariff.logicalSsdPerGiBCents);
  const calculated = monthlyCpuChargeCents + monthlyMemoryChargeCents + monthlyLogicalSsdChargeCents;
  const manualReviewReasons = [...new Set(reasons)];

  return {
    tariffVersion: provisionalMahResourceTariff.version,
    currency: provisionalMahResourceTariff.currency,
    vatExclusive: provisionalMahResourceTariff.vatExclusive,
    status: manualReviewReasons.length ? 'manual-review' : 'estimated',
    totalContinuousVcpu: unscaled(continuousCpu),
    totalContinuousMemoryGiB: unscaled(continuousMemory),
    totalLogicalPersistentSsdGiB: unscaled(storage),
    temporaryJobVcpu: unscaled(jobCpu),
    temporaryJobMemoryGiB: unscaled(jobMemory),
    monthlyCpuChargeCents,
    monthlyMemoryChargeCents,
    monthlyLogicalSsdChargeCents,
    minimumMonthlyChargeCents: provisionalMahResourceTariff.minimumMonthlyCents,
    estimatedMonthlySubtotalCents: manualReviewReasons.length
      ? null
      : Math.max(calculated, provisionalMahResourceTariff.minimumMonthlyCents),
    includedStorageReplicas: provisionalMahResourceTariff.includedStorageReplicas,
    manualReviewReasons
  };
}

export function formatEurCents(cents: number): string {
  return new Intl.NumberFormat('en', {
    style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2
  }).format(cents / 100);
}
