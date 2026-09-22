import type { GuideArticle } from '../types';

export const userAccessBasics: GuideArticle = {
  slug: 'user-access-basics',
  title: 'User access basics',
  description: 'How user accounts, groups, and permissions work across your managed applications.',
  category: 'managed-business-applications',
  product: 'shared',
  order: 3,
  estimatedMinutes: 5,
  audience: 'Application administrator',
  tags: ['users', 'permissions', 'access control'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in to your application as an administrator'],
  relatedArticles: [
    '/guides/managed-business-applications/accessing-your-application',
    '/guides/managed-business-applications/getting-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'This guide covers access concepts that apply to all SMEsCloud managed business applications. The exact menu names differ per product, so use the product-specific guide for detailed steps.'
    },
    { type: 'heading', text: 'How access is organised' },
    {
      type: 'paragraph',
      text: 'Most applications use the same building blocks: a user account per person, groups or teams that collect users, and permissions that decide what each user can see and do.'
    },
    {
      type: 'list',
      title: 'Common building blocks',
      items: [
        'User account: one account per person, with their own username and password.',
        'Group, team, or role: a named collection that carries permissions.',
        'Permissions: rules such as read, create, edit, or delete for each part of the application.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Use least privilege',
      text: 'Give each user only the access they need for their job. Administrator rights should be limited to a small number of named people.'
    },
    { type: 'heading', text: 'Add a user' },
    {
      type: 'steps',
      title: 'Typical steps',
      items: [
        'Sign in as an administrator.',
        'Open the user administration area of the application.',
        'Create the user with their real name and work email address.',
        'Assign the user to the appropriate group, team, or role.',
        'Set an initial password or send the invitation the application offers.',
        'Ask the user to sign in and change their password straight away.'
      ]
    },
    { type: 'heading', text: 'Remove access' },
    {
      type: 'steps',
      title: 'When someone leaves',
      items: [
        'Deactivate or delete the account on the person’s last day, or earlier if required.',
        'Reassign records the person owned, if the application asks you to.',
        'Confirm the person can no longer sign in.',
        'Review remaining group memberships so permissions stay tidy.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Product-specific steps',
      text: 'For exact menu paths, see the user and permission guides for your product, for example Dolibarr, EspoCRM, or Twenty CRM.'
    }
  ]
};
