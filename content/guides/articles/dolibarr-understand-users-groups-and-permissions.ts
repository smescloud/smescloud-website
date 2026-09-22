import type { GuideArticle } from '../types';

export const dolibarrUnderstandUsersGroupsAndPermissions: GuideArticle = {
  slug: 'roles-and-permissions',
  title: 'Roles and Permissions',
  description: 'How Dolibarr decides what a user can see and do, and how to review effective permissions.',
  category: 'managed-business-applications',
  product: 'dolibarr',
  order: 6,
  estimatedMinutes: 6,
  audience: 'Application administrator',
  tags: ['dolibarr', 'permissions', 'security'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in to Dolibarr as an administrator'],
  relatedArticles: [
    '/guides/managed-business-applications/dolibarr/create-users-and-groups',
    '/guides/managed-business-applications/dolibarr/enable-and-configure-business-modules'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Dolibarr grants permissions per module, and a user’s effective access is the combination of their own permissions and the permissions of every group they belong to.'
    },
    { type: 'heading', text: 'The permission building blocks' },
    {
      type: 'list',
      items: [
        'Module permissions: each enabled module adds its own set of permissions, such as read, create, modify, and delete.',
        'User permissions: rights granted directly to one user.',
        'Group permissions: rights granted to a group and inherited by all its members.',
        'Administrator flag: a user marked as administrator bypasses permission checks and can do everything.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Use least privilege',
      text: 'Grant the minimum permissions each team needs and avoid the administrator flag for daily users. Broad permissions make mistakes and misuse more likely.'
    },
    { type: 'heading', text: 'Review what a user can do' },
    {
      type: 'steps',
      title: 'Check effective permissions',
      items: [
        'Open Home, then Users & Groups.',
        'Open the user’s record.',
        'Open the Permissions tab to see the rights inherited from groups and any rights granted directly.',
        'Adjust the group membership or direct permissions if the result is broader than intended.'
      ]
    },
    { type: 'heading', text: 'If a user cannot see something' },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'A menu entry is missing for a user',
          likelyCause: 'The module is not enabled, or the user lacks the module’s read permission',
          check: 'Confirm the module is enabled under Home, Setup, Modules/Applications, then check the user’s group permissions',
          contactWhen: 'The module is enabled and permissions look correct but the menu is still missing'
        },
        {
          symptom: 'A user can view records but not edit them',
          likelyCause: 'The group has read permission but not modify permission for that module',
          check: 'Open the group’s Permissions tab and add the modify permission for that module',
          contactWhen: 'Permission changes do not take effect after the user signs out and back in'
        }
      ]
    }
  ]
};
