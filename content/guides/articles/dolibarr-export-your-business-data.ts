import type { GuideArticle } from '../types';

export const dolibarrExportYourBusinessData: GuideArticle = {
  slug: 'export-data',
  title: 'Export Data',
  description: 'How to export data from Dolibarr yourself or request a full export from SMEsCloud.',
  category: 'managed-business-applications',
  product: 'dolibarr',
  order: 11,
  estimatedMinutes: 5,
  audience: 'Application administrator',
  tags: ['dolibarr', 'export', 'data'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in to Dolibarr as an administrator or a user with export rights'],
  relatedArticles: [
    '/guides/managed-business-applications/dolibarr/backups-and-restore-requests',
    '/guides/managed-business-applications/dolibarr/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Dolibarr includes an export assistant for common datasets. For a complete copy of your data, request a full export from SMEsCloud.'
    },
    { type: 'heading', text: 'Use the Dolibarr export assistant' },
    {
      type: 'steps',
      title: 'Export a dataset',
      items: [
        'Sign in and open Home, then Tools, then New export.',
        'Choose the dataset you want, for example third parties, products, or invoices.',
        'Select the fields to include.',
        'Pick the export format, usually CSV.',
        'Run the export and download the file.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Export tool not visible',
      text: 'If you cannot see the export tool, the Export module may not be enabled or your account may lack permission. An administrator can enable it under Home, Setup, Modules/Applications.'
    },
    { type: 'heading', text: 'Request a full export' },
    {
      type: 'steps',
      title: 'Full export via SMEsCloud',
      items: [
        'Contact SMEsCloud via the contact page or support@smescloud.com.',
        'State that you need a full export of your Dolibarr instance, including the database and uploaded documents if required.',
        'SMEsCloud prepares the export and agrees a secure way to hand it over.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Handle exports with care',
      text: 'Exports contain business and personal data. Store them securely, share them only with people who need them, and delete them when they are no longer required.'
    }
  ]
};
