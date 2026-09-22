import type { GuideArticle } from '../types';

export const understandSyncStatus: GuideArticle = {
  slug: 'sync-and-health-status',
  title: 'Sync and Health Status',
  description:
    'What the ArgoCD sync and health states — Synced, OutOfSync, Healthy and Degraded — mean for your application.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 15,
  estimatedMinutes: 6,
  audience: 'Application developer',
  tags: ['argocd', 'gitops', 'status'],
  lastUpdated: '21 September 2026',
  prerequisites: ['Found your application in ArgoCD'],
  relatedArticles: [
    '/guides/managed-application-hosting/find-your-application-in-argocd',
    '/guides/managed-application-hosting/deploy-a-new-application-version',
    '/guides/managed-application-hosting/roll-back-a-deployment'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'ArgoCD constantly compares two things: the desired state described in your Git repository, and the actual state running on the platform. The sync status tells you whether they match. The health status tells you whether the running application is working. You need both to judge a deployment.'
    },
    { type: 'heading', text: 'Sync states' },
    {
      type: 'list',
      items: [
        'Synced — what is running matches what Git describes. This is the normal state.',
        'OutOfSync — Git and the platform differ. This is normal briefly after you merge a change, while ArgoCD applies it. If it stays OutOfSync, something is preventing the change from being applied.'
      ]
    },
    { type: 'heading', text: 'Health states' },
    {
      type: 'list',
      items: [
        'Healthy — the application is running and passing its checks. This is the normal state.',
        'Degraded — part of the application is failing: containers crashing, health probes failing, or resources that cannot start. Treat Degraded as a problem to investigate immediately.',
        'Progressing — a change is being rolled out. Normal during deployments; it should resolve to Healthy.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'The healthy combination',
      text: 'After any change, wait for Synced and Healthy together. Synced but Degraded means your change was applied and broke something. Healthy but OutOfSync means the running version does not match Git — a drift you should not ignore.'
    },
    { type: 'heading', text: 'When a state does not resolve' },
    {
      type: 'paragraph',
      text: 'If your application stays OutOfSync or Degraded for more than a few minutes after a merge, check the most recent change you made, review the application logs, and consider rolling back. If you cannot resolve it, contact SMEsCloud support with the application name, the commit you merged and the status you are seeing.'
    }
  ]
};
