import type { GuideArticle } from '../types';

export const submitManifestChanges: GuideArticle = {
  slug: 'submit-manifest-changes',
  title: 'Submit manifest changes',
  description:
    'Propose, review and merge manifest changes so ArgoCD can apply them to your namespace.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 4,
  estimatedMinutes: 6,
  audience: 'Developer using GitOps',
  tags: ['gitops', 'git', 'review'],
  lastUpdated: '21 September 2026',
  prerequisites: [
    'Your repository, path and tracked branch are set up with SMEsCloud.',
    'Your manifests validate and fit the namespace rules.'
  ],
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/prepare-kubernetes-manifests',
    '/guides/managed-kubernetes-namespaces/managed-gitops/deploy-through-git'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Every change to your running environment starts as a change to the tracked branch in Git. Working through branches and merge requests gives you review, history and an easy way back.'
    },
    { type: 'heading', text: 'The change process' },
    {
      type: 'steps',
      items: [
        'Create a short-lived branch from the tracked branch.',
        'Make your manifest edits and commit with a message that says what and why.',
        'Push the branch and open a merge request.',
        'Have a teammate review the diff — especially image tags, resource requests and hostnames.',
        'Merge into the tracked branch.',
        'Watch the application in ArgoCD as it picks up the new commit.'
      ]
    },
    {
      type: 'code',
      language: 'bash',
      code: 'git checkout -b update-image-tag\n# edit manifests\ngit add .\ngit commit -m "Bump app image to <new-tag>"\ngit push -u origin update-image-tag'
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Small merges, often',
      text: 'Small, frequent merges are easier to review, easier to roll back and easier to match to a symptom when something breaks.'
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'The tracked branch is production',
      text: 'Whatever lands on the tracked branch is applied to your namespace. Protect the branch with reviews, and avoid committing directly to it.'
    },
    {
      type: 'paragraph',
      text: 'After merging, continue to the deploy-through-Git article to confirm the rollout in ArgoCD.'
    }
  ]
};
