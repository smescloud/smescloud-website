import type { GuideArticle } from '../types';

export const dolibarrConfigureCompanyInformation: GuideArticle = {
  slug: 'configure-company-information',
  title: 'Configure company information',
  description: 'How to enter your organisation details, currency, and logo in Dolibarr.',
  category: 'managed-business-applications',
  product: 'dolibarr',
  order: 4,
  estimatedMinutes: 5,
  audience: 'Application administrator',
  tags: ['dolibarr', 'setup', 'company'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in to Dolibarr as an administrator'],
  relatedArticles: [
    '/guides/managed-business-applications/dolibarr/set-up-your-first-administrator',
    '/guides/managed-business-applications/dolibarr/enable-and-configure-business-modules'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Company information appears on invoices, quotes, orders, and other documents Dolibarr generates. Set it up before you create your first business records.'
    },
    { type: 'heading', text: 'Enter your company details' },
    {
      type: 'steps',
      title: 'Company setup',
      items: [
        'Sign in as an administrator.',
        'Open Home, then Setup, then Company/Organisation.',
        'Enter the legal name, address, country, and any registration or tax numbers your documents must show.',
        'Set the main currency your business uses.',
        'Upload your company logo in a common image format such as PNG.',
        'Save the page.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Check the result by opening any document preview, for example a draft proposal or invoice, and confirm the name, address, and logo look correct.'
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Legal and tax identifiers',
      text: 'The fields for registration and tax numbers depend on the country you select. If you are unsure which identifiers your documents require, confirm with your accountant.'
    },
    { type: 'heading', text: 'Regional settings' },
    {
      type: 'paragraph',
      text: 'Review the default language, date format, and time zone on the same setup area so documents and lists match how your team works. Users can adjust some display preferences in their own profile later.'
    }
  ]
};
