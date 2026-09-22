import type { GuideArticle } from '../types';

export const gettingStartedWithManagedGitops: GuideArticle = {
  slug: 'getting-started',
  title: 'Getting started with Managed GitOps',
  description:
    'Understand how Git-driven deployments to your namespace work and what you manage versus what SMEsCloud manages.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 1,
  estimatedMinutes: 5,
  audience: 'Developer using GitOps',
  tags: ['gitops', 'getting-started', 'overview'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/understand-the-repository-workflow',
    '/guides/managed-kubernetes-namespaces/managed-gitops/access-argocd'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'With Managed GitOps, you never touch the cluster directly. You describe your workloads as Kubernetes manifests in a Git repository, and an ArgoCD instance operated by SMEsCloud continuously applies them to your namespace.'
    },
    {
      type: 'paragraph',
      text: 'Git is the single source of truth. Whatever is in the tracked branch is what runs; anything that is not in Git does not belong in the namespace.'
    },
    { type: 'heading', text: 'The division of responsibility' },
    {
      type: 'list',
      items: [
        'You: write and review manifests, merge changes, and watch deployments through the ArgoCD UI.',
        'SMEsCloud: operates the cluster, the ArgoCD installation, the ingress entry point and the connection between the two.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      text: 'Your ArgoCD access is scoped to your own application. You can view and sync your application; you cannot see other customers\u2019 applications or change platform-wide ArgoCD settings.'
    },
    { type: 'heading', text: 'The workflow in one paragraph' },
    {
      type: 'paragraph',
      text: 'Edit manifests on a branch, open a merge request, review and merge. ArgoCD detects the new commit, shows the application as OutOfSync, and — depending on how your application is configured — syncs automatically or waits for you to press Sync. The application then returns to Synced and Healthy.'
    },
    { type: 'heading', text: 'Suggested reading order' },
    {
      type: 'steps',
      items: [
        'Understand the repository workflow.',
        'Prepare Kubernetes manifests that fit your namespace limits.',
        'Submit your first manifest change.',
        'Access ArgoCD and find your application.',
        'Deploy through Git and watch the result.'
      ]
    }
  ]
};
