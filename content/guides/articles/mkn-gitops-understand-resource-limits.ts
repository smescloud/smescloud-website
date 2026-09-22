import type { GuideArticle } from '../types';

export const understandResourceLimits: GuideArticle = {
  slug: 'resource-limits',
  title: 'Resource Limits',
  description:
    'How your namespace quota shapes the manifests you can deploy through GitOps.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 12,
  estimatedMinutes: 6,
  audience: 'Developer using GitOps',
  tags: ['quotas', 'resources', 'gitops'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/prepare-kubernetes-manifests',
    '/guides/managed-kubernetes-namespaces/managed-gitops/request-resource-changes'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Your namespace has a ResourceQuota set by SMEsCloud. Because every deployment flows through Git, the quota is effectively a review-time rule: manifests whose requests do not fit will fail at sync.'
    },
    { type: 'heading', text: 'How quotas interact with GitOps' },
    {
      type: 'list',
      items: [
        'Every container in your manifests must declare resource requests and limits.',
        'The quota counts the sum of requests across everything deployed in the namespace.',
        'During a rollout, old and new pods coexist briefly — leave headroom for the overlap.',
        'Storage claims also count toward your storage allocation.'
      ]
    },
    { type: 'heading', text: 'Size requests honestly' },
    {
      type: 'steps',
      items: [
        'Start from observed usage, not guesses — check current consumption before raising requests.',
        'Keep requests close to real need so more of your workloads fit inside the quota.',
        'Set limits to contain spikes: CPU is throttled at the limit, memory over the limit restarts the container.',
        'Revisit requests when you change replicas — replicas multiply the request.'
      ]
    },
    {
      type: 'code',
      language: 'yaml',
      code: 'resources:\n  requests:\n    cpu: 100m\n    memory: 128Mi\n  limits:\n    cpu: 500m\n    memory: 512Mi'
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Rollout overlap',
      text: 'Two replicas becoming four during a rollout can push you over quota and leave the sync half-finished. Either keep headroom or use a rollout strategy that replaces pods one at a time.'
    },
    {
      type: 'callout',
      variant: 'note',
      text: 'You cannot see or change the quota object itself from Git — it is managed by SMEsCloud. Ask support for your current quota figures when planning growth.'
    }
  ]
};
