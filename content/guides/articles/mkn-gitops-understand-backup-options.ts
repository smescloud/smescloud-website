import type { GuideArticle } from '../types';

export const understandBackupOptions: GuideArticle = {
  slug: 'backup-options',
  title: 'Backup Options',
  description:
    'What backup coverage can apply to your GitOps-managed namespace and how restores work.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 15,
  estimatedMinutes: 5,
  audience: 'Developer using GitOps',
  tags: ['backup', 'restore', 'data-protection'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/configure-persistent-storage',
    '/guides/managed-kubernetes-namespaces/managed-gitops/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'GitOps already protects your configuration: every manifest can be rebuilt from the repository. What Git does not protect is the data your workloads write — that is where backup coverage comes in.'
    },
    { type: 'heading', text: 'What Git covers for you' },
    {
      type: 'list',
        items: [
        'All workloads, Services, Ingress routes and ConfigMaps — re-syncable at any time.',
        'The full change history, so any earlier state of the configuration can be restored by reverting commits.',
        'PersistentVolumeClaim declarations — but not the data inside the volumes.'
      ]
    },
    { type: 'heading', text: 'What depends on your service scope' },
    {
      type: 'list',
      items: [
        'Volume backups for the data behind your claims.',
        'Application-level backups such as database dumps.',
        'Retention periods and available restore points.'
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
        'Contact SMEsCloud support via /contact or support@smescloud.com promptly.',
        'State your namespace, what was lost and the point in time you want restored.',
        'SMEsCloud confirms the restore points available within your scope and performs the restore.',
        'Verify the data in your application before resuming normal use — Git remains the source of truth for configuration.'
      ]
    }
  ]
};
