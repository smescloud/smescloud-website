import type { GuideArticle } from '../types';

export const publishAnApplication: GuideArticle = {
  slug: 'domains-and-https',
  title: 'Domains and HTTPS',
  description:
    'Expose your Service to the internet through the SMEsCloud-managed ingress.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 11,
  estimatedMinutes: 8,
  audience: 'Developer with namespace access',
  tags: ['ingress', 'https', 'publishing'],
  lastUpdated: '21 September 2026',
  prerequisites: [
    'A Deployment and ClusterIP Service are running in your namespace.'
  ],
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/create-a-service',
    '/guides/managed-kubernetes-namespaces/direct-access/configure-a-custom-domain'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Public traffic enters the cluster through a shared ingress controller that SMEsCloud operates. You publish an application by creating an Ingress resource in your namespace that routes a hostname to your Service.'
    },
    { type: 'heading', text: 'Create the Ingress' },
    {
      type: 'code',
      language: 'yaml',
      code: 'apiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: <your-app>\n  namespace: <your-namespace>\nspec:\n  rules:\n    - host: your-app.example.com\n      http:\n        paths:\n          - path: /\n            pathType: Prefix\n            backend:\n              service:\n                name: <your-app>\n                port:\n                  number: 80'
    },
    {
      type: 'steps',
      items: [
        'Replace the host with the hostname agreed with SMEsCloud for your application.',
        'Apply the manifest with kubectl apply -f ingress.yaml.',
        'Confirm the Ingress exists and shows the host.',
        'Ask SMEsCloud to confirm the DNS and TLS side is in place, then browse to https://your-app.example.com.'
      ]
    },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl get ingress -n <your-namespace>\nkubectl describe ingress <your-app> -n <your-namespace>'
    },
    {
      type: 'callout',
      variant: 'important',
      text: 'The hostname must be one SMEsCloud has registered for your namespace. Arbitrary hostnames will not receive traffic or certificates.'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'The hostname returns a default backend or 404 page',
          likelyCause: 'The Ingress host does not match the request, or the Service name/port is wrong.',
          check: 'Compare the Ingress rule with kubectl get service <your-app> -n <your-namespace>.',
          contactWhen: 'If the rule matches but traffic still misses, contact SMEsCloud support.'
        },
        {
          symptom: 'Browser shows a certificate warning',
          likelyCause: 'TLS has not been issued for the hostname yet.',
          check: 'Allow time after the hostname is registered; certificates are issued automatically.',
          contactWhen: 'If the warning persists, contact support to check certificate issuance.'
        }
      ]
    }
  ]
};
