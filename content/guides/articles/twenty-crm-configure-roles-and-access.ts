import type { GuideArticle } from '../types';

export const twentyCrmConfigureRolesAndAccess: GuideArticle = {
  slug: 'roles-and-access',
  title: 'Roles and Access',
  description: 'How to review and set member access levels in your Twenty CRM workspace.',
  category: 'managed-business-applications',
  product: 'twenty-crm',
  order: 5,
  estimatedMinutes: 5,
  audience: 'Application administrator',
  tags: ['twenty crm', 'roles', 'permissions'],
  lastUpdated: '21 September 2026',
  prerequisites: [
    'You can sign in to Twenty CRM as an administrator',
    'Your team members have been invited'
  ],
  relatedArticles: [
    '/guides/managed-business-applications/twenty-crm/add-users',
    '/guides/managed-business-applications/twenty-crm/understand-sso-availability'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Access in Twenty CRM is managed per member. At minimum you decide who may administer the workspace and who works as a regular member.'
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Options depend on your edition',
      text: 'The role and permission options you see depend on the Twenty edition your service runs. If your edition offers additional role configuration, it appears in Settings; if not, the basic member and administrator distinction applies.'
    },
    { type: 'heading', text: 'Review member access' },
    {
      type: 'steps',
      title: 'Set access for a member',
      items: [
        'Sign in as an administrator and open Settings.',
        'Open the members section.',
        'Open the member you want to review.',
        'Set the access level the person needs, keeping administrator rights to a small number of named people.',
        'Save the change and ask the member to confirm what they can see.'
      ]
    },
    { type: 'heading', text: 'Keep access tidy' },
    {
      type: 'list',
      items: [
        'Review the members list regularly and remove people who have left.',
        'Keep the number of administrators small.',
        'Recheck access after organisational changes.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Keep one working administrator',
      text: 'Always keep at least one administrator who can sign in. If every administrator loses access, you must ask SMEsCloud support for help.'
    }
  ]
};
