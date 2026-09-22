import type { GuideArticle } from '../types';

export const understandHealthyAndDegraded: GuideArticle = {
  slug: 'healthy-and-degraded',
  title: 'Healthy and Degraded',
  description:
    'What ArgoCD\u2019s health status tells you about whether your workloads are actually running.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 8,
  estimatedMinutes: 5,
  audience: 'Developer using GitOps',
  tags: ['argocd', 'health', 'monitoring'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/understand-synced-and-outofsync',
    '/guides/managed-kubernetes-namespaces/managed-gitops/troubleshoot-a-failed-sync'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Health status answers the second question: are the applied workloads actually working? ArgoCD derives it from the state of the Kubernetes resources in your namespace.'
    },
    { type: 'heading', text: 'The states you will see' },
    {
      type: 'list',
      items: [
        'Healthy: all resources are up — Deployments have their replicas ready, pods are Running, PVCs are Bound.',
        'Progressing: resources are on their way — a rollout in progress, a pod starting, a volume attaching.',
        'Degraded: something has failed — pods crashing, images not pulling, a claim that cannot bind.',
        'Suspended or Missing: resources paused or absent; less common in normal operation.'
      ]
    },
    { type: 'heading', text: 'Read the tree when health drops' },
    {
      type: 'steps',
      items: [
        'Open the application and look for the resource node showing the unhealthy state.',
        'Select the node to see its events — probe failures, image pull errors and scheduling problems appear here.',
        'For pods, open the logs tab on the node to see container output.',
        'Match what you find to a fix in Git: correct the manifest, merge, and let ArgoCD apply it.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Progressing is not a problem',
      text: 'Right after a sync, Progressing is expected while new pods start. Only investigate if the application stays Progressing well beyond a normal startup time.'
    },
    {
      type: 'callout',
      variant: 'warning',
      text: 'Synced and Degraded means Git was applied successfully but describes something that does not run — for example a bad image tag. The fix is another Git change (or a revert), not a cluster-side action.'
    }
  ]
};
