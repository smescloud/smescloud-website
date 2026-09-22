import type { GuideArticle } from '../types';

export const rollBackThroughGit: GuideArticle = {
  slug: 'rollback-through-git',
  title: 'Rollback Through Git',
  description:
    'Return to a known-good state by reverting commits — the GitOps way to undo a bad release.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 10,
  estimatedMinutes: 6,
  audience: 'Developer using GitOps',
  tags: ['gitops', 'rollback', 'git'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/deploy-through-git',
    '/guides/managed-kubernetes-namespaces/managed-gitops/troubleshoot-a-failed-sync'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Because Git is the source of truth, a rollback is not a special cluster operation — it is simply making the tracked branch describe the previous good state again. ArgoCD then syncs the namespace back to match.'
    },
    { type: 'heading', text: 'The concept' },
    {
      type: 'steps',
      items: [
        'Identify the commit that introduced the problem — your merge history shows it.',
        'Revert that commit with git revert, which creates a new commit that undoes the change.',
        'Merge the revert into the tracked branch through the normal review path.',
        'Watch ArgoCD sync: the application goes OutOfSync, then back to Synced on the revert commit.',
        'Confirm health returns to Healthy and smoke-test the application.'
      ]
    },
    {
      type: 'code',
      language: 'bash',
      code: 'git revert <bad-commit-sha>\ngit push'
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Revert, don\u2019t rewrite',
      text: 'Use git revert rather than force-pushing or deleting history. A revert keeps the audit trail intact and works cleanly with protected branches and ArgoCD\u2019s view of the repository.'
    },
    { type: 'heading', text: 'Why not just press a button in ArgoCD?' },
    {
      type: 'paragraph',
      text: 'ArgoCD\u2019s history view can re-apply an older revision, but that leaves Git describing the broken state — the next sync from Git would re-deploy the problem. Reverting in Git keeps history, review and the running state aligned.'
    },
    {
      type: 'callout',
      variant: 'note',
      text: 'Rollbacks move your workloads back, but they do not roll back data. If the bad release migrated a database or changed stored data, plan the data side separately and involve SMEsCloud support where backups are needed.'
    }
  ]
};
