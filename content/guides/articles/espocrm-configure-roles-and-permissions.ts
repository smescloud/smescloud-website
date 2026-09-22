import type { GuideArticle } from '../types';

export const espocrmConfigureRolesAndPermissions: GuideArticle = {
  slug: 'roles-and-permissions',
  title: 'Roles and Permissions',
  description: 'How EspoCRM roles control record access and how to set them up.',
  category: 'managed-business-applications',
  product: 'espocrm',
  order: 5,
  estimatedMinutes: 8,
  audience: 'Application administrator',
  tags: ['espocrm', 'roles', 'permissions'],
  lastUpdated: '21 September 2026',
  prerequisites: [
    'You can sign in to EspoCRM as an administrator',
    'Users and teams are created'
  ],
  relatedArticles: [
    '/guides/managed-business-applications/espocrm/create-users-and-teams',
    '/guides/managed-business-applications/espocrm/configure-basic-crm-settings'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Roles define what users can do with each entity type, such as accounts, contacts, or opportunities. You assign roles to users or to whole teams.'
    },
    { type: 'heading', text: 'How role levels work' },
    {
      type: 'paragraph',
      text: 'For each action on an entity, a role sets a level. The levels decide whose records the action applies to.'
    },
    {
      type: 'list',
      title: 'Typical levels',
      items: [
        'All: the action applies to every record.',
        'Team: the action applies to the user’s own records and their teams’ records.',
        'Own: the action applies only to records assigned to the user.',
        'No: the action is not allowed.'
      ]
    },
    { type: 'heading', text: 'Create and assign a role' },
    {
      type: 'steps',
      title: 'Set up a role',
      items: [
        'Open the Administration panel, then Roles.',
        'Create a new role with a clear name, for example Salesperson.',
        'For each entity, set the levels for read, create, edit, delete, and other actions.',
        'Save the role.',
        'Assign the role to teams under Administration, Teams, or to individual users under Administration, Users.',
        'Sign in as a test user with that role and confirm the access matches your intention.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Use least privilege',
      text: 'Start restrictive and open up only where a team needs more. A user with the administrator type ignores roles entirely, so keep that type rare.'
    },
    { type: 'heading', text: 'If access looks wrong' },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'A user sees every record instead of only their own',
          likelyCause: 'The user has the administrator type, or the role level is set to All',
          check: 'Open the user record and check the type, then review the assigned role’s levels',
          contactWhen: 'The type and role look correct but access is still too broad'
        },
        {
          symptom: 'A user cannot edit records assigned to them',
          likelyCause: 'The role’s edit level is set to No, or no role is assigned',
          check: 'Confirm a role is assigned to the user or their team and that edit is allowed at the Own level or higher',
          contactWhen: 'A correct role is assigned but the user still cannot edit after signing out and back in'
        }
      ]
    }
  ]
};
