import type { GuideArticle } from '../types';

export const whatSmescloudNeedsFromYourApplication: GuideArticle = {
  slug: 'application-requirements',
  title: 'Application Requirements',
  description:
    'The technical information you must provide so SMEsCloud can deploy and operate your application correctly.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 2,
  estimatedMinutes: 6,
  audience: 'Technical lead',
  tags: ['onboarding', 'requirements', 'configuration'],
  lastUpdated: '21 September 2026',
  prerequisites: ['Read Getting started with Managed Application Hosting'],
  relatedArticles: [
    '/guides/managed-application-hosting/getting-started',
    '/guides/managed-application-hosting/container-image-and-registry-requirements',
    '/guides/managed-application-hosting/environment-variables-and-secrets'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Before SMEsCloud can run your application, we need a clear picture of how it starts, how it behaves and what it depends on. You provide this during onboarding and keep it up to date as your application changes.'
    },
    { type: 'heading', text: 'The information checklist' },
    {
      type: 'list',
      title: 'Tell SMEsCloud:',
      items: [
        'Container image location — the registry, image name and how images are tagged, for example ghcr.io/yourorg/your-app:tag.',
        'Listening port — the port your application listens on inside the container.',
        'Health endpoints — HTTP paths that report whether the application is ready to serve traffic and whether it is still alive, for example /healthz.',
        'Environment variables — the configuration your application expects, and which values are secrets.',
        'Storage needs — whether the application writes files that must survive restarts, and roughly how much space it needs.',
        'External dependencies — databases, APIs or other services the application talks to.',
        'Expected traffic — a rough idea of request volume so resources can be sized sensibly.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Be accurate about ports and health checks',
      text: 'Most deployment problems during onboarding come from a wrong port number or a missing health endpoint. Verify both locally in a container before handing the details over.'
    },
    { type: 'heading', text: 'Why this matters' },
    {
      type: 'paragraph',
      text: 'SMEsCloud turns this information into Kubernetes manifests: a Deployment that runs your image, a Service that routes traffic to the right port, probes that check your health endpoints, and storage or secret wiring where needed. Wrong inputs produce a wrong deployment, so treat this checklist as part of your application documentation.'
    },
    {
      type: 'paragraph',
      text: 'If any of these details change later — for example you add a new required environment variable — update your repository configuration and tell SMEsCloud through the support channel so the change is applied safely.'
    }
  ]
};
