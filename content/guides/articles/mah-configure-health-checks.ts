import type { GuideArticle } from '../types';

export const configureHealthChecks: GuideArticle = {
  slug: 'health-checks',
  title: 'Health Checks',
  description:
    'How readiness and liveness probes keep your application available and how to configure them correctly.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 8,
  estimatedMinutes: 6,
  audience: 'Application developer',
  tags: ['health-checks', 'probes', 'reliability'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/configure-application-ports',
    '/guides/managed-application-hosting/understand-sync-status',
    '/guides/managed-application-hosting/view-application-logs'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'The platform uses two kinds of health checks, called probes, to decide how to treat your application. Getting these right is one of the most important parts of a reliable deployment.'
    },
    {
      type: 'list',
      items: [
        'Readiness probe — tells the platform your application is ready to receive traffic. Until readiness passes, no requests are sent to the new instance. This protects users during deployments and restarts.',
        'Liveness probe — tells the platform your application is still working. If liveness fails repeatedly, the platform restarts the container to recover it.'
      ]
    },
    { type: 'heading', text: 'What your application must provide' },
    {
      type: 'paragraph',
      text: 'The simplest setup is an HTTP endpoint such as /healthz that returns a 200 status when the application is healthy. For readiness, the endpoint should also fail when a critical dependency — such as a database the application cannot work without — is unavailable.'
    },
    {
      type: 'code',
      language: 'yaml',
      code: 'readinessProbe:\n  httpGet:\n    path: /healthz\n    port: 8080\n  initialDelaySeconds: 5\n  periodSeconds: 10\nlivenessProbe:\n  httpGet:\n    path: /healthz\n    port: 8080\n  initialDelaySeconds: 15\n  periodSeconds: 20'
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Use your real values',
      text: 'The snippet above is generic. Your deployment package contains probes with the path and port agreed during onboarding. Adjust timing values only if you understand how long your application genuinely needs to start.'
    },
    { type: 'heading', text: 'Common mistakes' },
    {
      type: 'list',
      items: [
        'Pointing the probe at a path that redirects or requires login — the probe must return 200 directly.',
        'Making the liveness probe depend on external services — a slow third-party API then causes pointless restarts.',
        'Setting initialDelaySeconds too low for a slow-starting application, causing restart loops.'
      ]
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'New version never becomes Healthy in ArgoCD',
          likelyCause: 'The readiness probe path or port is wrong, so the new instance never reports ready',
          check: 'Confirm the probe path and port in your deployment manifest match a working endpoint in your container',
          contactWhen: 'The endpoint works in local testing but readiness still fails on the platform'
        },
        {
          symptom: 'Application restarts repeatedly',
          likelyCause: 'The liveness probe is failing, or the application crashes shortly after startup',
          check: 'Review application logs and confirm the health endpoint responds within the probe timeout',
          contactWhen: 'The health endpoint responds correctly but restarts continue'
        }
      ]
    }
  ]
};
