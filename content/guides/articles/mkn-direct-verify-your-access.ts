import type { GuideArticle } from '../types';

export const verifyYourAccess: GuideArticle = {
  slug: 'verify-your-access',
  title: 'Verify Access',
  description:
    'Confirm exactly which actions your credentials allow inside your namespace before you start deploying.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 6,
  estimatedMinutes: 5,
  audience: 'Developer with namespace access',
  tags: ['kubectl', 'permissions', 'verification'],
  lastUpdated: '21 September 2026',
  prerequisites: ['You can connect to your namespace with kubectl.'],
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/connect-to-your-namespace',
    '/guides/managed-kubernetes-namespaces/direct-access/understand-your-namespace-boundary'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Your account uses role-based access control (RBAC) scoped to your namespace. Before deploying anything, spend a minute confirming what you can and cannot do — it avoids surprises later.'
    },
    { type: 'heading', text: 'Check basic read access' },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl get pods -n <your-namespace>\nkubectl get services -n <your-namespace>'
    },
    {
      type: 'paragraph',
      text: 'Both commands should succeed, even if they report no resources found.'
    },
    { type: 'heading', text: 'Check specific permissions' },
    {
      type: 'paragraph',
      text: 'kubectl can ask the API whether your identity is allowed to perform an action:'
    },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl auth can-i create deployments -n <your-namespace>\nkubectl auth can-i create services -n <your-namespace>\nkubectl auth can-i list secrets -n <your-namespace>'
    },
    {
      type: 'paragraph',
      text: 'Each line answers yes or no. A yes for the resources you plan to use means your access is working as intended.'
    },
    { type: 'heading', text: 'Confirm the boundary holds' },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl get pods -n kube-system\nkubectl get nodes'
    },
    {
      type: 'paragraph',
      text: 'Both commands should be refused with a "forbidden" error. That refusal is expected and healthy — it proves your access stops at your namespace boundary.'
    },
    {
      type: 'callout',
      variant: 'note',
      text: 'If a command you expected to work answers no, note the exact verb and resource and include it in a support request so SMEsCloud can check your role binding.'
    }
  ]
};
