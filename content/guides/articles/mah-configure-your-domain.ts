import type { GuideArticle } from '../types';

export const configureYourDomain: GuideArticle = {
  slug: 'domains',
  title: 'Domains',
  description:
    'How to point your own domain at your hosted application and what SMEsCloud configures on the platform side.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 11,
  estimatedMinutes: 6,
  audience: 'Technical lead',
  tags: ['dns', 'domain', 'networking'],
  lastUpdated: '21 September 2026',
  prerequisites: ['A domain you control, with access to its DNS settings'],
  relatedArticles: [
    '/guides/managed-application-hosting/understand-tls-https',
    '/guides/managed-application-hosting/configure-application-ports'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Your application is reached through a domain you control, for example your-app.example.com. Setting this up is a shared task: SMEsCloud configures the platform to accept traffic for the domain, and you create the DNS record that points the domain at the platform.'
    },
    { type: 'heading', text: 'Setup procedure' },
    {
      type: 'steps',
      title: 'Point your domain at the platform',
      items: [
        'Choose the hostname you want to use, for example your-app.example.com.',
        'Give the hostname to SMEsCloud during onboarding or through support. SMEsCloud confirms the target you should point it at.',
        'In your DNS provider, create the record SMEsCloud specified — typically a CNAME from your hostname to the platform target.',
        'Wait for DNS to propagate. This usually takes minutes but can take longer depending on your DNS provider and record TTL.',
        'SMEsCloud completes the platform-side configuration, including the TLS certificate, and confirms when the site is live over HTTPS.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Do not guess DNS targets',
      text: 'Only create DNS records using the exact target SMEsCloud gives you. Platform addresses can change during maintenance; SMEsCloud manages the target so your record keeps working.'
    },
    { type: 'heading', text: 'Changing the domain later' },
    {
      type: 'paragraph',
      text: 'Domain changes are coordinated changes. Contact SMEsCloud support with the new hostname, agree a cutover time, create the new DNS record, and keep the old record in place until SMEsCloud confirms the new hostname is fully live.'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'Domain does not resolve to the application after setup',
          likelyCause: 'The DNS record is missing, points at the wrong target, or has not propagated yet',
          check: 'Look up your hostname with a DNS tool and confirm it matches the target SMEsCloud provided',
          contactWhen: 'The record matches the target and has had time to propagate but the site is unreachable'
        },
        {
          symptom: 'Browser shows a certificate error on the domain',
          likelyCause: 'The TLS certificate has not been issued yet, or traffic is reaching the platform before setup completed',
          check: 'Confirm with SMEsCloud that certificate issuance for your hostname has completed',
          contactWhen: 'SMEsCloud has confirmed issuance but the certificate error persists'
        }
      ]
    }
  ]
};
