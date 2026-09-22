import type { GuideArticle } from '../types';

export const dolibarrCreateUsersAndGroups: GuideArticle = {
  slug: 'users-and-groups',
  title: 'Create Users and Groups',
  description: 'How to add groups and user accounts in Dolibarr and hand out credentials safely.',
  category: 'managed-business-applications',
  product: 'dolibarr',
  order: 5,
  estimatedMinutes: 7,
  audience: 'Application administrator',
  tags: ['dolibarr', 'users', 'groups'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in to Dolibarr as an administrator'],
  relatedArticles: [
    '/guides/managed-business-applications/dolibarr/understand-users-groups-and-permissions',
    '/guides/managed-business-applications/dolibarr/set-up-your-first-administrator'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Create a group for each team or job function first, then add users and place them in the right group. Groups carry most permissions, which keeps individual user setup simple.'
    },
    { type: 'heading', text: 'Create groups' },
    {
      type: 'steps',
      title: 'Add a group',
      items: [
        'Open Home, then Users & Groups.',
        'Choose to create a new group and give it a clear name, for example Sales or Finance.',
        'Open the group’s Permissions tab and grant only the permissions this team needs.',
        'Save the group.'
      ]
    },
    { type: 'heading', text: 'Create users' },
    {
      type: 'steps',
      title: 'Add a user',
      items: [
        'Open Home, then Users & Groups, and choose to create a new user.',
        'Enter the person’s real name, login name, and work email address.',
        'Assign the user to the appropriate group.',
        'Set an initial password.',
        'Save the user and confirm the account is active.'
      ]
    },
    { type: 'heading', text: 'Hand out credentials safely' },
    {
      type: 'list',
      items: [
        'Send the login name and initial password through a channel your organisation trusts, not in a shared chat.',
        'Ask each user to change their password at first sign-in.',
        'Never reuse the same initial password for several users.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'One account per person',
      text: 'Do not create shared accounts. Individual accounts keep the audit trail meaningful and let you remove access cleanly when someone leaves.'
    }
  ]
};
