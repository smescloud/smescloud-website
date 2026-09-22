import type { GuideArticle } from '../types';

export const requestARestore: GuideArticle = {
  slug: 'restore',
  title: 'Restore',
  description:
    'How to ask SMEsCloud to restore backed-up data, what information to provide, and what happens afterwards.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 22,
  estimatedMinutes: 5,
  audience: 'Technical lead',
  tags: ['restore', 'backups', 'incident'],
  lastUpdated: '21 September 2026',
  prerequisites: ['Backup coverage agreed with SMEsCloud for the affected data'],
  relatedArticles: [
    '/guides/managed-application-hosting/understand-backups-for-stateful-workloads',
    '/guides/managed-application-hosting/roll-back-a-deployment',
    '/guides/managed-application-hosting/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Restores from backup are performed by SMEsCloud. You cannot trigger a restore yourself. A restore is a significant operation — it can overwrite current data — so requests are handled deliberately and confirmed with you before execution.'
    },
    { type: 'heading', text: 'Before you request' },
    {
      type: 'list',
      items: [
        'Confirm the problem is actually data loss or corruption, not an application bug that only looks like missing data.',
        'Identify the point in time you want to return to, as precisely as you can.',
        'Decide what should happen to data written after that point — a restore typically discards it.',
        'If the cause might still be active — for example a buggy version deleting records — fix or roll back the application first, or the restored data will be damaged again.'
      ]
    },
    { type: 'heading', text: 'Making the request' },
    {
      type: 'steps',
      title: 'Request a restore',
      items: [
        'Contact SMEsCloud support and state clearly that you are requesting a data restore.',
        'Provide the application name, the data affected (volume, path or database), and the target point in time.',
        'Explain the cause if known, and what you have already done — for example a rollback — to stop it recurring.',
        'SMEsCloud confirms what backups are available for that point in time and agrees the restore plan and timing with you.',
        'After the restore, verify the data with your own checks before resuming normal traffic.'
      ]
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Restores are not instant and not guaranteed to the minute',
      text: 'Restore time depends on data size and the backups available. The nearest available backup may be older than the exact moment you ask for. SMEsCloud will tell you what point can actually be restored before proceeding.'
    },
    {
      type: 'paragraph',
      text: 'After any restore, review how the loss happened and whether your backup coverage, health checks or release process need to change. SMEsCloud can advise on preventive steps.'
    }
  ]
};
