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

export const pricingModels: PricingModel[] = [
  {
    solutionId: 'mba',
    baseDescription:
      'Managed Business Application pricing combines the selected application, defined infrastructure resources, managed service scope, included protection, and any optional add-ons.',
    placeholder: 'Pricing details are finalized after requirements review.',
    categories: [
      { key: 'plan', label: 'Managed application plan', description: 'Defined operating model and service scope.' },
      { key: 'resources', label: 'Resource allocation', description: 'CPU, memory, storage and quotas according to the selected configuration.' },
      { key: 'protection', label: 'Included protection', description: 'Backup and restore coverage included in the selected plan.' },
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
      'Managed Application Hosting pricing combines a fixed management component with the CPU, memory, storage, environments, and operational options selected for the workload.',
    placeholder: 'Pricing details are finalized after workload assessment.',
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
