import type { GuideArticle } from '../types';

export const espocrmExportYourData: GuideArticle = {
  slug: 'export-data',
  title: 'Export Data',
  description: 'How to export records from EspoCRM yourself or request a full export from SMEsCloud.',
  category: 'managed-business-applications',
  product: 'espocrm',
  order: 11,
  estimatedMinutes: 5,
  audience: 'Application administrator',
  tags: ['espocrm', 'export', 'data'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in to EspoCRM with access to the records you want to export'],
  relatedArticles: [
    '/guides/managed-business-applications/espocrm/backups-and-restore-requests',
    '/guides/managed-business-applications/espocrm/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'EspoCRM lets you export records from list views, for example accounts or contacts. For a complete copy of your data, request a full export from SMEsCloud.'
    },
    { type: 'heading', text: 'Export from a list view' },
    {
      type: 'steps',
      title: 'Export records',
      items: [
        'Open the list of the record type you want, for example Accounts or Contacts.',
        'Apply filters so the list shows the records you need.',
        'Select the records, or choose the option to select all results.',
        'Open the list actions menu and choose Export.',
        'Pick the fields to include and the format, usually CSV or XLSX.',
        'Start the export and save the downloaded file.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Export permission',
      text: 'If the Export action is missing, your role does not include the export permission. An administrator can add it under Administration, Roles.'
    },
    { type: 'heading', text: 'Request a full export' },
    {
      type: 'steps',
      title: 'Full export via SMEsCloud',
      items: [
        'Contact SMEsCloud via the contact page or support@smescloud.com.',
        'State that you need a full export of your EspoCRM instance, including the database and uploaded files if required.',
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
