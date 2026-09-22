import type { GuideArticle } from '../types';

export const understandMonitoringAndAlerts: GuideArticle = {
  slug: 'monitoring-and-alerts',
  title: 'Monitoring and Alerts',
  description:
    'What SMEsCloud monitors for your application, how alerts work, and which signals remain your responsibility.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 19,
  estimatedMinutes: 5,
  audience: 'Technical lead',
  tags: ['monitoring', 'alerts', 'operations'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/configure-health-checks',
    '/guides/managed-application-hosting/understand-maintenance-communications',
    '/guides/managed-application-hosting/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'SMEsCloud monitors the platform and the running state of your application around the clock. Monitoring is part of the managed service — you do not need to set up your own platform monitoring.'
    },
    { type: 'heading', text: 'What SMEsCloud monitors' },
    {
      type: 'list',
      items: [
        'Platform health — the Kubernetes platform itself, networking and ingress.',
        'Application availability — whether your application passes its health checks and serves traffic.',
        'Resource usage — CPU, memory and storage consumption against the resources allocated to you.',
        'Certificate and domain expiry for configured hostnames.'
      ]
    },
    { type: 'heading', text: 'How alerts reach you' },
    {
      type: 'paragraph',
      text: 'When monitoring detects a problem with your application, SMEsCloud responds according to your service agreement and contacts you through the channels agreed during onboarding where your action or awareness is needed. Keep those contact details current — alerts are only useful if they reach someone who can act.'
    },
    { type: 'heading', text: 'What remains your responsibility' },
    {
      type: 'list',
      items: [
        'Application-level correctness — whether your application returns the right answers, not just whether it is up.',
        'Business metrics and user journeys, which platform monitoring cannot see.',
        'The health endpoints themselves — monitoring is only as good as the probes you configure.',
        'Third-party services your application depends on, unless covered by your agreement.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Report what you see',
      text: 'If you notice a problem before an alert reaches you — for example users reporting errors while the application shows Healthy — treat it as a signal that your health checks are too shallow. Improve the probe, and report the incident through support.'
    }
  ]
};
