import type { GuideArticle } from '../types';

export const understandTheK8sDirectory: GuideArticle = {
  slug: 'kubernetes-manifests',
  title: 'Kubernetes Manifests',
  description:
    'What each kind of file in your k8s/ directory does and when you would edit it.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 4,
  estimatedMinutes: 6,
  audience: 'Application developer',
  tags: ['kubernetes', 'manifests', 'repository'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/understand-the-deployment-package',
    '/guides/managed-application-hosting/configure-health-checks',
    '/guides/managed-application-hosting/configure-your-domain'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'The k8s/ directory in your repository holds the Kubernetes manifests for your application. Each file describes one piece of the deployment. You do not need to be a Kubernetes expert, but knowing what each file is for helps you make safe changes.'
    },
    { type: 'heading', text: 'The common files' },
    {
      type: 'list',
      items: [
        'deployment.yaml — describes how your application runs: the container image and tag, the number of replicas, resource requests, and health probes. This is the file you edit most often, for example to deploy a new image tag.',
        'service.yaml — defines how traffic is routed to your application pods inside the platform, including the port mapping.',
        'ingress — routes external HTTPS traffic from your domain, for example your-app.example.com, to the Service. Present for web-facing workloads.',
        'config — configuration files such as ConfigMaps for non-secret environment variables. Present when your application needs them.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Your directory may look different',
      text: 'The files you receive depend on your workload architecture. A background worker may have no ingress. A stateful application may have extra storage manifests. Do not copy files from examples or other projects into your directory without reviewing them with SMEsCloud.'
    },
    { type: 'heading', text: 'Rules for editing' },
    {
      type: 'list',
      items: [
        'Change image tags, replica counts within agreed limits, and non-secret configuration values as part of normal releases.',
        'Do not rename files or change metadata such as names and labels without telling SMEsCloud — the GitOps tooling references them.',
        'Never put real secret values in any file in this directory. Secrets are handled through a separate process.',
        'If you are unsure whether a change is safe, ask SMEsCloud support before merging it.'
      ]
    }
  ]
};
