import type { GuideArticle } from '../types';

export const twentyCrmExportYourData: GuideArticle = {
  slug: 'export-data',
  title: 'Export Data',
  description: 'How to export records from Twenty CRM yourself or request a full export from SMEsCloud.',
  category: 'managed-business-applications',
  product: 'twenty-crm',
  order: 8,
  estimatedMinutes: 4,
  audience: 'Application administrator',
  tags: ['twenty crm', 'export', 'data'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in to Twenty CRM with access to the records you want to export'],
  relatedArticles: [
    '/guides/managed-business-applications/twenty-crm/backups-and-restore-requests',
    '/guides/managed-business-applications/twenty-crm/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'You can export records from Twenty CRM views where the export option is offered. For a complete copy of your data, request a full export from SMEsCloud.'
    },
    { type: 'heading', text: 'Export from a view' },
    {
      type: 'steps',
      title: 'Export records',
      items: [
        'Open the view that holds the records you want, for example People or Companies.',
        'Apply filters so the view shows the records you need.',
        'Open the options menu for the view and choose the export option if it is available.',
        'Save the downloaded file, usually in CSV format.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Export option not visible',
      text: 'The export options you see depend on your Twenty edition and your access level. If no export option is offered, request the export from SMEsCloud instead.'
    },
    { type: 'heading', text: 'Request a full export' },
    {
      type: 'steps',
      title: 'Full export via SMEsCloud',
      items: [
        'Contact SMEsCloud via the contact page or support@smescloud.com.',
        'State that you need a full export of your Twenty CRM workspace, including the database and stored files if required.',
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
