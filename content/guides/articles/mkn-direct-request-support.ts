import type { GuideArticle } from '../types';

export const requestSupport: GuideArticle = {
  slug: 'get-support',
  title: 'Get Support',
  description:
    'How to reach SMEsCloud support and what to include so your request is resolved quickly.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 21,
  estimatedMinutes: 3,
  audience: 'Developer with namespace access',
  tags: ['support', 'contact', 'help'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/request-more-resources',
    '/guides/managed-kubernetes-namespaces/direct-access/understand-backup-options'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'You manage what runs inside your namespace; SMEsCloud manages everything around it. When something on the platform side is wrong — or you need a change only SMEsCloud can make — raise a support request.'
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
        'What you were trying to do and what happened instead.',
        'The exact command and full error output, pasted as text.',
        'When it started, and whether it worked before.',
        'Any recent changes you made (new manifests, restarts, DNS edits).'
      ]
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Never send credentials',
      text: 'Do not attach your kubeconfig, Secrets or passwords to a support request. SMEsCloud will never ask for them. If you believe a credential was exposed, say so plainly and ask for a rotation.'
    },
    { type: 'heading', text: 'Typical requests SMEsCloud handles' },
    {
      type: 'list',
      items: [
        'Quota increases and storage expansion.',
        'New hostnames, domains and certificate issues.',
        'Backup restores within your service scope.',
        'Credential rotation and access questions.',
        'Platform-side incidents affecting your namespace.'
      ]
    }
  ]
};
