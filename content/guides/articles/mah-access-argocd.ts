import type { GuideArticle } from '../types';

export const accessArgocd: GuideArticle = {
  slug: 'argocd',
  title: 'ArgoCD Access',
  description:
    'How to sign in to the ArgoCD web interface and what you can see and do there.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 13,
  estimatedMinutes: 4,
  audience: 'Application developer',
  tags: ['argocd', 'gitops', 'access'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/find-your-application-in-argocd',
    '/guides/managed-application-hosting/understand-sync-status'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'ArgoCD is the GitOps tool that keeps your application in sync with your Git repository. Where Managed GitOps is included in your plan, you get access to the ArgoCD web interface so you can see the state of your application: what version is deployed, whether it matches Git, and whether it is healthy.'
    },
    { type: 'heading', text: 'Getting access' },
    {
      type: 'steps',
      title: 'Sign in for the first time',
      items: [
        'Receive your ArgoCD sign-in details from SMEsCloud during onboarding. Access is per person, not a shared team account.',
        'Open the ArgoCD address provided during onboarding in your browser.',
        'Sign in with the method SMEsCloud configured for your organisation.',
        'Confirm you can see your application listed. If you see nothing, contact SMEsCloud support — your account may not be linked to the right application yet.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Application scope only',
      text: 'Your ArgoCD access is limited to your own application. You can view status, sync history and logs for your workload, and trigger syncs where permitted. Platform administration — other customers, cluster settings, platform services — is not visible and is operated only by SMEsCloud.'
    },
    { type: 'heading', text: 'What you use ArgoCD for' },
    {
      type: 'list',
      items: [
        'Checking that a merged Git change has been applied (sync status).',
        'Confirming your application is healthy after a deployment.',
        'Viewing recent deployment history when investigating a problem.',
        'Viewing application logs where log access is included in your plan.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Day-to-day changes still happen in Git. ArgoCD is primarily your window into what the platform has done with those changes.'
    }
  ]
};
