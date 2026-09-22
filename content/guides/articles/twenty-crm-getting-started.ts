import type { GuideArticle } from '../types';

export const twentyCrmGettingStarted: GuideArticle = {
  slug: 'getting-started',
  title: 'Getting started with Twenty CRM',
  description: 'What your managed Twenty CRM service includes and the first tasks to complete after onboarding.',
  category: 'managed-business-applications',
  product: 'twenty-crm',
  order: 1,
  estimatedMinutes: 5,
  audience: 'Application administrator',
  tags: ['twenty crm', 'onboarding', 'overview'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You have received your SMEsCloud onboarding email with the Twenty CRM URL and initial credentials'],
  relatedArticles: [
    '/guides/managed-business-applications/twenty-crm/accessing-twenty-crm',
    '/guides/managed-business-applications/twenty-crm/configure-your-workspace',
    '/guides/managed-business-applications/twenty-crm/add-users'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Twenty CRM is a customer relationship management application organised around a workspace that holds your people, companies, and opportunities. SMEsCloud runs Twenty CRM for you so you can focus on configuration and daily use.'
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
        'Workspace settings such as name and logo.',
        'Members and their access levels.',
        'Your CRM data: people, companies, opportunities, and tasks.'
      ]
    },
    { type: 'heading', text: 'Complete these tasks first' },
    {
      type: 'steps',
      title: 'Suggested order',
      items: [
        'Sign in to Twenty CRM for the first time.',
        'Configure your workspace name and preferences.',
        'Invite your team members.',
        'Review roles and access for each member.',
        'Decide whether you want a custom domain.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Work through the guides in this order and your Twenty CRM workspace will be ready for daily use.'
    }
  ]
};
