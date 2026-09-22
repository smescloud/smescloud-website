import type { GuideArticle } from '../types';

export const installKubectl: GuideArticle = {
  slug: 'install-kubectl',
  title: 'Install kubectl',
  description:
    'Install the kubectl command-line tool on your workstation so you can manage workloads in your namespace.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 4,
  estimatedMinutes: 6,
  audience: 'Developer with namespace access',
  tags: ['kubectl', 'installation', 'tooling'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/store-your-kubeconfig-safely',
    '/guides/managed-kubernetes-namespaces/direct-access/connect-to-your-namespace'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'kubectl is the standard Kubernetes command-line tool. You run it locally; it authenticates with your kubeconfig and sends requests to the cluster API on your behalf.'
    },
    { type: 'heading', text: 'Install on your operating system' },
    {
      type: 'steps',
      items: [
        'Windows: install with winget, Chocolatey, or download the kubectl binary from the official Kubernetes release page and add it to your PATH.',
        'macOS: install with Homebrew (brew install kubectl) or download the binary.',
        'Linux: install through your distribution\u2019s package manager or download the binary from the official Kubernetes release page.'
      ]
    },
    {
      type: 'code',
      language: 'powershell',
      code: 'winget install -e --id Kubernetes.kubectl'
    },
    { type: 'heading', text: 'Check the installation' },
    {
      type: 'paragraph',
      text: 'Verify kubectl runs and reports its client version. This check does not contact the cluster yet.'
    },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl version --client'
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Version skew',
      text: 'Keep your kubectl version within one minor release of the cluster version. If a command behaves unexpectedly, ask SMEsCloud support which cluster version you are on.'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: "'kubectl' is not recognised",
          likelyCause: 'The binary is not on your PATH, or the terminal was open during installation.',
          check: 'Open a new terminal window and try again; confirm the install location is in your PATH.',
          contactWhen: 'Only if kubectl itself fails to run after reinstall — this is a local issue, not a cluster issue.'
        }
      ]
    }
  ]
};
