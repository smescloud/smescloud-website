import type { GuideArticle } from '../types';

export const espocrmConfigureBasicCrmSettings: GuideArticle = {
  slug: 'crm-configuration',
  title: 'CRM Configuration',
  description: 'How to set company name, currency, formats, and language in EspoCRM.',
  category: 'managed-business-applications',
  product: 'espocrm',
  order: 6,
  estimatedMinutes: 5,
  audience: 'Application administrator',
  tags: ['espocrm', 'settings', 'configuration'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in to EspoCRM as an administrator'],
  relatedArticles: [
    '/guides/managed-business-applications/espocrm/set-up-your-administrator',
    '/guides/managed-business-applications/espocrm/configure-email-integration'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'The system settings control defaults for the whole instance. Set them once, before you import or enter much data, so lists and documents look consistent.'
    },
    { type: 'heading', text: 'Set the basics' },
    {
      type: 'steps',
      title: 'System settings',
      items: [
        'Sign in as an administrator and open the Administration panel.',
        'Open Settings.',
        'Enter your company name and upload a logo if you want it shown in the interface.',
        'Set the default currency and the currency list your business uses.',
        'Set the date format, time format, time zone, and first day of the week.',
        'Set the default language for the instance.',
        'Save the settings.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Users can adjust some display preferences, such as language and time zone, in their own preferences. The system settings remain the default for new users.'
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Currency choice matters',
      text: 'Changing the default currency after records exist does not convert stored amounts. Confirm the right currency with your finance team before entering real data.'
    }
  ]
};
