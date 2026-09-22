import type { GuideArticle } from '../types';

export const requestCpuOrMemoryChanges: GuideArticle = {
  slug: 'resource-changes',
  title: 'Resource Changes',
  description:
    'How resource sizing works on the platform and how to request more or less CPU and memory for your application.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 20,
  estimatedMinutes: 5,
  audience: 'Technical lead',
  tags: ['resources', 'scaling', 'support'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/understand-monitoring-and-alerts',
    '/guides/managed-application-hosting/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Your application runs with an agreed allocation of CPU and memory, sized during onboarding from the information you provided. These allocations are set by SMEsCloud so the platform stays balanced and your billing stays predictable.'
    },
    { type: 'heading', text: 'Signs you need a change' },
    {
      type: 'list',
      items: [
        'Response times grow under normal load and your application code has not changed.',
        'Containers restart with out-of-memory errors visible in the logs or ArgoCD.',
        'You are planning a launch, campaign or migration that will raise traffic significantly.',
        'Usage is consistently far below the allocation and you want to reduce cost.'
      ]
    },
    { type: 'heading', text: 'How to request a change' },
    {
      type: 'steps',
      title: 'Request a resource change',
      items: [
        'Gather evidence: recent response times, restart patterns, or the expected change in traffic.',
        'Contact SMEsCloud support and state the application, the current problem or plan, and the direction of change — more or less CPU, more or less memory.',
        'SMEsCloud reviews the request against platform capacity and your agreement, and confirms the new allocation and any cost change.',
        'The change is applied as a planned update. Your application may be restarted during the change, so agree a suitable window for anything sensitive.',
        'After the change, watch the application in ArgoCD until it is Synced and Healthy, and verify the problem is resolved.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Do not edit resource values yourself',
      text: 'Resource requests and limits in your manifests are managed values. Editing them directly in Git can be reverted automatically or conflict with the platform configuration. Always go through the request process.'
    },
    {
      type: 'paragraph',
      text: 'For gradual growth, raise the topic early — for example when usage passes roughly two thirds of your allocation — so changes happen calmly rather than during an incident.'
    }
  ]
};
