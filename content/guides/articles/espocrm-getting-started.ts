import type { GuideArticle } from '../types';

export const espocrmGettingStarted: GuideArticle = {
  slug: 'getting-started',
  title: 'Getting started with EspoCRM',
  description: 'What your managed EspoCRM service includes and the first tasks to complete after onboarding.',
  category: 'managed-business-applications',
  product: 'espocrm',
  order: 1,
  estimatedMinutes: 5,
  audience: 'Application administrator',
  tags: ['espocrm', 'onboarding', 'overview'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You have received your SMEsCloud onboarding email with the EspoCRM URL and initial credentials'],
  relatedArticles: [
    '/guides/managed-business-applications/espocrm/accessing-espocrm',
    '/guides/managed-business-applications/espocrm/set-up-your-administrator',
    '/guides/managed-business-applications/espocrm/configure-basic-crm-settings'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'EspoCRM is a customer relationship management application for tracking accounts, contacts, leads, opportunities, and activities. SMEsCloud runs EspoCRM for you so you can focus on configuration and daily use.'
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
        'User accounts, teams, and roles.',
        'CRM settings such as currency, formats, and language.',
        'Email integration for outbound and inbound mail.',
        'Your CRM data: accounts, contacts, leads, and activities.'
      ]
    },
    { type: 'heading', text: 'Complete these tasks first' },
    {
      type: 'steps',
      title: 'Suggested order',
      items: [
        'Sign in to EspoCRM for the first time.',
        'Secure the administrator account.',
        'Configure the basic CRM settings.',
        'Create users, teams, and roles.',
        'Configure email integration if your team will send mail from the CRM.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Work through the guides in this order and your EspoCRM instance will be ready for daily use.'
    }
  ]
};
