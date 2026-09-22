import type { GuideArticle } from '../types';

export const understandYourNamespaceBoundary: GuideArticle = {
  slug: 'namespace-boundaries',
  title: 'Namespace Boundaries',
  description:
    'Learn what lives inside your namespace, what lives outside it, and why the boundary protects you.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 7,
  estimatedMinutes: 4,
  audience: 'Developer with namespace access',
  tags: ['namespace', 'rbac', 'security'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/verify-your-access',
    '/guides/managed-kubernetes-namespaces/direct-access/understand-cpu-and-memory-quotas',
    '/guides/managed-kubernetes-namespaces/direct-access/understand-network-policies'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'A namespace is a hard boundary inside a shared cluster. Everything you create — pods, services, storage claims, secrets — lives inside your namespace and is invisible to other tenants, just as their workloads are invisible to you.'
    },
    { type: 'heading', text: 'Inside your boundary' },
    {
      type: 'list',
      items: [
        'Workloads: Deployments, StatefulSets, Jobs and the pods they create.',
        'Networking within the namespace: Services and namespace-scoped Ingress entries.',
        'Configuration and credentials: ConfigMaps and Secrets.',
        'Storage claims: PersistentVolumeClaims.'
      ]
    },
    { type: 'heading', text: 'Outside your boundary' },
    {
      type: 'list',
      items: [
        'Cluster-wide objects: nodes, StorageClasses, ClusterRoles, CustomResourceDefinitions.',
        'Other namespaces, including system namespaces such as kube-system.',
        'The ingress controller and cluster networking, which SMEsCloud operates.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      text: 'Any attempt to read or change cluster-wide resources will fail with a "forbidden" error. This is by design and cannot be escalated from your side — changes outside the namespace are made by SMEsCloud.'
    },
    { type: 'heading', text: 'Why the boundary helps you' },
    {
      type: 'paragraph',
      text: 'The boundary limits blast radius. A mistake in your manifests — a bad image, an accidental delete — can only affect your own workloads. It also means SMEsCloud can patch and upgrade the cluster around you without touching what runs inside your namespace.'
    },
    {
      type: 'paragraph',
      text: 'When you need something that crosses the boundary — a new storage option, a larger quota, a public hostname — request it through SMEsCloud support rather than trying to create cluster-level objects yourself.'
    }
  ]
};
