import type { GuideArticle } from '../types';

export const createAService: GuideArticle = {
  slug: 'services',
  title: 'Services',
  description:
    'Give your Deployment a stable internal address with a ClusterIP Service.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 10,
  estimatedMinutes: 6,
  audience: 'Developer with namespace access',
  tags: ['service', 'networking', 'kubectl'],
  lastUpdated: '21 September 2026',
  prerequisites: ['A Deployment is running in your namespace.'],
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/deploy-a-workload',
    '/guides/managed-kubernetes-namespaces/direct-access/publish-an-application'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Pods come and go and their IP addresses change. A Service gives a set of pods one stable name and virtual IP inside the cluster, and load-balances traffic across them.'
    },
    { type: 'heading', text: 'Service types and your namespace' },
    {
      type: 'paragraph',
      text: 'Use ClusterIP Services for your workloads. LoadBalancer and NodePort types touch cluster-level infrastructure and are not part of namespace access — public traffic reaches your app through the shared ingress instead.'
    },
    { type: 'heading', text: 'Define the Service' },
    {
      type: 'code',
      language: 'yaml',
      code: 'apiVersion: v1\nkind: Service\nmetadata:\n  name: <your-app>\n  namespace: <your-namespace>\nspec:\n  type: ClusterIP\n  selector:\n    app: <your-app>\n  ports:\n    - port: 80\n      targetPort: 8080'
    },
    {
      type: 'paragraph',
      text: 'The selector must match the labels on your pods. port is what other workloads connect to; targetPort is the port your container listens on.'
    },
    { type: 'heading', text: 'Apply and verify' },
    {
      type: 'steps',
      items: [
        'Save the manifest and apply it with kubectl apply -f service.yaml.',
        'List services and confirm yours has a ClusterIP.',
        'Check the endpoints — they should list your pod IPs. Empty endpoints mean the selector matches nothing.'
      ]
    },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl get services -n <your-namespace>\nkubectl get endpoints <your-app> -n <your-namespace>'
    },
    {
      type: 'callout',
      variant: 'note',
      text: 'From inside the cluster, other workloads reach your app at http://<your-app>.<your-namespace> — or just http://<your-app> from within the same namespace.'
    }
  ]
};
