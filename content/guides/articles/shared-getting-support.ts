import type { GuideArticle } from '../types';

export const gettingSupport: GuideArticle = {
  slug: 'getting-support',
  title: 'Getting support',
  description: 'How to contact SMEsCloud support and what information to include in your request.',
  category: 'managed-business-applications',
  product: 'shared',
  order: 6,
  estimatedMinutes: 3,
  audience: 'Application administrator',
  tags: ['support', 'contact', 'help'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-business-applications/maintenance-notifications',
    '/guides/managed-business-applications/backups-and-restore-requests'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'SMEsCloud support helps with the platform side of your service: availability, access problems, restores, domain and SSO setup, and other items included in your service scope. Questions about how to use application features are best answered in the product-specific guides first.'
    },
    { type: 'heading', text: 'Support channels' },
    {
      type: 'list',
      title: 'How to reach SMEsCloud',
      items: [
        'Contact form: use the form at /contact on the SMEsCloud website.',
        'Email: write to support@smescloud.com.'
      ]
    },
    { type: 'heading', text: 'Raise a request' },
    {
      type: 'steps',
      title: 'What to do',
      items: [
        'Pick the contact form or email, whichever you prefer.',
        'Name the application and the address you use to reach it, for example https://your-app.example.com.',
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
