import type { GuideArticle } from '../types';

export const storeYourKubeconfigSafely: GuideArticle = {
  slug: 'secure-your-kubeconfig',
  title: 'Secure Your Kubeconfig',
  description:
    'Keep your kubeconfig usable for kubectl but protected from accidental exposure.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 3,
  estimatedMinutes: 4,
  audience: 'Developer with namespace access',
  tags: ['kubeconfig', 'security', 'workstation'],
  lastUpdated: '21 September 2026',
  prerequisites: [
    'You have received your kubeconfig through the secure onboarding delivery.'
  ],
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/receive-your-kubeconfig-securely',
    '/guides/managed-kubernetes-namespaces/direct-access/install-kubectl'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'kubectl reads its credentials from a kubeconfig file. The conventional location is a file named config inside a .kube directory in your user profile, but you can keep it anywhere and point kubectl at it.'
    },
    { type: 'heading', text: 'Recommended storage' },
    {
      type: 'steps',
      items: [
        'Create a .kube directory in your user profile if it does not exist.',
        'Move the downloaded kubeconfig there and rename it to config, or keep the original name and use the KUBECONFIG environment variable to point at it.',
        'Restrict file permissions so only your user account can read it.',
        'Remove any leftover copies from your Downloads folder.'
      ]
    },
    {
      type: 'code',
      language: 'bash',
      code: 'chmod 600 ~/.kube/config'
    },
    { type: 'heading', text: 'Rules to follow' },
    {
      type: 'list',
      items: [
        'Never commit the kubeconfig to Git — not even to a private repository.',
        'Add the filename to .gitignore in any project where it might accidentally land.',
        'Do not store it in shared folders, wikis, password-less notes apps or CI logs.',
        'If several people need access, ask SMEsCloud about issuing separate credentials rather than sharing one file.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      text: 'If the file is ever committed or shared by mistake, treat it as compromised and ask SMEsCloud support to rotate your credential immediately.'
    }
  ]
};
