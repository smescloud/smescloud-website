import type { GuideArticle } from '../types';

export const configureDomainsAndHttps: GuideArticle = {
  slug: 'domains-and-https',
  title: 'Domains and HTTPS',
  description:
    'Publish your application on a hostname by committing an Ingress and coordinating DNS with SMEsCloud.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 14,
  estimatedMinutes: 7,
  audience: 'Developer using GitOps',
  tags: ['ingress', 'dns', 'https'],
  lastUpdated: '21 September 2026',
  prerequisites: ['Your application deploys successfully through Git.'],
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/deploy-through-git',
    '/guides/managed-kubernetes-namespaces/managed-gitops/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Public traffic enters through the SMEsCloud-managed ingress. You describe the hostname route as an Ingress manifest in Git; SMEsCloud handles the shared entry point and certificate issuance.'
    },
    { type: 'heading', text: 'Add the Ingress manifest' },
    {
      type: 'code',
      language: 'yaml',
      code: 'apiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: <your-app>\n  namespace: <your-namespace>\nspec:\n  rules:\n    - host: your-app.example.com\n      http:\n        paths:\n          - path: /\n            pathType: Prefix\n            backend:\n              service:\n                name: <your-app>\n                port:\n                  number: 80'
    },
    { type: 'heading', text: 'Go live with the hostname' },
    {
      type: 'steps',
      items: [
        'Agree the exact hostname with SMEsCloud support before merging — only registered hostnames receive traffic and certificates.',
        'Merge the Ingress manifest and confirm ArgoCD shows the application Synced and Healthy.',
        'Point your DNS at the target SMEsCloud provides, for example a CNAME for your-app.example.com.',
        'Wait for DNS to propagate and the certificate to be issued.',
        'Verify https://your-app.example.com loads without warnings.'
      ]
    },
    {
      type: 'callout',
      variant: 'warning',
      text: 'Changing the host in Git without telling SMEsCloud breaks the route: the new hostname is not registered and gets no certificate. Coordinate hostname changes before merging them.'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'The URL returns a default 404 page',
          likelyCause: 'The Ingress host does not match the request, or the Service name or port is wrong.',
          check: 'Compare the merged Ingress with your Service manifest.',
          contactWhen: 'If the manifests match but traffic still misses, contact SMEsCloud support.'
        },
        {
          symptom: 'Certificate warning on the new domain',
          likelyCause: 'Certificate not yet issued, or DNS pointing somewhere unexpected.',
          check: 'Verify DNS resolves to the target SMEsCloud gave you and allow issuance time.',
          contactWhen: 'If DNS is correct and the warning persists, contact support to check issuance.'
        }
      ]
    }
  ]
};
