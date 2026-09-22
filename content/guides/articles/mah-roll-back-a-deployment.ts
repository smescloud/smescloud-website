import type { GuideArticle } from '../types';

export const rollBackADeployment: GuideArticle = {
  slug: 'rollback',
  title: 'Rollback',
  description:
    'How to return your application to a previous working version using Git and ArgoCD history.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 17,
  estimatedMinutes: 6,
  audience: 'Application developer',
  tags: ['rollback', 'deployment', 'incident'],
  lastUpdated: '21 September 2026',
  prerequisites: ['A previous working version to return to'],
  relatedArticles: [
    '/guides/managed-application-hosting/deploy-a-new-application-version',
    '/guides/managed-application-hosting/understand-sync-status',
    '/guides/managed-application-hosting/view-application-logs'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Because Git is the source of truth, a rollback means returning the desired state in Git to a version that worked. There is no separate rollback mechanism to learn: you undo the change, and the platform follows Git.'
    },
    { type: 'heading', text: 'The concept' },
    {
      type: 'paragraph',
      text: 'Every deployment corresponds to a commit on your deployment branch. Rolling back means making the branch describe the earlier, working state again — usually by reverting the commit that introduced the broken version. ArgoCD then syncs the platform back to that state, just as it does for any other change.'
    },
    { type: 'heading', text: 'Rollback procedure' },
    {
      type: 'steps',
      title: 'Roll back to a previous version',
      items: [
        'Identify the last working image tag, from your Git history or from the sync history in ArgoCD.',
        'Revert the commit that deployed the broken version, or set the image tag in k8s/deployment.yaml back to the last working tag.',
        'Merge the revert to your deployment branch through your normal review process — or, in an emergency, your agreed fast-track process.',
        'Watch ArgoCD until the application returns to Synced and Healthy on the old version.',
        'Verify the site works, then investigate the broken version offline before attempting a new release.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'ArgoCD history as a reference',
      text: 'The history view in ArgoCD records which revisions were synced and when. Use it to confirm exactly which version was running before the problem started, so you roll back to a known-good state rather than guessing.'
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Data changes do not roll back automatically',
      text: 'Rolling back the application does not undo data migrations or changes your broken version made to a database or stored files. If the broken version changed data, contact SMEsCloud support immediately to discuss the situation before rolling anything back.'
    },
    {
      type: 'paragraph',
      text: 'If you cannot complete a rollback yourself — for example the repository state is unclear or multiple changes went out together — contact SMEsCloud support straight away with the application name and the time the problem started.'
    }
  ]
};
