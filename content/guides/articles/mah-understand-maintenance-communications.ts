import type { GuideArticle } from '../types';

export const understandMaintenanceCommunications: GuideArticle = {
  slug: 'maintenance',
  title: 'Maintenance',
  description:
    'How SMEsCloud communicates planned maintenance and incidents, and what you should do when you receive a notice.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 23,
  estimatedMinutes: 4,
  audience: 'Technical lead',
  tags: ['maintenance', 'communications', 'operations'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/understand-monitoring-and-alerts',
    '/guides/managed-application-hosting/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'SMEsCloud maintains the platform continuously: security patches, platform upgrades and infrastructure work. Most maintenance is invisible to you. When work might affect your application, SMEsCloud tells you in advance through the contact channels agreed during onboarding.'
    },
    { type: 'heading', text: 'Types of communication' },
    {
      type: 'list',
      items: [
        'Planned maintenance notices — sent in advance when work may cause brief restarts, short unavailability or reduced redundancy. The notice states the window, the expected impact and whether any action is needed from you.',
        'Incident communications — sent during unplanned disruption affecting your service, with updates as the situation develops and a summary afterwards.',
        'Advisories — information that does not require action, such as completed upgrades or upcoming changes to the service.'
      ]
    },
    { type: 'heading', text: 'What to do when you receive a notice' },
    {
      type: 'steps',
      title: 'Handling a maintenance notice',
      items: [
        'Read the window and expected impact, and note it in your team calendar.',
        'Avoid scheduling your own releases or campaigns inside the maintenance window.',
        'If the window clashes with a critical business event, contact SMEsCloud support as early as possible to discuss options.',
        'After the window, check your application in ArgoCD — it should be Synced and Healthy — and smoke-test key journeys.',
        'Report anything abnormal through support, referencing the maintenance window.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Keep your contacts current',
      text: 'Maintenance and incident communications go to the contacts registered during onboarding. If the right people leave or change roles, update your contact details with SMEsCloud. A notice nobody reads is a notice nobody acts on.'
    }
  ]
};
