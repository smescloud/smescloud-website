import type { GuideArticle } from '../types';

export const espocrmCreateUsersAndTeams: GuideArticle = {
  slug: 'create-users-and-teams',
  title: 'Create users and teams',
  description: 'How to add teams and user accounts in EspoCRM and hand out credentials safely.',
  category: 'managed-business-applications',
  product: 'espocrm',
  order: 4,
  estimatedMinutes: 7,
  audience: 'Application administrator',
  tags: ['espocrm', 'users', 'teams'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in to EspoCRM as an administrator'],
  relatedArticles: [
    '/guides/managed-business-applications/espocrm/configure-roles-and-permissions',
    '/guides/managed-business-applications/espocrm/set-up-your-administrator'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Create a team for each group of users who share records, then add users and place them in the right teams. Team membership controls which records users can see together with roles.'
    },
    { type: 'heading', text: 'Create teams' },
    {
      type: 'steps',
      title: 'Add a team',
      items: [
        'Open the Administration panel, then Teams.',
        'Create a new team with a clear name, for example Sales or Support.',
        'Save the team. You assign users when you create or edit them.'
      ]
    },
    { type: 'heading', text: 'Create users' },
    {
      type: 'steps',
      title: 'Add a user',
      items: [
        'Open the Administration panel, then Users, and create a new user.',
        'Enter the person’s real name, username, and work email address.',
        'Assign the user to the appropriate teams.',
        'Assign a role if you have roles defined; otherwise plan roles before inviting many users.',
        'Set an initial password and make sure the user is active.',
        'Save the user.'
      ]
    },
    { type: 'heading', text: 'Hand out credentials safely' },
    {
      type: 'list',
      items: [
        'Send the username and initial password through a channel your organisation trusts, not in a shared chat.',
        'Ask each user to change their password at first sign-in.',
        'Never reuse the same initial password for several users.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'One account per person',
      text: 'Do not create shared accounts. Individual accounts keep assignment and history meaningful and let you remove access cleanly when someone leaves.'
    }
  ]
};
