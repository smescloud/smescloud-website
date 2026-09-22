import type { GuideArticle } from '../types';

export const understandBackupOptions: GuideArticle = {
  slug: 'backup-options',
  title: 'Backup Options',
  description:
    'What backup coverage can apply to your namespace workloads and how restores are handled.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 20,
  estimatedMinutes: 5,
  audience: 'Developer with namespace access',
  tags: ['backup', 'restore', 'data-protection'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/use-persistent-storage',
    '/guides/managed-kubernetes-namespaces/direct-access/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Backup coverage for namespace workloads depends on the scope of your service agreement. This article explains the options conceptually — your contract with SMEsCloud defines what actually applies to you.'
    },
    { type: 'heading', text: 'What can be covered' },
    {
      type: 'list',
      items: [
        'Persistent volumes attached to your workloads.',
        'Kubernetes manifests and configuration in your namespace, so environments can be rebuilt.',
        'Application-level backups (for example database dumps) where agreed.'
      ]
    },
    { type: 'heading', text: 'What you should still do yourself' },
    {
      type: 'list',
      items: [
        'Keep your manifests in your own Git repository so you can always re-apply them.',
        'Export critical business data on your own schedule where the application supports it.',
        'Treat a PersistentVolumeClaim as storage, not as a backup.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'No guaranteed figures here',
      text: 'Backup frequency, retention and recovery times depend on your service scope. This documentation does not define SLA, RPO or RTO numbers — refer to your agreement or ask SMEsCloud.'
    },
    { type: 'heading', text: 'Requesting a restore' },
    {
      type: 'steps',
      items: [
        'Contact SMEsCloud support via /contact or support@smescloud.com as soon as you notice the data loss.',
        'State your namespace, what was lost, and the point in time you want to return to.',
        'SMEsCloud confirms what restore points exist within your service scope and performs the restore.',
        'Verify the restored data in your namespace before resuming normal traffic.'
      ]
    }
  ]
};
