import type { GuideArticle } from '../types';

export const understandBackupsForStatefulWorkloads: GuideArticle = {
  slug: 'backups',
  title: 'Backups',
  description:
    'How backups work for applications with persistent data, what is covered, and what you must not assume.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 21,
  estimatedMinutes: 5,
  audience: 'Technical lead',
  tags: ['backups', 'data', 'stateful'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/configure-persistent-storage',
    '/guides/managed-application-hosting/request-a-restore'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'If your application stores data — on a persistent volume, or in a database managed as part of your workload — backups are arranged as part of your service. The exact scope depends on what was agreed during onboarding for your specific workload.'
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Know your own agreement',
      text: 'Backup coverage, schedule, retention and recovery objectives vary by workload and by agreement. This guide does not guarantee any specific retention period, recovery point objective (RPO) or recovery time objective (RTO). The authoritative answer for your application is what SMEsCloud confirmed in writing during onboarding. If you are unsure, ask.'
    },
    { type: 'heading', text: 'General principles' },
    {
      type: 'list',
      items: [
        'Backups apply to agreed persistent data, not to the container image or the container filesystem, which are recreated from Git and the registry on every deployment.',
        'Backup schedules and retention are set by SMEsCloud as part of the service, not configured by customers.',
        'Backups exist to recover from data loss and corruption events, not as a substitute for your own data export practices.',
        'Your Git repository remains the backup of your application code and manifests — keep it safe and access-controlled.'
      ]
    },
    { type: 'heading', text: 'Your responsibilities' },
    {
      type: 'list',
      items: [
        'Tell SMEsCloud which data is critical and which paths or databases contain it.',
        'Keep critical data on the agreed persistent storage, not on the temporary container filesystem.',
        'Periodically confirm with SMEsCloud that backup coverage still matches what your application actually writes, especially after adding new features that store data.',
        'For compliance or long-term archiving needs, maintain your own exports in addition to platform backups.'
      ]
    },
    {
      type: 'paragraph',
      text: 'When something goes wrong, restores are performed by SMEsCloud in response to a restore request. The next article in this series explains how to make one.'
    }
  ]
};
