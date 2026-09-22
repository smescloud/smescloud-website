import type { GuideArticle } from '../types';

export const customDomains: GuideArticle = {
  slug: 'custom-domains',
  title: 'Using a custom domain',
  description: 'How to serve your managed application on your own domain name.',
  category: 'managed-business-applications',
  product: 'shared',
  order: 2,
  estimatedMinutes: 6,
  audience: 'Application administrator',
  tags: ['custom domain', 'dns', 'configuration'],
  lastUpdated: '21 September 2026',
  prerequisites: [
    'You own the domain you want to use, or you can change its DNS records',
    'Your application is already reachable on its SMEsCloud-provided address'
  ],
  relatedArticles: [
    '/guides/managed-business-applications/accessing-your-application',
    '/guides/managed-business-applications/getting-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'By default each application is reachable on an address provided by SMEsCloud. You can instead serve the application on your own domain, for example https://your-app.example.com, so users see a familiar address.'
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Setup is coordinated with SMEsCloud',
      text: 'Custom domains are configured together with SMEsCloud. SMEsCloud will provide the required configuration, including the DNS target for your application. Do not change DNS records until you have received these values.'
    },
    { type: 'heading', text: 'Choose the hostname' },
    {
      type: 'paragraph',
      text: 'Decide which hostname the application should use, for example crm.example.com or erp.example.com. Use a dedicated hostname per application rather than reusing one address for several services.'
    },
    { type: 'heading', text: 'Request the domain setup' },
    {
      type: 'steps',
      title: 'Set up a custom domain',
      items: [
        'Tell SMEsCloud the exact hostname you want to use, via the contact page or support@smescloud.com.',
        'SMEsCloud prepares the application and sends you the DNS record to create.',
        'Create the record at your DNS provider. A typical record looks like the example below.',
        'Reply to SMEsCloud once the record is in place.',
        'SMEsCloud completes the setup, enables the certificate, and confirms when the domain is live.'
      ]
    },
    {
      type: 'code',
      language: 'text',
      code: '# Example only - use the exact target SMEsCloud sends you\nyour-app.example.com.  CNAME  <target-provided-by-smescloud>'
    },
    {
      type: 'paragraph',
      text: 'DNS changes can take some time to become visible everywhere. Until they do, keep using the SMEsCloud-provided address.'
    },
    { type: 'heading', text: 'If the domain does not work' },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'The custom address does not resolve',
          likelyCause: 'The DNS record is missing, misspelled, or still propagating',
          check: 'Compare the record at your DNS provider character by character with the value SMEsCloud sent, and allow time for propagation',
          contactWhen: 'The record matches but the address still does not resolve after 24 hours'
        },
        {
          symptom: 'The browser shows a certificate warning on the custom domain',
          likelyCause: 'The certificate is still being issued, or the DNS record points to the wrong target',
          check: 'Confirm the DNS target is exactly what SMEsCloud provided, wait, and reload',
          contactWhen: 'The warning remains one hour after SMEsCloud confirmed the domain is live'
        },
        {
          symptom: 'The domain loads but sign-in redirects back to the old address',
          likelyCause: 'The application has not yet been switched to the new domain',
          check: 'Ask SMEsCloud whether the final switch-over step has been completed',
          contactWhen: 'Always report this - the final switch is done by SMEsCloud'
        }
      ]
    }
  ]
};
