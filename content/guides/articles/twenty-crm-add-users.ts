import type { GuideArticle } from '../types';

export const twentyCrmAddUsers: GuideArticle = {
  slug: 'users',
  title: 'Add Users',
  description: 'How to invite team members to your Twenty CRM workspace and manage invitations.',
  category: 'managed-business-applications',
  product: 'twenty-crm',
  order: 4,
  estimatedMinutes: 4,
  audience: 'Application administrator',
  tags: ['twenty crm', 'users', 'invitations'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in to Twenty CRM as an administrator'],
  relatedArticles: [
    '/guides/managed-business-applications/twenty-crm/configure-your-workspace',
    '/guides/managed-business-applications/twenty-crm/configure-roles-and-access'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'People join a Twenty CRM workspace by invitation. Each member signs in with their own email address and password.'
    },
    { type: 'heading', text: 'Invite a member' },
    {
      type: 'steps',
      title: 'Send an invitation',
      items: [
        'Sign in as an administrator and open Settings.',
        'Open the members section.',
        'Choose the invite option and enter the person’s work email address.',
        'Send the invitation.',
        'Ask the person to follow the link in the invitation email and set their password.'
      ]
    },
    {
      type: 'paragraph',
      text: 'You can see pending invitations in the members section. If an invitation is not accepted, delete it and send a new one rather than forwarding the original email, as invitation links can expire.'
    },
    { type: 'heading', text: 'If an invitation does not arrive' },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'The invited person receives no email',
          likelyCause: 'The message was filtered as spam, or the address was mistyped',
          check: 'Check the spam folder, confirm the address character by character, then resend the invitation',
          contactWhen: 'A correctly addressed invitation still does not arrive after resending'
        },
        {
          symptom: 'The invitation link does not work',
          likelyCause: 'The link expired or was already used',
          check: 'Delete the old invitation in the members section and send a fresh one',
          contactWhen: 'A fresh invitation link also fails'
        }
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'One account per person',
      text: 'Do not share accounts. Individual membership keeps record ownership and history meaningful and lets you remove access cleanly when someone leaves.'
    }
  ]
};
