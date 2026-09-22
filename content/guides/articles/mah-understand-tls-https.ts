import type { GuideArticle } from '../types';

export const understandTlsHttps: GuideArticle = {
  slug: 'https',
  title: 'HTTPS',
  description:
    'How HTTPS is provided for your application, who manages certificates, and what your application must do.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 12,
  estimatedMinutes: 4,
  audience: 'Application developer',
  tags: ['tls', 'https', 'security'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/configure-your-domain',
    '/guides/managed-application-hosting/configure-application-ports'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'All traffic to your application is served over HTTPS. Visitors connect to your domain — for example your-app.example.com — over an encrypted connection, and the platform handles the encryption before passing requests to your container.'
    },
    { type: 'heading', text: 'Who manages certificates' },
    {
      type: 'paragraph',
      text: 'SMEsCloud manages TLS certificates for the domains configured on the platform. Certificates are issued and renewed automatically as part of the platform service. You do not need to buy, upload or renew certificates yourself.'
    },
    { type: 'heading', text: 'What your application must do' },
    {
      type: 'list',
      items: [
        'Serve plain HTTP on its configured container port. TLS is terminated at the platform ingress layer, so your container does not need its own certificate.',
        'Generate absolute URLs using https:// and your public domain, not http://.',
        'Mark cookies as Secure and treat the site as HTTPS-only.',
        'Avoid hardcoding http:// links to your own domain, which causes mixed-content warnings in browsers.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'HTTP requests are redirected',
      text: 'Requests arriving over plain HTTP are redirected to HTTPS at the platform level. Clients that cannot follow redirects should use https:// from the start.'
    },
    { type: 'heading', text: 'If something looks wrong' },
    {
      type: 'paragraph',
      text: 'Certificate problems after a domain change usually mean DNS or certificate issuance has not finished yet. If your domain shows a certificate error and SMEsCloud has confirmed setup is complete, contact support with the exact error text and the hostname affected.'
    }
  ]
};
