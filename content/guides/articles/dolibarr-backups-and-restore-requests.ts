import type { GuideArticle } from '../types';

export const dolibarrBackupsAndRestoreRequests: GuideArticle = {
  slug: 'backups-and-restore',
  title: 'Backups and Restore',
  description: 'What SMEsCloud backs up for Dolibarr and how to request a restore.',
  category: 'managed-business-applications',
  product: 'dolibarr',
  order: 10,
  estimatedMinutes: 4,
  audience: 'Application administrator',
  tags: ['dolibarr', 'backups', 'restore'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-business-applications/dolibarr/export-your-business-data',
    '/guides/managed-business-applications/dolibarr/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'SMEsCloud takes backups of your Dolibarr instance as part of the managed service. You do not need to schedule or run backups yourself.'
    },
    { type: 'heading', text: 'What is backed up' },
    {
      type: 'list',
      items: [
        'The Dolibarr database: third parties, invoices, products, users, and settings.',
        'Uploaded documents and attachments stored by Dolibarr.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Retention and recovery times',
      text: 'Backup retention and the time needed to complete a restore depend on your service scope. If you need specific commitments, raise this with SMEsCloud when agreeing your service.'
    },
    { type: 'heading', text: 'Request a restore' },
    {
      type: 'steps',
      title: 'How to request a restore',
      items: [
        'Contact SMEsCloud via the contact page or support@smescloud.com.',
        'State that the request concerns your Dolibarr instance and give its address.',
        'Describe what happened and which data needs to be restored.',
        'Give the point in time you want to return to, as precisely as you can.',
        'SMEsCloud confirms what is possible and schedules the restore with you.'
      ]
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Restores replace current data',
      text: 'A full restore returns Dolibarr to an earlier state. Records created or changed after the restore point are lost, so agree the timing and scope with SMEsCloud before the restore starts.'
    },
    {
      type: 'paragraph',
      text: 'After the restore, check the affected records straight away and tell your users the system is available again.'
    }
  ]
};
