import type { GuideArticle } from '../types';

export const requestMoreResources: GuideArticle = {
  slug: 'resource-changes',
  title: 'Resource Changes',
  description:
    'How to get your namespace quota raised when your workloads genuinely need more CPU, memory or storage.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 19,
  estimatedMinutes: 4,
  audience: 'Developer with namespace access',
  tags: ['quotas', 'support', 'scaling'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/understand-cpu-and-memory-quotas',
    '/guides/managed-kubernetes-namespaces/direct-access/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Quotas are part of your service agreement, so raising them is a request to SMEsCloud, not something you can change yourself. A well-prepared request gets answered faster.'
    },
    { type: 'heading', text: 'Before you ask' },
    {
      type: 'steps',
      items: [
        'Check current usage with kubectl describe resourcequota -n <your-namespace> and kubectl top pods -n <your-namespace>.',
        'Right-size your existing workloads first — unused reservations in requests count against the quota.',
        'Remove workloads you no longer need.',
        'Estimate what you actually need: which resource (CPU, memory, storage) and roughly how much more.'
      ]
    },
    { type: 'heading', text: 'What to include in the request' },
    {
      type: 'list',
      items: [
        'Your namespace name and company name.',
        'Which resource is limiting you and the error message you saw (for example "exceeded quota").',
        'Current usage versus the quota, and the headroom you are asking for.',
        'Whether this is temporary (a campaign, a migration) or permanent growth.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Send the request via the contact page at /contact or by email to support@smescloud.com. SMEsCloud will confirm any change to your quota and any effect on your subscription before applying it.'
    },
    {
      type: 'callout',
      variant: 'note',
      text: 'Quota changes may affect your monthly cost. SMEsCloud will always confirm commercial impact with you before making the change.'
    }
  ]
};
