import type { GuideArticle } from '../types';

export const accessArgocd: GuideArticle = {
  slug: 'argocd',
  title: 'Access ArgoCD',
  description:
    'Sign in to the SMEsCloud-managed ArgoCD UI with the account provisioned during onboarding.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 5,
  estimatedMinutes: 4,
  audience: 'Developer using GitOps',
  tags: ['argocd', 'access', 'ui'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/find-your-application',
    '/guides/managed-kubernetes-namespaces/managed-gitops/getting-started-with-managed-gitops'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'SMEsCloud runs ArgoCD and gives you a sign-in that shows only your application. The UI is where you watch syncs, check health and trigger a sync if your application is not fully automated.'
    },
    { type: 'heading', text: 'Sign in' },
    {
      type: 'steps',
      items: [
        'Open the ArgoCD URL provided during onboarding.',
        'Sign in with the method arranged for your organisation (for example single sign-on).',
        'You land on the applications view, filtered to what your account may see.'
      ]
    },
    { type: 'heading', text: 'What your account can do' },
    {
      type: 'list',
      items: [
        'View your application, its resources, sync status and health.',
        'View sync history and events for your application.',
        'Trigger a Sync for your application, where sync is not fully automated.'
      ]
    },
    { type: 'heading', text: 'What your account cannot do' },
    {
      type: 'list',
      items: [
        'See or touch other customers\u2019 applications.',
        'Change ArgoCD settings, projects, repositories or cluster registrations.',
        'Grant yourself wider permissions.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      text: 'ArgoCD permissions are deliberately read/sync and scoped to your application. Platform-wide ArgoCD administration stays with SMEsCloud and cannot be delegated to customer accounts.'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'Sign-in fails or loops back to the login page',
          likelyCause: 'Account not yet provisioned, or the wrong sign-in method.',
          check: 'Confirm onboarding is complete and you are using the agreed sign-in method.',
          contactWhen: 'Contact SMEsCloud support to verify your account.'
        },
        {
          symptom: 'The applications list is empty',
          likelyCause: 'Your account is not yet linked to the application project.',
          check: 'Confirm the application exists — onboarding confirmation includes its name.',
          contactWhen: 'Contact support to check the project role binding.'
        }
      ]
    }
  ]
};
