import type { GuideArticle } from '../types';

export const understandNetworkPolicies: GuideArticle = {
  slug: 'network-policies',
  title: 'Network Policies',
  description:
    'How network traffic is restricted between tenants and what that means for your workloads.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 16,
  estimatedMinutes: 5,
  audience: 'Developer with namespace access',
  tags: ['network-policies', 'security', 'networking'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/understand-your-namespace-boundary',
    '/guides/managed-kubernetes-namespaces/direct-access/create-a-service'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'NetworkPolicies control which pods may talk to which. On a shared cluster they are the network-level part of your namespace boundary: they stop other tenants from reaching your pods directly and keep lateral movement impossible.'
    },
    { type: 'heading', text: 'The baseline SMEsCloud applies' },
    {
      type: 'list',
      items: [
        'Pods in your namespace can talk to each other.',
        'Public traffic reaches your pods only through the managed ingress.',
        'Direct pod-to-pod traffic from other namespaces is denied.',
        'Outbound internet access works unless your agreement restricts it.'
      ]
    },
    { type: 'heading', text: 'Viewing policies in your namespace' },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl get networkpolicies -n <your-namespace>\nkubectl describe networkpolicy <policy-name> -n <your-namespace>'
    },
    { type: 'heading', text: 'Adding your own rules' },
    {
      type: 'paragraph',
      text: 'You may create namespace-scoped NetworkPolicies to tighten traffic between your own workloads — for example allowing only your frontend pods to reach your backend pods. Keep rules additive and test carefully: a policy that selects a pod restricts all traffic to it that is not explicitly allowed.'
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Test before you rely on it',
      text: 'A mistyped label selector can cut your application off entirely. Apply policies to one workload at a time and verify connectivity after each change.'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'Pods cannot reach each other after adding a policy',
          likelyCause: 'The policy selects the pods but does not allow the needed traffic.',
          check: 'Delete the new policy and confirm connectivity returns, then fix the selectors and ports.',
          contactWhen: 'If connectivity fails with no policies of yours present, contact SMEsCloud support.'
        },
        {
          symptom: 'External dependency unreachable',
          likelyCause: 'Outbound restrictions on the namespace.',
          check: 'Confirm the endpoint and port, and whether your agreement includes egress restrictions.',
          contactWhen: 'Ask support to confirm the egress rules for your namespace.'
        }
      ]
    }
  ]
};
