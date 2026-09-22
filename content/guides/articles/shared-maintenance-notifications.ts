import type { GuideArticle } from '../types';

export const maintenanceNotifications: GuideArticle = {
  slug: 'maintenance-notifications',
  title: 'Maintenance notifications',
  description: 'How SMEsCloud communicates planned maintenance and what to expect during a window.',
  category: 'managed-business-applications',
  product: 'shared',
  order: 7,
  estimatedMinutes: 3,
  audience: 'Application administrator',
  tags: ['maintenance', 'notifications', 'availability'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-business-applications/getting-support',
    '/guides/managed-business-applications/accessing-your-application'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Planned maintenance, such as platform updates, is communicated by email to the contact nominated for your service. Unplanned urgent work is communicated the same way whenever possible.'
    },
    { type: 'heading', text: 'What a notice contains' },
    {
      type: 'list',
      title: 'A maintenance notice normally includes',
      items: [
        'The applications affected.',
        'The date and time of the window.',
        'The expected impact, for example a short period of unavailability.',
        'Anything you need to do, if applicable.'
      ]
    },
    { type: 'heading', text: 'During a maintenance window' },
    {
      type: 'paragraph',
      text: 'The application may be briefly unavailable or read-only while work is carried out. Avoid entering important data during the announced window and ask your users to save their work beforehand.'
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'After the window',
      text: 'If the application is still unreachable once the announced window has passed, report it via the contact page or support@smescloud.com.'
    },
    { type: 'heading', text: 'Update your nominated contact' },
    {
      type: 'steps',
      title: 'Keep notices going to the right person',
      items: [
        'Decide who in your organisation should receive maintenance notices.',
        'Email support@smescloud.com with the name and email address of the new contact.',
        'SMEsCloud confirms the change and future notices go to the updated address.'
      ]
    }
  ]
};
