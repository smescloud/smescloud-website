import type { GuideArticle } from '../types';

export const findYourApplicationInArgocd: GuideArticle = {
  slug: 'finding-your-application',
  title: 'Finding Your Application',
  description:
    'How to locate your application in the ArgoCD interface and read its summary view.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 14,
  estimatedMinutes: 4,
  audience: 'Application developer',
  tags: ['argocd', 'gitops', 'navigation'],
  lastUpdated: '21 September 2026',
  prerequisites: ['ArgoCD access arranged by SMEsCloud'],
  relatedArticles: [
    '/guides/managed-application-hosting/access-argocd',
    '/guides/managed-application-hosting/understand-sync-status',
    '/guides/managed-application-hosting/view-application-logs'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'When you sign in to ArgoCD you land on the applications list. Each card represents one application that ArgoCD manages from a Git repository. Your view is scoped to the application or applications that belong to you.'
    },
    { type: 'heading', text: 'Locate your application' },
    {
      type: 'steps',
      title: 'Open your application view',
      items: [
        'Sign in to ArgoCD with the account provided during onboarding.',
        'On the applications list, look for the card named after your application as agreed with SMEsCloud.',
        'If you have several environments, each appears as its own card — check the name carefully.',
        'Select the card to open the application detail view.'
      ]
    },
    { type: 'heading', text: 'Reading the detail view' },
    {
      type: 'list',
      items: [
        'The header shows the sync status and health status — the two most important indicators.',
        'The resource tree shows the Kubernetes objects created from your manifests: the deployment, service, ingress and any storage or config objects.',
        'The source section shows which repository, branch and directory ArgoCD is watching, and the exact commit it has applied.',
        'The history section lists previous syncs, which you use when rolling back.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Check the commit, not just the status',
      text: 'When verifying a deployment, compare the commit shown in ArgoCD with the latest commit on your deployment branch. A Synced status on an old commit means your change has not been picked up yet.'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'The applications list is empty after sign-in',
          likelyCause: 'Your account has not been granted access to the application, or you signed in with the wrong account',
          check: 'Confirm you used the sign-in method SMEsCloud configured for you',
          contactWhen: 'You are using the correct account and still see no applications'
        }
      ]
    }
  ]
};
