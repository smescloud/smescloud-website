import type { GuideArticle } from '../types';

export const twentyCrmConfigureYourWorkspace: GuideArticle = {
  slug: 'configure-workspace',
  title: 'Configure Workspace',
  description: 'How to set the workspace name, logo, and regional preferences in Twenty CRM.',
  category: 'managed-business-applications',
  product: 'twenty-crm',
  order: 3,
  estimatedMinutes: 4,
  audience: 'Application administrator',
  tags: ['twenty crm', 'workspace', 'settings'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in to Twenty CRM as an administrator'],
  relatedArticles: [
    '/guides/managed-business-applications/twenty-crm/accessing-twenty-crm',
    '/guides/managed-business-applications/twenty-crm/add-users'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Workspace settings apply to everyone who uses your Twenty CRM instance. Set them before inviting the team so new members see a finished environment.'
    },
    { type: 'heading', text: 'Name and branding' },
    {
      type: 'steps',
      title: 'Workspace identity',
      items: [
        'Sign in and open Settings from the main menu.',
        'Open the workspace or general settings section.',
        'Enter your organisation name as the workspace name.',
        'Upload your logo in a common image format such as PNG.',
        'Save the changes.'
      ]
    },
    { type: 'heading', text: 'Regional preferences' },
    {
      type: 'paragraph',
      text: 'Review the available preferences for language, date format, time zone, and currency. Some preferences are set per workspace and some per user; each member can adjust their own display preferences later in their profile settings.'
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Currency choice matters',
      text: 'Changing currency settings after records exist does not convert stored amounts. Confirm the right currency with your finance team before entering real data.'
    }
  ]
};
