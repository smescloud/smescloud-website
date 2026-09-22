import type { GuideArticle } from '../types';

export const espocrmConfigureEmailIntegration: GuideArticle = {
  slug: 'email-integration',
  title: 'Email Integration',
  description: 'How to set up outbound email and personal or group inboxes in EspoCRM.',
  category: 'managed-business-applications',
  product: 'espocrm',
  order: 7,
  estimatedMinutes: 10,
  audience: 'Application administrator',
  tags: ['espocrm', 'email', 'smtp'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can sign in to EspoCRM as an administrator'],
  relatedArticles: [
    '/guides/managed-business-applications/espocrm/configure-basic-crm-settings',
    '/guides/managed-business-applications/espocrm/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'EspoCRM can send email through an outbound mail server and fetch mail into personal or group email accounts. Set up outbound email first so invitations, notifications, and quotes can be sent.'
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'If email is part of your service',
      text: 'If outbound email delivery is included in your service, SMEsCloud will provide the required configuration. Otherwise use the SMTP details from your own email provider.'
    },
    { type: 'heading', text: 'Configure outbound email' },
    {
      type: 'steps',
      title: 'SMTP setup',
      items: [
        'Open the Administration panel, then Outbound Emails.',
        'Enter the SMTP server name, port, and security method from your email provider or from the values SMEsCloud provided.',
        'Enter the authentication details for the sending mailbox.',
        'Set the From address and name that recipients should see.',
        'Save the settings.',
        'Use the option to send a test email and confirm it arrives.'
      ]
    },
    { type: 'heading', text: 'Connect inboxes' },
    {
      type: 'paragraph',
      text: 'Users can connect their own mailbox as a personal email account, and administrators can define group email accounts for shared addresses such as a support inbox. In both cases you need the mailbox credentials from your email provider; EspoCRM fetches mail over IMAP and sends through the configured SMTP server.'
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Protect mailbox credentials',
      text: 'Enter mailbox credentials only inside EspoCRM’s email account settings. Do not send them by email or chat, and do not share one mailbox password across several people.'
    },
    { type: 'heading', text: 'If email does not work' },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'The test email fails to send',
          likelyCause: 'Wrong SMTP server, port, security method, or credentials',
          check: 'Re-enter the values carefully and confirm them against your email provider’s documentation or the values SMEsCloud provided',
          contactWhen: 'The values are confirmed correct but the test still fails'
        },
        {
          symptom: 'Emails send but land in spam',
          likelyCause: 'Your sending domain is not authorised for the sending server',
          check: 'Ask your email provider or domain administrator to check the domain’s sender authentication records',
          contactWhen: 'Sender authentication is in place but mail still lands in spam for many recipients'
        },
        {
          symptom: 'A connected inbox shows no mail',
          likelyCause: 'Wrong IMAP settings, an expired mailbox password, or the provider requires an app-specific password',
          check: 'Verify the mailbox password still works in your provider’s webmail and check whether the provider requires app-specific passwords',
          contactWhen: 'The mailbox works in webmail but EspoCRM still cannot fetch mail'
        }
      ]
    }
  ]
};
