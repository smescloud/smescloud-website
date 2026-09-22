import type { GuideArticle } from '../types';

export const connectToYourNamespace: GuideArticle = {
  slug: 'connect',
  title: 'Connect to Your Namespace',
  description:
    'Point kubectl at your kubeconfig and run your first command against your namespace.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 5,
  estimatedMinutes: 5,
  audience: 'Developer with namespace access',
  tags: ['kubectl', 'kubeconfig', 'connect'],
  lastUpdated: '21 September 2026',
  prerequisites: [
    'kubectl is installed.',
    'Your kubeconfig is stored safely on your workstation.'
  ],
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/install-kubectl',
    '/guides/managed-kubernetes-namespaces/direct-access/verify-your-access'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'kubectl finds your credentials either from the default location (~/.kube/config) or from the KUBECONFIG environment variable. If you stored the file under a different name or path, set the variable first.'
    },
    {
      type: 'code',
      language: 'bash',
      code: 'export KUBECONFIG=/path/to/your-kubeconfig'
    },
    {
      type: 'code',
      language: 'powershell',
      code: '$env:KUBECONFIG = "C:\\path\\to\\your-kubeconfig"'
    },
    { type: 'heading', text: 'Run your first command' },
    {
      type: 'steps',
      items: [
        'Open a terminal.',
        'Confirm kubectl sees your context: it should show the context name supplied in your kubeconfig.',
        'List the pods in your namespace. A new namespace may simply report that no resources were found — that is a successful connection.'
      ]
    },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl config current-context\nkubectl get pods -n <your-namespace>'
    },
    {
      type: 'callout',
      variant: 'note',
      text: 'Get into the habit of adding -n <your-namespace> to every command. It keeps you inside your boundary and avoids confusing "forbidden" errors from the default namespace.'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: "'Unable to connect to the server' or a timeout",
          likelyCause: 'Network restrictions, VPN requirement, or a typo in the kubeconfig path.',
          check: 'Confirm KUBECONFIG points at the real file and try from an allowed network.',
          contactWhen: 'If the network path should be open but the API is unreachable, contact SMEsCloud support.'
        },
        {
          symptom: "'the server has asked for the client to provide credentials'",
          likelyCause: 'The kubeconfig is damaged, expired or revoked.',
          check: 'Re-check you are using the file from the secure delivery, unmodified.',
          contactWhen: 'Ask support to verify or re-issue your credential.'
        }
      ]
    }
  ]
};
