import type { GuideArticle } from '../types';

export const understandSyncedAndOutofsync: GuideArticle = {
  slug: 'synced-and-outofsync',
  title: 'Synced and OutOfSync',
  description:
    'What ArgoCD\u2019s sync status means and how to read the gap between Git and your namespace.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 7,
  estimatedMinutes: 5,
  audience: 'Developer using GitOps',
  tags: ['argocd', 'sync', 'gitops'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/understand-healthy-and-degraded',
    '/guides/managed-kubernetes-namespaces/managed-gitops/deploy-through-git',
    '/guides/managed-kubernetes-namespaces/managed-gitops/troubleshoot-a-failed-sync'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Sync status answers one question: does what runs in your namespace match what is in Git? ArgoCD constantly compares the tracked branch with the live state of your namespace.'
    },
    { type: 'heading', text: 'Synced' },
    {
      type: 'paragraph',
      text: 'Synced means the live state matches the tracked commit. Every resource ArgoCD manages exists as Git describes it. This is the state you want to see after a deployment settles.'
    },
    { type: 'heading', text: 'OutOfSync' },
    {
      type: 'paragraph',
      text: 'OutOfSync means ArgoCD sees a difference. The two common causes are a new commit in Git that has not been applied yet, or a live change made outside Git (drift).'
    },
    {
      type: 'list',
      items: [
        'New commit, not yet applied: normal right after a merge. Automated sync closes the gap by itself; otherwise press Sync.',
        'Drift: something changed in the namespace outside Git. Decide whether to capture it in Git or let ArgoCD remove it on the next sync.'
      ]
    },
    { type: 'heading', text: 'See the difference' },
    {
      type: 'paragraph',
      text: 'On the application screen, the diff view shows exactly which resources differ and how, line by line. Check the diff before pressing Sync so you know precisely what will change in the namespace.'
    },
    {
      type: 'callout',
      variant: 'important',
      text: 'Sync status is about matching Git, not about working software. An application can be Synced and still Degraded if the applied manifests describe something broken. Always check both statuses together.'
    }
  ]
};
