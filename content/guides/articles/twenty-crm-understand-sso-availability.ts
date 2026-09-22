import type { GuideArticle } from '../types';

export const twentyCrmUnderstandSsoAvailability: GuideArticle = {
  slug: 'sso-availability',
  title: 'SSO Availability',
  description: 'What determines whether single sign-on is available for your Twenty CRM workspace.',
  category: 'managed-business-applications',
  product: 'twenty-crm',
  order: 9,
  estimatedMinutes: 3,
  audience: 'Application administrator',
  tags: ['twenty crm', 'sso', 'authentication'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-business-applications/twenty-crm/configure-roles-and-access',
    '/guides/managed-business-applications/twenty-crm/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Single sign-on (SSO) lets users sign in to Twenty CRM with your organisation’s identity provider instead of a separate password. Whether SSO is available for your workspace depends on two things.'
    },
    {
      type: 'list',
      title: 'What decides SSO availability',
      items: [
        'The applicable Twenty edition and its licensing: SSO options differ between Twenty editions, and some options may require a paid Twenty plan.',
        'Your SMEsCloud service scope: SSO setup is only performed when it is included in your agreed service.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Check before you plan',
      text: 'Do not promise SSO to your team before confirming both points with SMEsCloud. Features tied to a particular Twenty edition or plan are not included automatically. If this option is included in your service, SMEsCloud will provide the required configuration.'
    },
    { type: 'heading', text: 'How to proceed' },
    {
      type: 'steps',
      title: 'Check SSO for your workspace',
      items: [
        'Contact SMEsCloud via the contact page or support@smescloud.com.',
        'Ask whether SSO is available for your Twenty edition and included in your service scope.',
        'If it is included, SMEsCloud tells you which sign-in standard applies and which values your identity provider needs.',
        'If it is not included, continue using individual member passwords and keep them protected.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Until SSO is confirmed and configured, make sure every member uses a strong, unique password for the workspace.'
    }
  ]
};
