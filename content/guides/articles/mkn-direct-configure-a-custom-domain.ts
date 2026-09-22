import type { GuideArticle } from '../types';

export const configureACustomDomain: GuideArticle = {
  slug: 'custom-domain',
  title: 'Custom Domain',
  description:
    'Point your own domain at your application by coordinating DNS with SMEsCloud.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 12,
  estimatedMinutes: 6,
  audience: 'Developer with namespace access',
  tags: ['dns', 'domain', 'https'],
  lastUpdated: '21 September 2026',
  prerequisites: [
    'Your application is published through the managed ingress.',
    'You control the DNS zone for the domain you want to use.'
  ],
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/publish-an-application',
    '/guides/managed-kubernetes-namespaces/direct-access/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Using your own domain — for example your-app.example.com — is a coordinated change. DNS is yours to set; the ingress routing and certificate are SMEsCloud\u2019s to confirm.'
    },
    { type: 'heading', text: 'Set up the domain' },
    {
      type: 'steps',
      items: [
        'Tell SMEsCloud support the exact hostname you want (for example your-app.example.com) before changing DNS.',
        'SMEsCloud confirms the target to point at — typically a CNAME to the shared ingress endpoint.',
        'Create the DNS record at your DNS provider and wait for it to propagate.',
        'Update your Ingress resource so the host matches the new hostname, or ask support to align it.',
        'Verify https://your-app.example.com loads with a valid certificate.'
      ]
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Do not point DNS early',
      text: 'If the record goes live before the ingress side is ready, visitors may see certificate errors. Always wait for SMEsCloud\u2019s confirmation of the target.'
    },
    { type: 'heading', text: 'Check propagation' },
    {
      type: 'code',
      language: 'bash',
      code: 'nslookup your-app.example.com'
    },
    {
      type: 'paragraph',
      text: 'The answer should resolve to the target SMEsCloud gave you. DNS changes can take from minutes to several hours to propagate depending on the record TTL.'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'Domain resolves but shows a certificate error',
          likelyCause: 'The certificate has not been issued for this hostname yet.',
          check: 'Confirm the Ingress host matches the DNS name exactly.',
          contactWhen: 'Contact support to check certificate issuance for the hostname.'
        },
        {
          symptom: 'Domain does not resolve at all',
          likelyCause: 'DNS record not created, or created in the wrong zone.',
          check: 'Re-check the record type, name and value at your DNS provider.',
          contactWhen: 'Only after confirming the record is exactly as instructed.'
        }
      ]
    }
  ]
};
