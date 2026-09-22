import type { GuideArticle } from '../types';

export const troubleshootAFailedSync: GuideArticle = {
  slug: 'failed-sync-troubleshooting',
  title: 'Failed Sync Troubleshooting',
  description:
    'Work out why ArgoCD could not apply your Git changes and how to get back to green.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 11,
  estimatedMinutes: 8,
  audience: 'Developer using GitOps',
  tags: ['argocd', 'sync', 'troubleshooting'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/understand-synced-and-outofsync',
    '/guides/managed-kubernetes-namespaces/managed-gitops/roll-back-through-git',
    '/guides/managed-kubernetes-namespaces/managed-gitops/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'A failed sync means ArgoCD tried to apply your manifests and the cluster refused. The application shows the failure with a message per resource — start there.'
    },
    { type: 'heading', text: 'Read the failure' },
    {
      type: 'steps',
      items: [
        'Open the application in ArgoCD.',
        'Open the sync result or the failed resource node.',
        'Read the message — it is the Kubernetes API\u2019s own error, quoted verbatim.',
        'Match the message to one of the common causes below.'
      ]
    },
    { type: 'heading', text: 'Common causes' },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: '"exceeded quota" in the sync message',
          likelyCause: 'The change requests more CPU, memory or storage than your namespace quota allows.',
          check: 'Review the resource requests in the merged manifests against your current usage.',
          contactWhen: 'If the workload genuinely needs more, request a quota increase from SMEsCloud support.'
        },
        {
          symptom: '"forbidden" mentioning a cluster-scoped resource',
          likelyCause: 'The manifests include something outside your namespace, such as a ClusterRole or a reference to another namespace.',
          check: 'Remove cluster-scoped resources from the tracked directory; keep everything namespace-scoped.',
          contactWhen: 'If you believe the resource should be allowed, ask support — never work around it.'
        },
        {
          symptom: 'YAML parse or "unable to decode" errors',
          likelyCause: 'A syntax error slipped into the tracked branch.',
          check: 'Validate the YAML locally, fix on a branch and merge the correction.',
          contactWhen: 'Not needed — this is fixable in Git.'
        },
        {
          symptom: 'Sync succeeds but health drops to Degraded',
          likelyCause: 'The applied manifests describe something that cannot run — bad image tag, missing Secret.',
          check: 'Open the unhealthy node for events and pod logs.',
          contactWhen: 'If events point to platform components rather than your workload, contact support.'
        }
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      text: 'A broken commit on the tracked branch blocks later syncs too. Fix forward with a correcting merge, or revert the bad commit — do not leave the branch broken while you investigate.'
    }
  ]
};
