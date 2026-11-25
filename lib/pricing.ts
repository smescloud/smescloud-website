export type PricingFeature = {
  key: string;
  label: string;
  description: string;
};

export type PricingModel = {
  solutionId: 'mba' | 'mah' | 'mkn';
  baseDescription: string;
  placeholder: string;
  categories: PricingFeature[];
  addOns: PricingFeature[];
};

export type BusinessApplicationPlanId =
  | 'app-starter'
  | 'app-essential'
  | 'app-comfort'
  | 'app-performance';

export type BusinessApplicationPlan = {
  id: BusinessApplicationPlanId;
  name: string;
  description: string;
  monthlyPriceCents: number;
  currency: 'EUR';
  billingPeriod: 'monthly';
  vatExclusive: true;
  memoryGiB: number;
  vcpu: number;
  storageGiB: number;
  features: string[];
  displayOrder: number;
  featured: boolean;
};

/**
 * PROVISIONAL MAH RESOURCE TARIFF
 *
 * These illustrative rates are intentionally centralized here. They are used
 * for estimates only; an accepted quotation remains subject to compatibility
 * and capacity review.
 */
export const provisionalMahResourceTariff = {
  version: 'mah-resource-eur-2026-01',
  currency: 'EUR' as const,
  vatExclusive: true as const,
  billingPeriod: 'monthly' as const,
  cpuPerVcpuCents: 200,
  memoryPerGiBCents: 100,
  logicalSsdPerGiBCents: 10,
  minimumMonthlyCents: 300,
  includedStorageReplicas: 2
};

const reviewedPlanFeatures = [
  'Compatible business application deployment through managed onboarding',
  'Subdomain or your own domain',
  'HTTPS included for the approved deployment',
  'Included and isolated plan resources',
  'Backup and restore scope confirmed in the accepted order',
  'Managed platform operations; no Kubernetes command-line administration required'
];

export const businessApplicationPlans: BusinessApplicationPlan[] = [
  {
    id: 'app-starter', name: 'App Starter',
    description: 'An affordable starting point for lightweight business applications and small teams.',
    monthlyPriceCents: 320, currency: 'EUR', billingPeriod: 'monthly', vatExclusive: true,
    memoryGiB: 1, vcpu: 0.5, storageGiB: 10, features: reviewedPlanFeatures,
    displayOrder: 1, featured: false
  },
  {
    id: 'app-essential', name: 'App Essential',
    description: 'Additional resources for growing businesses and everyday business applications.',
    monthlyPriceCents: 630, currency: 'EUR', billingPeriod: 'monthly', vatExclusive: true,
    memoryGiB: 2, vcpu: 1, storageGiB: 25, features: reviewedPlanFeatures,
    displayOrder: 2, featured: false
  },
  {
    id: 'app-comfort', name: 'App Comfort',
    description: 'More capacity for teams, shared workflows, and applications with increasing demand.',
    monthlyPriceCents: 945, currency: 'EUR', billingPeriod: 'monthly', vatExclusive: true,
    memoryGiB: 4, vcpu: 2, storageGiB: 50, features: reviewedPlanFeatures,
    displayOrder: 3, featured: true
  },
  {
    id: 'app-performance', name: 'App Performance',
    description: 'Higher resource allocations for demanding business applications and larger teams.',
    monthlyPriceCents: 1620, currency: 'EUR', billingPeriod: 'monthly', vatExclusive: true,
    memoryGiB: 8, vcpu: 4, storageGiB: 100, features: reviewedPlanFeatures,
    displayOrder: 4, featured: false
  }
];

export function getBusinessApplicationPlan(id: string) {
  return businessApplicationPlans.find((plan) => plan.id === id);
}

export function formatBusinessApplicationPlanPrice(plan: BusinessApplicationPlan): string {
  return new Intl.NumberFormat('en', { style: 'currency', currency: plan.currency, minimumFractionDigits: 2 }).format(plan.monthlyPriceCents / 100);
}

export const pricingModels: PricingModel[] = [
  {
    solutionId: 'mba',
    baseDescription:
      'Managed Business Application pricing combines the selected application, defined infrastructure resources, managed service scope, included protection, and any optional add-ons.',
    placeholder: 'Pricing details are finalized after requirements review.',
    categories: [
      { key: 'plan', label: 'Managed application plan', description: 'Defined operating model and service scope.' },
      { key: 'resources', label: 'Resource allocation', description: 'Total application CPU, memory and logical storage entitlement, with the reservation and limit policy confirmed during review.' },
      { key: 'protection', label: 'Protection scope', description: 'Backup frequency, retention and restore process documented in the accepted order.' },
      { key: 'support', label: 'Configuration/support allowance', description: 'Standard supported configuration changes within the monthly allowance.' },
      { key: 'setup', label: 'Setup/onboarding', description: 'Initial assessment, deployment and onboarding support.' },
      { key: 'addons', label: 'Add-ons', description: 'Optional items such as migration, SSO and training.' }
    ],
    addOns: [
      { key: 'backup', label: 'Extended backup retention', description: 'Longer data retention for backups.' },
      { key: 'storage', label: 'Additional storage', description: 'Extra persistent storage allocation.' },
      { key: 'sso', label: 'SSO integration', description: 'Single sign-on integration where available.' },
      { key: 'migration', label: 'Data migration', description: 'Migration support for existing business data.' },
      { key: 'customization', label: 'Application customization', description: 'Additional configuration or extension work.' },
      { key: 'priority', label: 'Priority support', description: 'Faster response and review times.' },
      { key: 'restore', label: 'Restore validation', description: 'Scheduled restore validation checks.' },
      { key: 'training', label: 'Training/onboarding', description: 'Onboarding support and training assistance.' }
    ]
  },
  {
    solutionId: 'mah',
    baseDescription:
      'Managed Application Hosting resource estimates combine continuous CPU, continuous memory and logical persistent storage, subject to a minimum application-resource charge and review.',
    placeholder: 'An illustrative subtotal is shown before compatibility and capacity review.',
    categories: [
      { key: 'base', label: 'Base management/platform fee', description: 'Fixed operating and monitoring support for the hosted application.' },
      { key: 'cpu', label: 'CPU', description: 'Allocated CPU capacity for the workload.' },
      { key: 'memory', label: 'Memory', description: 'Allocated memory for the workload.' },
      { key: 'storage', label: 'Storage', description: 'Persistent storage allocation.' },
      { key: 'environments', label: 'Environments', description: 'Separate deployment environments such as staging and production.' },
      { key: 'protection', label: 'Protection', description: 'Backup and recovery coverage for persistent data.' },
      { key: 'implementation', label: 'One-time implementation work', description: 'Scoped setup and deployment assistance.' }
    ],
    addOns: [
      { key: 'cpu', label: 'Additional CPU/memory', description: 'Extra compute capacity for higher workload demand.' },
      { key: 'storage', label: 'Additional storage', description: 'Additional persistent storage allocation.' },
      { key: 'environments', label: 'Additional environment', description: 'More deployment environments beyond the base plan.' },
      { key: 'backup', label: 'Extended backup retention', description: 'Longer retention for persistent workload backups.' },
      { key: 'sso', label: 'SSO integration', description: 'Single sign-on integration support.' },
      { key: 'pipeline', label: 'Custom deployment pipeline', description: 'Assistance creating deployment automation.' },
      { key: 'priority', label: 'Priority support', description: 'Faster operational response.' },
      { key: 'restore', label: 'Restore validation', description: 'Scheduled restore validation checks.' }
    ]
  },
  {
    solutionId: 'mkn',
    baseDescription:
      'Namespace pricing is based on the allocated CPU, memory, storage, namespace count, operational options, and support level selected for the environment.',
    placeholder: 'Pricing details are finalized after resource and capacity review.',
    categories: [
      { key: 'base', label: 'Base namespace/platform fee', description: 'Platform support for namespace-level resources.' },
      { key: 'cpu', label: 'CPU', description: 'Allocated CPU capacity in the namespace.' },
      { key: 'memory', label: 'Memory', description: 'Allocated memory in the namespace.' },
      { key: 'storage', label: 'Storage', description: 'Persistent storage allowance.' },
      { key: 'namespace', label: 'Namespace count', description: 'Number of customer namespaces covered.' },
      { key: 'backup', label: 'Backup', description: 'Backup protection for persistent data.' },
      { key: 'gitops', label: 'Managed GitOps', description: 'GitOps delivery support where selected.' },
      { key: 'support', label: 'Support level', description: 'Platform support and assistance level.' }
    ],
    addOns: [
      { key: 'namespace', label: 'Additional namespace', description: 'More namespace resources beyond the base plan.' },
      { key: 'cpu', label: 'Additional CPU/memory', description: 'Extra quota for high-performance workloads.' },
      { key: 'storage', label: 'Additional storage', description: 'Larger persistent storage allowance.' },
      { key: 'backup', label: 'Backup protection', description: 'Approved backup coverage for persistent volumes.' },
      { key: 'gitops', label: 'Managed GitOps', description: 'Managed GitOps workflow support.' },
      { key: 'priority', label: 'Priority platform support', description: 'Faster platform support response.' },
      { key: 'restore', label: 'Restore assistance', description: 'Restore support for persistent workloads.' }
    ]
  }
];

export function getPricingModel(solutionId: string) {
  return pricingModels.find((model) => model.solutionId === solutionId);
}
