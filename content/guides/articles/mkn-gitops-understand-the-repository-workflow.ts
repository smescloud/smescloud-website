import type { GuideArticle } from '../types';

export const understandTheRepositoryWorkflow: GuideArticle = {
  slug: 'repository-workflow',
  title: 'Repository Workflow',
  description:
    'How the Git repository connects to your namespace and which branch ArgoCD follows.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 2,
  estimatedMinutes: 5,
  audience: 'Developer using GitOps',
  tags: ['gitops', 'git', 'workflow'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/getting-started-with-managed-gitops',
    '/guides/managed-kubernetes-namespaces/managed-gitops/prepare-kubernetes-manifests',
    '/guides/managed-kubernetes-namespaces/managed-gitops/submit-manifest-changes'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'During onboarding, SMEsCloud agrees a Git repository, a path inside it and a branch with you. Your ArgoCD application watches exactly that combination — nothing else in the repository is applied to your namespace.'
    },
    { type: 'heading', text: 'The moving parts' },
    {
      type: 'list',
      items: [
        'Repository: where your manifests live. It can be yours or one provisioned for you.',
        'Path: the directory inside the repository that ArgoCD reads.',
        'Branch: the tracked branch, for example main. Merges to this branch are what get deployed.',
        'Destination: your namespace on the SMEsCloud cluster — fixed and not changeable from Git.'
      ]
    },
    { type: 'heading', text: 'The lifecycle of a change' },
    {
      type: 'steps',
      items: [
        'Create a branch and edit your manifests.',
        'Open a merge request and get it reviewed.',
        'Merge into the tracked branch.',
        'ArgoCD notices the new commit within a few minutes and marks the application OutOfSync.',
        'The change is synced — automatically, or when you press Sync in the ArgoCD UI.',
        'The application returns to Synced once the cluster matches Git.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Drift is corrected',
      text: 'If something in the namespace is changed outside Git, ArgoCD shows it as drift. With automated sync and self-heal enabled, ArgoCD puts the namespace back to match Git. Always change Git, never the cluster.'
    },
    {
      type: 'callout',
      variant: 'warning',
      text: 'Never commit secrets, kubeconfigs or passwords to the repository — not even private ones. Use External Secrets or sealed-secrets arrangements if SMEsCloud has provided them, otherwise ask support.'
    }
  ]
};
