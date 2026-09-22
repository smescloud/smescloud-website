import type { GuideArticle } from '../types';

export const findYourApplication: GuideArticle = {
  slug: 'find-your-application',
  title: 'Find your application',
  description:
    'Locate your ArgoCD application and read its main screen at a glance.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 6,
  estimatedMinutes: 4,
  audience: 'Developer using GitOps',
  tags: ['argocd', 'ui', 'application'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in to ArgoCD.'],
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/access-argocd',
    '/guides/managed-kubernetes-namespaces/managed-gitops/understand-synced-and-outofsync',
    '/guides/managed-kubernetes-namespaces/managed-gitops/understand-healthy-and-degraded'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Your ArgoCD view is scoped to the application SMEsCloud created for you — usually one application per environment you run. Its name is agreed during onboarding.'
    },
    { type: 'heading', text: 'Locate it' },
    {
      type: 'steps',
      items: [
        'Sign in to ArgoCD and open the applications view.',
        'Find the tile with your application name and select it.',
        'You see the resource tree: every Kubernetes object ArgoCD manages for you, drawn from your Git repository.'
      ]
    },
    { type: 'heading', text: 'Read the main screen' },
    {
      type: 'list',
      items: [
        'Top banner: sync status (Synced or OutOfSync) and health status (Healthy, Progressing, Degraded).',
        'Resource tree: Deployments, pods, Services, Ingress and storage — select any node for details, events and logs.',
        'App details: the repository, path, branch and destination namespace this application tracks.',
        'History: recent syncs with the commit each one applied.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      text: 'The app details panel is the quickest way to confirm which Git commit is live. Compare it with your repository when someone asks "is the latest change deployed yet?"'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'You cannot find the application tile',
          likelyCause: 'Wrong account, or the application name differs from what you expected.',
          check: 'Search by the exact name from your onboarding confirmation.',
          contactWhen: 'Contact SMEsCloud support if the name is correct but nothing appears.'
        }
      ]
    }
  ]
};
