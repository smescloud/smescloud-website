import type { GuideArticle } from '../types';

export const twentyCrmAccessingTwentyCrm: GuideArticle = {
  slug: 'access-twenty-crm',
  title: 'Access Twenty CRM',
  description: 'How to open and sign in to your SMEsCloud managed Twenty CRM workspace.',
  category: 'managed-business-applications',
  product: 'twenty-crm',
  order: 2,
  estimatedMinutes: 3,
  audience: 'Application administrator',
  tags: ['twenty crm', 'access', 'sign-in'],
  lastUpdated: '21 September 2026',
  prerequisites: ['Your Twenty CRM service has been provisioned'],
  relatedArticles: [
    '/guides/managed-business-applications/twenty-crm/getting-started',
    '/guides/managed-business-applications/twenty-crm/configure-your-workspace',
    '/guides/managed-business-applications/twenty-crm/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Your Twenty CRM instance is a private web application. SMEsCloud will provide the URL during onboarding, for example https://your-app.example.com.'
    },
    { type: 'heading', text: 'Sign in' },
    {
      type: 'steps',
      title: 'Sign in to Twenty CRM',
      items: [
        'Open the URL from your onboarding email in a supported browser.',
        'Enter the email address and initial password provided by SMEsCloud.',
        'If you are prompted to set a new password, choose a strong password and store it safely.',
        'Confirm the workspace home page loads.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Keep the URL private to your team',
      text: 'Share the address only with people who should use the workspace. Every person should sign in with their own account, not a shared one.'
    },
    { type: 'heading', text: 'If you cannot sign in' },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'The login page does not load',
          likelyCause: 'Wrong URL, a local network issue, or the service is still being provisioned',
          check: 'Re-type the URL exactly as provided and try again from another network',
          contactWhen: 'The page still does not load after 15 minutes'
        },
        {
          symptom: 'Your email or password is rejected',
          likelyCause: 'Typing error or an outdated password',
          check: 'Copy the credentials from the onboarding email exactly and retry in a private browser window',
          contactWhen: 'You have retried with the exact onboarding credentials'
        },
        {
          symptom: 'You forgot the administrator password',
          likelyCause: 'Password was changed and not recorded',
          check: 'Check your password manager and ask other administrators in your organisation first',
          contactWhen: 'No administrator can sign in - SMEsCloud support can help you regain access'
        }
      ]
    }
  ]
};
