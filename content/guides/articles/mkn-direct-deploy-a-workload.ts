import type { GuideArticle } from '../types';

export const deployAWorkload: GuideArticle = {
  slug: 'deploy-a-workload',
  title: 'Deploy a Workload',
  description:
    'Create a Deployment in your namespace from a YAML manifest and watch it come up.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 9,
  estimatedMinutes: 8,
  audience: 'Developer with namespace access',
  tags: ['deployment', 'kubectl', 'workloads'],
  lastUpdated: '21 September 2026',
  prerequisites: [
    'You can connect to your namespace and have verified your access.'
  ],
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/create-a-service',
    '/guides/managed-kubernetes-namespaces/direct-access/understand-cpu-and-memory-quotas',
    '/guides/managed-kubernetes-namespaces/direct-access/view-pods-and-logs'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'A Deployment keeps a set of identical pods running and replaces them automatically if they fail. You describe the desired state in a YAML manifest and hand it to the API with kubectl apply.'
    },
    { type: 'heading', text: 'Write the manifest' },
    {
      type: 'code',
      language: 'yaml',
      code: 'apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: <your-app>\n  namespace: <your-namespace>\nspec:\n  replicas: 2\n  selector:\n    matchLabels:\n      app: <your-app>\n  template:\n    metadata:\n      labels:\n        app: <your-app>\n    spec:\n      containers:\n        - name: app\n          image: <your-image>:<tag>\n          ports:\n            - containerPort: 8080\n          resources:\n            requests:\n              cpu: 100m\n              memory: 128Mi\n            limits:\n              cpu: 500m\n              memory: 512Mi'
    },
    {
      type: 'callout',
      variant: 'important',
      text: 'Always set resource requests and limits. Namespaces with a quota reject pods that omit them.'
    },
    { type: 'heading', text: 'Apply and watch' },
    {
      type: 'steps',
      items: [
        'Save the manifest to a file, for example deployment.yaml.',
        'Apply it: kubectl apply -f deployment.yaml.',
        'Watch the rollout until it completes.',
        'List the pods to confirm they reach the Running state.'
      ]
    },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl apply -f deployment.yaml\nkubectl rollout status deployment/<your-app> -n <your-namespace>\nkubectl get pods -n <your-namespace>'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'Pods stuck in Pending',
          likelyCause: 'Requested resources exceed what the quota allows.',
          check: 'kubectl describe pod <pod-name> -n <your-namespace> and read the Events section.',
          contactWhen: 'If requests are modest and scheduling still fails, contact SMEsCloud support.'
        },
        {
          symptom: 'Pods in ImagePullBackOff',
          likelyCause: 'Wrong image name or tag, or a private registry without credentials.',
          check: 'Confirm the image reference and that a registry imagePullSecret exists in your namespace.',
          contactWhen: 'If the image is correct and pulls locally, contact support.'
        },
        {
          symptom: 'Pods in CrashLoopBackOff',
          likelyCause: 'The container starts and exits — usually configuration or a missing dependency.',
          check: 'kubectl logs <pod-name> -n <your-namespace> --previous for the crash output.',
          contactWhen: 'Application-level fixes are yours; contact support only if the platform appears involved.'
        }
      ]
    }
  ]
};
