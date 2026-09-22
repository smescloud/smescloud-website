import type { GuideArticle } from '../types';

export const viewPodsAndLogs: GuideArticle = {
  slug: 'pods-and-logs',
  title: 'Pods and Logs',
  description:
    'Inspect the state of your workloads and read container logs with kubectl.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 17,
  estimatedMinutes: 5,
  audience: 'Developer with namespace access',
  tags: ['kubectl', 'logs', 'troubleshooting'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/deploy-a-workload',
    '/guides/managed-kubernetes-namespaces/direct-access/restart-a-deployment'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Most day-to-day diagnosis in your namespace starts with two questions: what state are my pods in, and what are the containers logging?'
    },
    { type: 'heading', text: 'Check pod state' },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl get pods -n <your-namespace>\nkubectl get pods -n <your-namespace> -o wide'
    },
    {
      type: 'paragraph',
      text: 'Healthy pods show Running with all containers ready (for example 1/1). Anything else — Pending, CrashLoopBackOff, Error — needs a closer look.'
    },
    { type: 'heading', text: 'Describe a pod' },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl describe pod <pod-name> -n <your-namespace>'
    },
    {
      type: 'paragraph',
      text: 'The Events section at the bottom tells you what Kubernetes itself saw: scheduling failures, image pull errors, probe failures and restarts.'
    },
    { type: 'heading', text: 'Read logs' },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl logs <pod-name> -n <your-namespace>\nkubectl logs <pod-name> -n <your-namespace> --previous\nkubectl logs -f <pod-name> -n <your-namespace>'
    },
    {
      type: 'list',
      items: [
        'Plain logs shows the current container output.',
        '--previous shows the log of the last crashed container — essential for CrashLoopBackOff.',
        '-f follows the log live; press Ctrl+C to stop.'
      ]
    },
    { type: 'heading', text: 'Watch resource usage' },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl top pods -n <your-namespace>'
    },
    {
      type: 'callout',
      variant: 'note',
      text: 'Logs are only kept for running and recently terminated containers. For long-term log retention, ship application logs to your own logging stack or discuss options with SMEsCloud.'
    }
  ]
};
