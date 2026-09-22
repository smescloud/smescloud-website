import type { GuideArticle } from '../types';

export const requestSupport: GuideArticle = {
  slug: 'get-support',
  title: 'Get Support',
  description:
    'How to contact SMEsCloud support, what information to include, and what to expect in response.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 24,
  estimatedMinutes: 3,
  audience: 'Application developer',
  tags: ['support', 'contact', 'help'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/view-application-logs',
    '/guides/managed-application-hosting/understand-sync-status',
    '/guides/managed-application-hosting/request-a-restore'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'SMEsCloud support handles platform problems, change requests and questions about your hosted application. You can reach support through the contact form at /contact or by email at support@smescloud.com.'
    },
    { type: 'heading', text: 'Before you contact support' },
    {
      type: 'list',
      items: [
        'Check your application status in ArgoCD — Synced or OutOfSync, Healthy or Degraded.',
        'Look at recent application logs around the time of the problem.',
        'Check whether anything changed recently: a deployment, a configuration merge, a DNS change.',
        'Skim the relevant article in this guide series — many common situations have a documented procedure.'
      ]
    },
    { type: 'heading', text: 'What to include' },
    {
      type: 'list',
      items: [
        'Your application name as it appears in ArgoCD, and the environment if you have more than one.',
        'The time the problem started, with timezone, and whether it is still happening.',
        'What you expected and what actually happened.',
        'Relevant log excerpts, the image tag and commit that was running, and any recent changes.',
        'For change requests — resources, domains, storage, restores — state the change you want and the reason.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Never send secrets',
      text: 'Do not include passwords, tokens, private keys or other real secret values in support requests. If a secret needs to change, support will direct you to the approved secrets channel.'
    },
    { type: 'heading', text: 'Urgent problems' },
    {
      type: 'paragraph',
      text: 'For a live outage, say so clearly in the subject or opening line, include the impact, and follow the contact route agreed for urgent issues in your service agreement. If the situation is unclear or getting worse, do not wait for a complete investigation before making contact — early information is more valuable than a perfect report.'
    }
  ]
};
