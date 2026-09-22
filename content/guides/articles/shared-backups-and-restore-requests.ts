import type { GuideArticle } from '../types';

export const backupsAndRestoreRequests: GuideArticle = {
  slug: 'backups-and-restore-requests',
  title: 'Backups and restore requests',
  description: 'What SMEsCloud backs up and how to request a restore for your application.',
  category: 'managed-business-applications',
  product: 'shared',
  order: 4,
  estimatedMinutes: 4,
  audience: 'Application administrator',
  tags: ['backups', 'restore', 'support'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-business-applications/data-export',
    '/guides/managed-business-applications/getting-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'SMEsCloud takes backups of managed applications as part of the service. You do not need to schedule or run backups yourself.'
    },
    { type: 'heading', text: 'What is backed up' },
    {
      type: 'list',
      title: 'Typical backup contents',
      items: [
        'The application database, which holds records, settings, and users.',
        'Files uploaded through the application, such as documents and attachments.'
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
        'State which application is affected.',
        'Describe what happened and what data needs to be restored.',
        'Give the point in time you want to return to, as precisely as you can.',
        'SMEsCloud confirms what is possible and schedules the restore with you.'
      ]
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Restores replace current data',
      text: 'A full restore returns the application to an earlier state. Changes made after the restore point are lost, so agree the timing and scope with SMEsCloud before the restore starts.'
    },
    { type: 'heading', text: 'After a restore' },
    {
      type: 'paragraph',
      text: 'Check the affected records as soon as the restore is finished and tell your users that the application is available again. Report anything unexpected to SMEsCloud straight away.'
    }
  ]
};
