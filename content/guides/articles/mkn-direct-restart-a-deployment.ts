import type { GuideArticle } from '../types';

export const restartADeployment: GuideArticle = {
  slug: 'restart-deployments',
  title: 'Restart Deployments',
  description:
    'Roll your pods to pick up new configuration or recover from a stuck state — without downtime where replicas allow.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 18,
  estimatedMinutes: 4,
  audience: 'Developer with namespace access',
  tags: ['deployment', 'restart', 'rollout'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/view-pods-and-logs',
    '/guides/managed-kubernetes-namespaces/direct-access/work-with-configmaps',
    '/guides/managed-kubernetes-namespaces/direct-access/work-with-secrets'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Restarting a Deployment replaces its pods one by one with fresh ones. Use it after changing a ConfigMap or Secret, or when a pod is stuck in a bad state and you want a clean start.'
    },
    { type: 'heading', text: 'Restart and watch' },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl rollout restart deployment/<your-app> -n <your-namespace>\nkubectl rollout status deployment/<your-app> -n <your-namespace>'
    },
    {
      type: 'steps',
      items: [
        'Run the rollout restart command.',
        'Watch the rollout status until it reports success.',
        'Confirm the new pods are Running and ready.',
        'If the rollout hangs, check pod state and events before retrying.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Downtime and replicas',
      text: 'With two or more replicas, pods are replaced gradually and the Service keeps serving. With a single replica, expect a brief gap while the new pod starts.'
    },
    { type: 'heading', text: 'Undo a bad change' },
    {
      type: 'paragraph',
      text: 'If the restart followed a manifest change that broke the application, you can roll back to the previous revision:'
    },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl rollout undo deployment/<your-app> -n <your-namespace>'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'Rollout stuck and status never completes',
          likelyCause: 'New pods fail readiness — bad config, missing Secret, or quota pressure.',
          check: 'kubectl describe pod on the new pods and read the Events section.',
          contactWhen: 'If events point at the platform rather than your workload, contact SMEsCloud support.'
        }
      ]
    }
  ]
};
