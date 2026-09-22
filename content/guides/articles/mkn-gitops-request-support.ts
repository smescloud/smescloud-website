import type { GuideArticle } from '../types';

export const requestSupport: GuideArticle = {
  slug: 'get-support',
  title: 'Get Support',
  description:
    'How to reach SMEsCloud support for your GitOps-managed namespace and what to include.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 17,
  estimatedMinutes: 3,
  audience: 'Developer using GitOps',
  tags: ['support', 'contact', 'help'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/troubleshoot-a-failed-sync',
    '/guides/managed-kubernetes-namespaces/managed-gitops/request-resource-changes'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'You own the Git repository and its manifests; SMEsCloud owns the cluster, ArgoCD and everything around your namespace. When the problem sits on the platform side — or you need a change only SMEsCloud can make — raise a support request.'
    },
    { type: 'heading', text: 'How to contact us' },
    {
      type: 'list',
      items: [
        'Contact form: use the form at /contact on the SMEsCloud website.',
        'Email: support@smescloud.com.'
      ]
    },
    { type: 'heading', text: 'What to include' },
    {
      type: 'steps',
      items: [
        'Your company name and namespace name.',
        'Your ArgoCD application name and what it currently shows (sync and health status).',
        'The commit you expected to be live, if relevant.',
        'The full text of any sync error or event message.',
        'When the problem started and what changed around that time.'
      ]
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Never send secrets',
      text: 'Do not attach repository access tokens, kubeconfigs or Secret values to a request. SMEsCloud will never ask for them. Report suspected exposure plainly and ask for rotation.'
    },
    { type: 'heading', text: 'Typical requests SMEsCloud handles' },
    {
      type: 'list',
      items: [
        'ArgoCD access problems and additional users.',
        'Changes to the tracked repository, path or branch.',
        'Quota and storage changes, new hostnames and certificates.',
        'Backup restores within your service scope.',
        'Platform-side incidents affecting syncs or your application.'
      ]
    }
  ]
};
