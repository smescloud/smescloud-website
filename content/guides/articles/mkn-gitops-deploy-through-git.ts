import type { GuideArticle } from '../types';

export const deployThroughGit: GuideArticle = {
  slug: 'deploy-through-git',
  title: 'Deploy through Git',
  description:
    'Ship a change by merging it to the tracked branch and watching ArgoCD apply it.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 9,
  estimatedMinutes: 7,
  audience: 'Developer using GitOps',
  tags: ['gitops', 'deploy', 'argocd'],
  lastUpdated: '21 September 2026',
  prerequisites: [
    'You can sign in to ArgoCD and find your application.',
    'Your manifests validate and follow the namespace rules.'
  ],
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/submit-manifest-changes',
    '/guides/managed-kubernetes-namespaces/managed-gitops/roll-back-through-git',
    '/guides/managed-kubernetes-namespaces/managed-gitops/understand-synced-and-outofsync'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Deploying means merging. Once your change lands on the tracked branch, ArgoCD does the cluster work — you watch and verify from the UI.'
    },
    { type: 'heading', text: 'Deploy a change' },
    {
      type: 'steps',
      items: [
        'Merge your reviewed change into the tracked branch.',
        'Open your application in ArgoCD.',
        'Within a few minutes the application shows OutOfSync with your commit as the target.',
        'If sync is automated, watch it apply. If not, press Sync, review the diff summary and confirm.',
        'Wait for the application to return to Synced.',
        'Confirm health reaches Healthy — check the resource tree and pod logs if it lingers in Progressing.',
        'Smoke-test the application at its URL, for example https://your-app.example.com.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Refresh speeds things up',
      text: 'ArgoCD polls Git on an interval. Pressing Refresh on the application makes it check for the new commit immediately instead of waiting.'
    },
    { type: 'heading', text: 'Verify what went live' },
    {
      type: 'paragraph',
      text: 'In the app details or history view, confirm the live revision matches the commit you merged. If it shows an older commit, the sync has not happened yet — check for a failed sync or a manual-sync configuration.'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'The application stays Synced on the old commit',
          likelyCause: 'The merge went to the wrong branch, or ArgoCD has not refreshed yet.',
          check: 'Confirm the commit exists on the tracked branch, then press Refresh in ArgoCD.',
          contactWhen: 'If the tracked branch and path look right but never update, contact SMEsCloud support.'
        },
        {
          symptom: 'Sync succeeds but the site does not change',
          likelyCause: 'The wrong image tag was merged, or the browser is showing a cached page.',
          check: 'Compare the live commit and the image tag in the resource tree with your merge.',
          contactWhen: 'Platform-side caching issues can be raised with support after you verify the manifests.'
        }
      ]
    }
  ]
};
