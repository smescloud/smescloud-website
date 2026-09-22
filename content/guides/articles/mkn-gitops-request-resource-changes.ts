import type { GuideArticle } from '../types';

export const requestResourceChanges: GuideArticle = {
  slug: 'resource-changes',
  title: 'Resource Changes',
  description:
    'How to get quota, storage or other platform-side changes made for your GitOps-managed namespace.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 16,
  estimatedMinutes: 4,
  audience: 'Developer using GitOps',
  tags: ['quotas', 'support', 'scaling'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/understand-resource-limits',
    '/guides/managed-kubernetes-namespaces/managed-gitops/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Quotas, storage classes, registered hostnames and similar platform-side settings cannot be changed from Git — ArgoCD has no permission to apply them. These changes are made by SMEsCloud on request.'
    },
    { type: 'heading', text: 'What requires a request' },
    {
      type: 'list',
      items: [
        'CPU, memory or pod-count quota increases.',
        'More storage, or a different storage option for a claim.',
        'Registering a new hostname for ingress and certificates.',
        'Changes to the tracked repository, path or branch.',
        'Additional ArgoCD users for your application.'
      ]
    },
    { type: 'heading', text: 'Prepare the request' },
    {
      type: 'steps',
      items: [
        'Identify exactly what is limiting you — include the sync error if there is one.',
        'Note current usage where you can observe it, and the headroom you are asking for.',
        'Say whether the need is temporary or permanent.',
        'Send the request via /contact or support@smescloud.com with your company and namespace name.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Commercial impact',
      text: 'Quota and storage changes may affect your subscription cost. SMEsCloud confirms any commercial impact with you before applying the change.'
    },
    {
      type: 'callout',
      variant: 'important',
      text: 'Do not commit manifests that depend on a quota increase before the increase is confirmed — the sync will fail and block later changes until the manifests match reality again.'
    }
  ]
};
