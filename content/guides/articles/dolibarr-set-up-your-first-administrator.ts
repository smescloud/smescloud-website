import type { GuideArticle } from '../types';

export const dolibarrSetUpYourFirstAdministrator: GuideArticle = {
  slug: 'set-up-your-administrator',
  title: 'Set Up Your Administrator',
  description: 'How to secure the initial admin account and create a named administrator in Dolibarr.',
  category: 'managed-business-applications',
  product: 'dolibarr',
  order: 3,
  estimatedMinutes: 5,
  audience: 'Application administrator',
  tags: ['dolibarr', 'administrator', 'security'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in with the initial credentials from your onboarding email'],
  relatedArticles: [
    '/guides/managed-business-applications/dolibarr/accessing-your-dolibarr',
    '/guides/managed-business-applications/dolibarr/create-users-and-groups'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'The initial account provided at onboarding has full administrator rights. Secure it straight away, then create a named administrator account for daily use.'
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
        'Open Home, then Users & Groups.',
        'Open the administrator user record.',
        'Set a new strong password.',
        'Fill in the real name and email address of the person responsible for the account.',
        'Save and sign out, then sign in again with the new password to confirm it works.'
      ]
    },
    { type: 'heading', text: 'Create a named administrator' },
    {
      type: 'steps',
      title: 'Add your own admin account',
      items: [
        'Open Home, then Users & Groups, and choose to create a new user.',
        'Enter your name and work email address.',
        'Tick the administrator option so the account has full rights.',
        'Set a strong password and store it in your organisation’s password manager.',
        'Sign out and sign in with the new account to verify it has administrator access.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Keep one working administrator',
      text: 'Always keep at least one administrator account that can sign in. If all administrator accounts are locked out, you must ask SMEsCloud support for help.'
    },
    {
      type: 'paragraph',
      text: 'Use administrator accounts for setup and maintenance only. Give people who use Dolibarr for daily work normal accounts with limited permissions.'
    }
  ]
};
