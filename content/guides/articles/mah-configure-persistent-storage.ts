import type { GuideArticle } from '../types';

export const configurePersistentStorage: GuideArticle = {
  slug: 'persistent-storage',
  title: 'Persistent Storage',
  description:
    'When your application needs persistent storage, how it is provisioned and what the limits are.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 10,
  estimatedMinutes: 6,
  audience: 'Technical lead',
  tags: ['storage', 'stateful', 'data'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/understand-backups-for-stateful-workloads',
    '/guides/managed-application-hosting/request-cpu-or-memory-changes',
    '/guides/managed-application-hosting/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Containers on the platform have temporary local disk that is wiped on every restart. If your application writes files that must survive restarts and redeployments — uploads, generated documents, data files — it needs persistent storage.'
    },
    { type: 'heading', text: 'How persistent storage works' },
    {
      type: 'paragraph',
      text: 'Persistent storage is defined through a PersistentVolumeClaim: a manifest that requests a volume of a given size. The deployment manifest then mounts that volume into your container at a specific path, for example /data. Anything your application writes under that path persists.'
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Provisioned during onboarding or by request',
      text: 'Persistent storage is sized and provisioned by SMEsCloud based on your workload. Do not add storage manifests to your repository on your own — request storage through SMEsCloud support so it is provisioned correctly and included in any agreed backup arrangements.'
    },
    { type: 'heading', text: 'Design your application for it' },
    {
      type: 'list',
      items: [
        'Write all files that must persist to the single agreed mount path, not scattered across the filesystem.',
        'Assume the container filesystem outside the mount path is temporary.',
        'Prefer external managed databases and object storage for primary data where possible; a single mounted volume suits files, not high-write databases.',
        'Keep growth in mind — estimate how fast the volume will fill and plan clean-up or expansion.'
      ]
    },
    { type: 'heading', text: 'Changing the size' },
    {
      type: 'paragraph',
      text: 'Volume sizes are changed by SMEsCloud. If you are running out of space, contact support with the current size, the growth rate you are seeing, and the size you expect to need. Expansions are planned changes, not instant operations.'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'Application loses uploaded files after a redeployment',
          likelyCause: 'Files are being written outside the mounted persistent path',
          check: 'Confirm your application writes to the exact mount path defined in the deployment manifest',
          contactWhen: 'The application writes to the correct path but files still disappear'
        }
      ]
    }
  ]
};
