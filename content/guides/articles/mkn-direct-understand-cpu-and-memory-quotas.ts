import type { GuideArticle } from '../types';

export const understandCpuAndMemoryQuotas: GuideArticle = {
  slug: 'resource-quotas',
  title: 'Resource Quotas',
  description:
    'How resource quotas in your namespace shape what you can deploy and how to stay within them.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 8,
  estimatedMinutes: 6,
  audience: 'Developer with namespace access',
  tags: ['quotas', 'cpu', 'memory'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/understand-your-namespace-boundary',
    '/guides/managed-kubernetes-namespaces/direct-access/request-more-resources',
    '/guides/managed-kubernetes-namespaces/direct-access/deploy-a-workload'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Your namespace has a ResourceQuota set by SMEsCloud. It caps the total CPU and memory your workloads may request, so one tenant can never starve the cluster.'
    },
    { type: 'heading', text: 'Requests and limits' },
    {
      type: 'list',
      items: [
        'A request is what Kubernetes reserves for a container when scheduling it.',
        'A limit is the maximum a container may use before it is throttled (CPU) or restarted (memory).',
        'Quotas count requests, so every container you deploy must declare them.'
      ]
    },
    { type: 'heading', text: 'See your quota' },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl describe resourcequota -n <your-namespace>'
    },
    {
      type: 'paragraph',
      text: 'The output shows each capped resource, the hard limit and how much is currently used. Check it before rolling out something new.'
    },
    {
      type: 'code',
      language: 'yaml',
      code: 'resources:\n  requests:\n    cpu: 100m\n    memory: 128Mi\n  limits:\n    cpu: 500m\n    memory: 512Mi'
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Deployments rejected by quota',
      text: 'If you apply a manifest without resource requests, or one that would exceed the quota, the API rejects it with a "forbidden: exceeded quota" message. Lower the requests or delete unused workloads, then retry.'
    },
    { type: 'heading', text: 'Working within the quota' },
    {
      type: 'steps',
      items: [
        'Start with small requests and watch real usage with kubectl top pods -n <your-namespace>.',
        'Right-size requests over time rather than reserving large amounts up front.',
        'Delete workloads you no longer need — their requests count until they are gone.',
        'If you consistently need more than the quota allows, request an increase from SMEsCloud support.'
      ]
    }
  ]
};
