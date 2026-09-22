import type { GuideArticle } from '../types';

export const espocrmSetUpYourAdministrator: GuideArticle = {
  slug: 'set-up-your-administrator',
  title: 'Set up your administrator',
  description: 'How to secure the initial admin account and create a named administrator in EspoCRM.',
  category: 'managed-business-applications',
  product: 'espocrm',
  order: 3,
  estimatedMinutes: 5,
  audience: 'Application administrator',
  tags: ['espocrm', 'administrator', 'security'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in with the initial credentials from your onboarding email'],
  relatedArticles: [
    '/guides/managed-business-applications/espocrm/accessing-espocrm',
    '/guides/managed-business-applications/espocrm/create-users-and-teams'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'The initial account provided at onboarding has full administrator rights. Secure it straight away, then create a named administrator account for daily administration.'
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Do this first',
      text: 'Change the initial password before doing any other configuration. An unchanged initial password is the most common way a new instance is compromised.'
    },
    { type: 'heading', text: 'Secure the initial account' },
    {
      type: 'steps',
      title: 'Change the initial password',
      items: [
        'Sign in with the initial credentials.',
        'Open the Administration panel, then Users.',
        'Open the administrator user record.',
        'Set a new strong password.',
        'Fill in the real name and email address of the person responsible for the account.',
        'Save, sign out, and sign in again with the new password to confirm it works.'
      ]
    },
    { type: 'heading', text: 'Create a named administrator' },
    {
      type: 'steps',
      title: 'Add your own admin account',
      items: [
        'Open the Administration panel, then Users, and create a new user.',
        'Enter your name and work email address.',
        'Set the user type so the account has administrator rights.',
        'Set a strong password and store it in your organisation’s password manager.',
        'Sign out and sign in with the new account to verify it has administrator access.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Keep one working administrator',
      text: 'Always keep at least one administrator account that can sign in. If all administrator accounts are locked out, you must ask SMEsCloud support for help.'
    }
  ]
};
