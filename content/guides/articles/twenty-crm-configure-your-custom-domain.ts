import type { GuideArticle } from '../types';

export const twentyCrmConfigureYourCustomDomain: GuideArticle = {
  slug: 'custom-domain',
  title: 'Custom Domain',
  description: 'How to serve your managed Twenty CRM workspace on your own domain name.',
  category: 'managed-business-applications',
  product: 'twenty-crm',
  order: 6,
  estimatedMinutes: 6,
  audience: 'Application administrator',
  tags: ['twenty crm', 'custom domain', 'dns'],
  lastUpdated: '21 September 2026',
  prerequisites: [
    'You can change DNS records for the domain you want to use',
    'Your Twenty CRM workspace is reachable on its SMEsCloud-provided address'
  ],
  relatedArticles: [
    '/guides/managed-business-applications/twenty-crm/accessing-twenty-crm',
    '/guides/managed-business-applications/twenty-crm/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'You can run Twenty CRM on your own domain, for example https://your-app.example.com, so your team sees a familiar address.'
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Setup is coordinated with SMEsCloud',
      text: 'SMEsCloud will provide the required configuration, including the DNS target for your workspace. Do not change DNS records until you have received these values.'
    },
    { type: 'heading', text: 'Set up the domain' },
    {
      type: 'steps',
      title: 'Custom domain for Twenty CRM',
      items: [
        'Choose the hostname, for example crm.example.com.',
        'Send the hostname to SMEsCloud via the contact page or support@smescloud.com.',
        'SMEsCloud prepares the workspace and sends you the DNS record to create.',
        'Create the record at your DNS provider, exactly as provided.',
        'Reply to SMEsCloud once the record is in place.',
        'SMEsCloud finishes the setup, enables the certificate, and confirms when the domain is live.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Until the new domain is confirmed live, keep using the SMEsCloud-provided address and do not publish the new address to users.'
    },
    { type: 'heading', text: 'If the domain does not work' },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'The custom address does not resolve',
          likelyCause: 'The DNS record is missing, misspelled, or still propagating',
          check: 'Compare the record at your DNS provider with the value SMEsCloud sent and allow time for propagation',
          contactWhen: 'The record matches but the address still does not resolve after 24 hours'
        },
        {
          symptom: 'The browser shows a certificate warning on the custom domain',
          likelyCause: 'The certificate is still being issued or the DNS target is wrong',
          check: 'Confirm the DNS target is exactly what SMEsCloud provided, wait, and reload',
          contactWhen: 'The warning remains one hour after SMEsCloud confirmed the domain is live'
        }
      ]
    }
  ]
};
