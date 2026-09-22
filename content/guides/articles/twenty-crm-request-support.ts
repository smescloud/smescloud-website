import type { GuideArticle } from '../types';

export const twentyCrmRequestSupport: GuideArticle = {
  slug: 'get-support',
  title: 'Get Support',
  description: 'How to contact SMEsCloud about your managed Twenty CRM service and what to include.',
  category: 'managed-business-applications',
  product: 'twenty-crm',
  order: 10,
  estimatedMinutes: 3,
  audience: 'Application administrator',
  tags: ['twenty crm', 'support', 'contact'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-business-applications/twenty-crm/accessing-twenty-crm',
    '/guides/managed-business-applications/twenty-crm/backups-and-restore-requests'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Use SMEsCloud support for the platform side of your Twenty CRM service: availability, access problems, restores, domain setup, and other items included in your service scope.'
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
        'State that the request concerns Twenty CRM and give your workspace address, for example https://your-app.example.com.',
        'Describe what you expected and what happened instead.',
        'Add the time the problem occurred and the email address of any affected account.',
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
