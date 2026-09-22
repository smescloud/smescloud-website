import type { GuideArticle } from '../types';

export const viewApplicationLogs: GuideArticle = {
  slug: 'logs',
  title: 'Logs',
  description:
    'How to read your application logs through ArgoCD and what to capture when reporting a problem.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 18,
  estimatedMinutes: 5,
  audience: 'Application developer',
  tags: ['logs', 'troubleshooting', 'argocd'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/find-your-application-in-argocd',
    '/guides/managed-application-hosting/understand-sync-status',
    '/guides/managed-application-hosting/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Your application should write its logs to standard output and standard error — the normal console output of the container. The platform collects this output and makes it available to you. Do not write application logs only to files inside the container, because the container filesystem is wiped on every restart.'
    },
    { type: 'heading', text: 'Reading logs in ArgoCD' },
    {
      type: 'steps',
      title: 'View logs for your application',
      items: [
        'Sign in to ArgoCD and open your application from the applications list.',
        'In the resource tree, select one of the running pods for your application.',
        'Open the logs view to see recent output from that pod.',
        'If you run more than one replica, check each pod — requests are spread across them, so an error may appear in only one.',
        'Narrow the time window around the problem you are investigating.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Logs are recent, not permanent',
      text: 'The logs view is for recent operational output. It is not a long-term log archive. If you need historical analysis, build application-level logging to an external service, or discuss options with SMEsCloud.'
    },
    { type: 'heading', text: 'What to capture when reporting a problem' },
    {
      type: 'list',
      items: [
        'The exact time the problem occurred, with timezone.',
        'The relevant log lines around that time, copied as text.',
        'The image tag and commit that was running.',
        'What you expected to happen and what actually happened.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Attaching this information to a support request saves a round trip and lets SMEsCloud investigate immediately. See the request-support article for the full contact procedure.'
    }
  ]
};
