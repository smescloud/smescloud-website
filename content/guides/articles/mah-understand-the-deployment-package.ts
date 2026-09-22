import type { GuideArticle } from '../types';

export const understandTheDeploymentPackage: GuideArticle = {
  slug: 'deployment-package',
  title: 'Deployment Package',
  description:
    'What the deployment package from SMEsCloud contains and how it relates to your own repository.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 3,
  estimatedMinutes: 5,
  audience: 'Application developer',
  tags: ['onboarding', 'manifests', 'repository'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/understand-the-k8s-directory',
    '/guides/managed-application-hosting/copy-the-kubernetes-manifests-into-your-repository'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'During onboarding SMEsCloud prepares a deployment package for your application. The package contains the Kubernetes manifests that describe how your application runs on the platform: which image to start, which port to expose, which health checks to use, and how traffic reaches it.'
    },
    { type: 'heading', text: 'A typical repository layout' },
    {
      type: 'paragraph',
      text: 'The manifests are intended to live in your own Git repository, alongside your application source, in a k8s/ directory:'
    },
    {
      type: 'code',
      language: 'text',
      code: 'repository/\n  application source...\n  k8s/\n    deployment.yaml\n    service.yaml\n    ingress...\n    config...'
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Every package is different',
      text: 'The exact contents of your deployment package depend on the architecture of your workload. A stateless web application, a worker queue and a stateful application each need different manifests. Not every customer receives exactly the same files, and your package may contain more or fewer files than the example above.'
    },
    { type: 'heading', text: 'Who owns what' },
    {
      type: 'list',
      items: [
        'You keep the deployment package in your Git repository, under source control, next to the application it deploys.',
        'You make routine application changes — a new image tag, an updated environment value — by editing these files and pushing to Git.',
        'SMEsCloud maintains the platform definitions behind the scenes and tells you when a change to the manifests is required for platform reasons.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Treat the manifests as part of your codebase. Review changes to them in pull requests the same way you review application code, because an incorrect manifest can take your application offline.'
    }
  ]
};
