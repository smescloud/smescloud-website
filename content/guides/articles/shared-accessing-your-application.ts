import type { GuideArticle } from '../types';

export const accessingYourApplication: GuideArticle = {
  slug: 'accessing-your-application',
  title: 'Accessing your application',
  description: 'How to find your application address and sign in for the first time.',
  category: 'managed-business-applications',
  product: 'shared',
  order: 1,
  estimatedMinutes: 4,
  audience: 'Application administrator',
  tags: ['access', 'sign-in', 'onboarding'],
  lastUpdated: '21 September 2026',
  prerequisites: [
    'Your SMEsCloud service has been provisioned',
    'You have received your onboarding email from SMEsCloud'
  ],
  relatedArticles: [
    '/guides/managed-business-applications/custom-domains',
    '/guides/managed-business-applications/user-access-basics',
    '/guides/managed-business-applications/getting-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'This guide explains how to open and sign in to a business application managed by SMEsCloud. The same steps apply to every managed application unless a product-specific guide says otherwise.'
    },
    { type: 'heading', text: 'Find your application address' },
    {
      type: 'paragraph',
      text: 'Each application has its own web address (URL). SMEsCloud will provide the URL during onboarding. If you requested a custom domain, the application answers on that address once the domain is configured.'
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'No URL received',
      text: 'If you have not received your application URL, contact SMEsCloud support before attempting to sign in. See the Getting support guide.'
    },
    { type: 'heading', text: 'Sign in for the first time' },
    {
      type: 'steps',
      title: 'First sign-in',
      items: [
        'Open a current version of a supported browser, such as Chrome, Edge, Firefox, or Safari.',
        'Go to the application URL provided by SMEsCloud, for example https://your-app.example.com.',
        'Enter the username and initial password from your onboarding email.',
        'If the application asks you to set a new password, choose a strong password and store it in your organisation’s password manager.',
        'Confirm that the dashboard or home page loads before you invite other users.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Bookmark the URL for your daily users. If a custom domain is planned, communicate the final address to users only after SMEsCloud confirms it is active.'
    },
    { type: 'heading', text: 'If you cannot sign in' },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'The page does not load or shows a browser error',
          likelyCause: 'Wrong URL, a local network issue, or the service is still being provisioned',
          check: 'Re-type the URL exactly as provided, try another network, and check your email for a maintenance notice from SMEsCloud',
          contactWhen: 'The page still does not load after 15 minutes'
        },
        {
          symptom: 'The login page loads but your credentials are rejected',
          likelyCause: 'Typing error, an outdated password, or the account was changed during setup',
          check: 'Copy the credentials from the onboarding email exactly and try a private browser window to rule out a cached session',
          contactWhen: 'You have tried twice with the exact credentials from the onboarding email'
        },
        {
          symptom: 'The browser warns that the connection is not private',
          likelyCause: 'The certificate is not yet issued, which can happen just after provisioning or a domain change',
          check: 'Wait a few minutes and reload. Do not click through certificate warnings.',
          contactWhen: 'The warning persists for more than 30 minutes'
        }
      ]
    }
  ]
};
