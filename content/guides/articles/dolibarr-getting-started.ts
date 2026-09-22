import type { GuideArticle } from '../types';

export const dolibarrGettingStarted: GuideArticle = {
  slug: 'getting-started',
  title: 'Getting started with Dolibarr',
  description: 'What your managed Dolibarr service includes and the first tasks to complete after onboarding.',
  category: 'managed-business-applications',
  product: 'dolibarr',
  order: 1,
  estimatedMinutes: 5,
  audience: 'Application administrator',
  tags: ['dolibarr', 'onboarding', 'overview'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You have received your SMEsCloud onboarding email with the Dolibarr URL and initial credentials'],
  relatedArticles: [
    '/guides/managed-business-applications/dolibarr/accessing-your-dolibarr',
    '/guides/managed-business-applications/dolibarr/set-up-your-first-administrator',
    '/guides/managed-business-applications/dolibarr/configure-company-information'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Dolibarr is an ERP and CRM application for managing customers, suppliers, invoices, products, and more. SMEsCloud runs Dolibarr for you so you can focus on configuration and daily use.'
    },
    { type: 'heading', text: 'What SMEsCloud manages' },
    {
      type: 'list',
      items: [
        'Hosting and availability of the application.',
        'Platform maintenance and application updates.',
        'Backups and restores on request.',
        'Infrastructure security and monitoring.'
      ]
    },
    { type: 'heading', text: 'What you manage' },
    {
      type: 'list',
      items: [
        'User accounts, groups, and permissions.',
        'Company information and business settings.',
        'Which Dolibarr modules are enabled.',
        'Your business data: customers, products, invoices, and documents.'
      ]
    },
    { type: 'heading', text: 'Complete these tasks first' },
    {
      type: 'steps',
      title: 'Suggested order',
      items: [
        'Sign in to Dolibarr for the first time.',
        'Secure the administrator account and create your own named administrator user.',
        'Enter your company information.',
        'Create users and groups for your team.',
        'Enable only the business modules you plan to use.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Work through the guides in this order and your Dolibarr instance will be ready for daily use.'
    }
  ]
};
