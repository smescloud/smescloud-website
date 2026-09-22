import type { GuideArticle } from '../types';

export const gettingStarted: GuideArticle = {
  slug: 'getting-started',
  title: 'Getting started with direct Kubernetes access',
  description:
    'Understand what direct namespace access gives you and the order in which to set it up.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 1,
  estimatedMinutes: 4,
  audience: 'Developer with namespace access',
  tags: ['getting-started', 'namespace', 'overview'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/receive-your-kubeconfig-securely',
    '/guides/managed-kubernetes-namespaces/direct-access/install-kubectl'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'With direct Kubernetes access, SMEsCloud gives you a kubeconfig file that lets you run kubectl commands against your own allocated namespace on a cluster we operate and maintain.'
    },
    {
      type: 'paragraph',
      text: 'You manage the workloads inside your namespace. SMEsCloud manages the cluster itself: nodes, upgrades, control plane, networking plumbing and the ingress entry point.'
    },
    { type: 'heading', text: 'What you can do' },
    {
      type: 'list',
      items: [
        'Deploy, update and delete workloads inside your namespace.',
        'Create Services, ConfigMaps, Secrets and PersistentVolumeClaims in your namespace.',
        'View pods, events and logs for your own workloads.',
        'Request changes to quotas, domains and backups through SMEsCloud support.'
      ]
    },
    { type: 'heading', text: 'What stays with SMEsCloud' },
    {
      type: 'list',
      items: [
        'Cluster-wide resources such as nodes, cluster roles and other namespaces.',
        'Cluster upgrades, security patching and control plane availability.',
        'The shared ingress controller and its TLS termination defaults.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      text: 'Your access is scoped to a single namespace. You cannot view or modify cluster-level resources or other customers\u2019 namespaces.'
    },
    { type: 'heading', text: 'Suggested setup order' },
    {
      type: 'steps',
      items: [
        'Receive your kubeconfig securely during onboarding.',
        'Store the kubeconfig safely on your workstation.',
        'Install kubectl.',
        'Connect to your namespace and verify your access.',
        'Deploy your first workload.'
      ]
    }
  ]
};
