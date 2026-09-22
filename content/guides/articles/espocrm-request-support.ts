import type { GuideArticle } from '../types';

export const espocrmRequestSupport: GuideArticle = {
  slug: 'get-support',
  title: 'Get Support',
  description: 'How to contact SMEsCloud about your managed EspoCRM service and what to include.',
  category: 'managed-business-applications',
  product: 'espocrm',
  order: 12,
  estimatedMinutes: 3,
  audience: 'Application administrator',
  tags: ['espocrm', 'support', 'contact'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-business-applications/espocrm/accessing-espocrm',
    '/guides/managed-business-applications/espocrm/backups-and-restore-requests'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Use SMEsCloud support for the platform side of your EspoCRM service: availability, access problems, restores, domain and SSO setup, and other items included in your service scope.'
    },
    { type: 'heading', text: 'How to contact support' },
    {
      type: 'list',
      items: [
        'Contact form: use the form at /contact on the SMEsCloud website.',
        'Email: write to support@smescloud.com.'
      ]
    },
    { type: 'heading', text: 'What to include' },
    {
      type: 'steps',
      title: 'A good support request',
      items: [
        'State that the request concerns EspoCRM and give your instance address, for example https://your-app.example.com.',
        'Describe what you expected and what happened instead.',
        'Add the time the problem occurred and the username of any affected account.',
        'Attach a screenshot if the problem is visible on screen.',
        'Send the request and keep the reply thread for follow-up questions.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Response expectations',
      text: 'SMEsCloud replies by email. If your service scope defines response targets, they are stated in your service agreement.'
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Never send secrets',
      text: 'Do not include passwords, API keys, or other credentials in a support request. SMEsCloud will never ask you to email your password.'
    }
  ]
};
