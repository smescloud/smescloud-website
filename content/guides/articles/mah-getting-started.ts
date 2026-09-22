import type { GuideArticle } from '../types';

export const gettingStarted: GuideArticle = {
  slug: 'getting-started',
  title: 'Getting started with Managed Application Hosting',
  description:
    'An overview of how SMEsCloud Managed Application Hosting works and what you will do in this guide series.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 1,
  estimatedMinutes: 5,
  audience: 'Application developer',
  tags: ['overview', 'onboarding', 'gitops'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/what-smescloud-needs-from-your-application',
    '/guides/managed-application-hosting/understand-the-deployment-package',
    '/guides/managed-application-hosting/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Managed Application Hosting means SMEsCloud runs your containerised application on our Kubernetes platform. You keep your application source code in your own Git repository. SMEsCloud operates the underlying platform, the deployment pipeline, monitoring and maintenance.'
    },
    {
      type: 'paragraph',
      text: 'This guide series walks you through the operating model: what we need from you, how your repository is organised, how changes reach the platform, and how to get help when you need it.'
    },
    { type: 'heading', text: 'How the service works' },
    {
      type: 'list',
      items: [
        'You develop your application and package it as a container image.',
        'Your Git repository holds your application source and a k8s/ directory with Kubernetes manifests that describe how the application should run.',
        'Where Managed GitOps is included in your plan, ArgoCD watches your repository and applies changes to the platform automatically.',
        'SMEsCloud operates the platform: the Kubernetes clusters, networking, TLS certificates, monitoring, backups for agreed stateful workloads, and security patching.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'You do not get cluster access',
      text: 'Managed Application Hosting does not include kubectl access or direct access to the Kubernetes cluster. You operate your application through Git and, where included, the ArgoCD web interface. Platform-level changes are made by SMEsCloud.'
    },
    { type: 'heading', text: 'What you are responsible for' },
    {
      type: 'list',
      items: [
        'Your application code and its container image.',
        'Keeping application dependencies patched and secure.',
        'Telling SMEsCloud about the runtime requirements of your application (ports, health endpoints, environment variables, storage).',
        'Requesting platform changes such as CPU, memory, domain or scaling adjustments.'
      ]
    },
    { type: 'heading', text: 'What SMEsCloud is responsible for' },
    {
      type: 'list',
      items: [
        'Running and maintaining the Kubernetes platform.',
        'Applying your manifests through the agreed GitOps process.',
        'TLS certificate issuance and renewal for your configured domains.',
        'Platform monitoring, incident response and maintenance communications.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Start with the next article to learn what information SMEsCloud needs about your application before anything can be deployed.'
    }
  ]
};
