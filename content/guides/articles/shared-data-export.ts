import type { GuideArticle } from '../types';

export const dataExport: GuideArticle = {
  slug: 'data-export',
  title: 'Exporting your data',
  description: 'How to export data from your managed application yourself or request a full export.',
  category: 'managed-business-applications',
  product: 'shared',
  order: 5,
  estimatedMinutes: 4,
  audience: 'Application administrator',
  tags: ['export', 'data', 'portability'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in to your application as an administrator'],
  relatedArticles: [
    '/guides/managed-business-applications/backups-and-restore-requests',
    '/guides/managed-business-applications/getting-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'You can take data out of your application at any time. Most applications have a built-in export for common data, and SMEsCloud can provide a full export on request.'
    },
    { type: 'heading', text: 'Use the built-in export' },
    {
      type: 'steps',
      title: 'Typical steps',
      items: [
        'Sign in as a user with permission to view the data you need.',
        'Open the list or module that holds the data, for example customers, contacts, or invoices.',
        'Look for an export action in the toolbar or list menu.',
        'Choose the format the application offers, usually CSV, and start the export.',
        'Save the downloaded file somewhere safe.'
      ]
    },
    {
      type: 'paragraph',
      text: 'The exact export options differ per product. Check the export guide for your application for the precise steps.'
    },
    { type: 'heading', text: 'Request a full export' },
    {
      type: 'steps',
      title: 'Full export via SMEsCloud',
      items: [
        'Contact SMEsCloud via the contact page or support@smescloud.com.',
        'State which application the export is for and what you need, for example the full database and uploaded files.',
        'SMEsCloud prepares the export and agrees a secure way to hand it over.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Handle exports with care',
      text: 'Exports usually contain personal and business data. Store them securely, share them only with people who need them, and delete them when they are no longer required.'
    }
  ]
};
