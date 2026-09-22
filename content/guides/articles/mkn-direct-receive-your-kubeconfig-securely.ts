import type { GuideArticle } from '../types';

export const receiveYourKubeconfigSecurely: GuideArticle = {
  slug: 'kubeconfig',
  title: 'Receive Your Kubeconfig',
  description:
    'Your kubeconfig is delivered through a secure channel during onboarding — learn what to expect and what to check.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 2,
  estimatedMinutes: 3,
  audience: 'Developer with namespace access',
  tags: ['kubeconfig', 'onboarding', 'security'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/store-your-kubeconfig-safely',
    '/guides/managed-kubernetes-namespaces/direct-access/connect-to-your-namespace'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'A kubeconfig file is the credential kubectl uses to talk to the cluster. Because it grants access to your namespace, SMEsCloud never sends it as a plain email attachment.'
    },
    { type: 'heading', text: 'How delivery works' },
    {
      type: 'steps',
      items: [
        'Once your namespace is provisioned, SMEsCloud sends you a notification through your agreed contact channel.',
        'You receive the kubeconfig through the secure delivery method arranged during onboarding (for example an encrypted one-time download link).',
        'Download the file promptly — one-time links expire after use or after a short window.',
        'Confirm you can open the file and that it contains a user, a cluster and a context entry.'
      ]
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Treat it like a password',
      text: 'Anyone with this file can act inside your namespace. Do not forward it, paste it into tickets or chat, or commit it to a Git repository.'
    },
    { type: 'heading', text: 'If something looks wrong' },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'The download link has expired',
          likelyCause: 'One-time links are time-limited for security.',
          check: 'Do not retry old links; request a fresh delivery.',
          contactWhen: 'Contact SMEsCloud support to re-issue your kubeconfig.'
        },
        {
          symptom: 'The file looks empty or truncated',
          likelyCause: 'The download was interrupted.',
          check: 'Download it again from the original secure link.',
          contactWhen: 'If a second download is also broken, contact support.'
        },
        {
          symptom: 'You suspect the file was exposed',
          likelyCause: 'Shared mailbox, forwarded message or lost device.',
          check: 'Assume the credential is compromised.',
          contactWhen: 'Contact support immediately so the credential can be rotated.'
        }
      ]
    }
  ]
};
