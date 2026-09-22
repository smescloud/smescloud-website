import type { GuideArticle } from '../types';

export const espocrmConfigureSsoWhenIncluded: GuideArticle = {
  slug: 'sso',
  title: 'SSO',
  description: 'How single sign-on is set up for EspoCRM when it is part of your service scope.',
  category: 'managed-business-applications',
  product: 'espocrm',
  order: 9,
  estimatedMinutes: 5,
  audience: 'Application administrator',
  tags: ['espocrm', 'sso', 'authentication'],
  lastUpdated: '21 September 2026',
  prerequisites: [
    'SSO is included in your SMEsCloud service scope',
    'You have an identity provider, such as your organisation’s Microsoft or Google directory'
  ],
  relatedArticles: [
    '/guides/managed-business-applications/espocrm/set-up-your-administrator',
    '/guides/managed-business-applications/espocrm/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Single sign-on (SSO) lets users sign in to EspoCRM with your organisation’s identity provider instead of a separate EspoCRM password.'
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'SSO is a scoped option',
      text: 'If this option is included in your service, SMEsCloud will provide the required configuration. If you are unsure whether SSO is in scope, ask SMEsCloud before you start.'
    },
    { type: 'heading', text: 'Prepare on your side' },
    {
      type: 'list',
      title: 'What you need',
      items: [
        'Access to your identity provider’s administration area.',
        'The ability to register a new application or connection there.',
        'The name of the EspoCRM hostname the SSO setup should apply to.'
      ]
    },
    { type: 'heading', text: 'Set up SSO' },
    {
      type: 'steps',
      title: 'Typical flow',
      items: [
        'Confirm with SMEsCloud that SSO is included in your service scope.',
        'SMEsCloud tells you which sign-in standard applies and provides the values your identity provider needs.',
        'Register the connection in your identity provider using those values.',
        'Send the resulting identity provider details back to SMEsCloud through a channel SMEsCloud agrees with you.',
        'SMEsCloud enables SSO on your EspoCRM instance.',
        'Test sign-in with a test account before inviting all users to switch.'
      ]
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Keep a local administrator',
      text: 'Do not disable local sign-in for your administrator account until SSO sign-in is verified for every administrator. Otherwise a broken SSO configuration can lock you out.'
    }
  ]
};
