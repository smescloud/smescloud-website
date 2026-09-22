import type { GuideArticle } from '../types';

export const gettingStarted: GuideArticle = {
  slug: 'getting-started',
  title: 'Getting Started',
  description:
    'Choose the right operating model for your SMEsCloud managed Kubernetes namespace before you begin day-to-day work.',
  category: 'managed-kubernetes-namespaces',
  product: 'mkn',
  order: 1,
  estimatedMinutes: 4,
  audience: 'Namespace owner',
  tags: ['kubernetes', 'namespace', 'onboarding', 'gitops', 'kubectl'],
  lastUpdated: '2026-09-21',
  prerequisites: [
    'Your SMEsCloud onboarding email identifies whether your namespace is direct access, managed GitOps, or both.',
    'You know who in your team will own application changes, access requests, and support communication.'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'An SMEsCloud managed Kubernetes namespace gives your team an isolated operating space inside a platform managed by SMEsCloud. Your team works inside the assigned namespace only; platform namespaces and cluster-wide administration remain managed by SMEsCloud.'
    },
    {
      type: 'heading',
      text: 'Choose an operating model'
    },
    {
      type: 'list',
      title: 'Most customers use one of these models:',
      items: [
        'Direct Kubernetes Access: use kubectl against your namespace for approved workloads and day-to-day checks.',
        'Managed GitOps: submit Kubernetes manifest changes through Git, with ArgoCD applying approved changes.',
        'Hybrid: use direct access for limited troubleshooting while Git remains the source of truth for production manifests.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'SMEsCloud manages',
      text: 'SMEsCloud manages the underlying cluster, platform namespaces, ingress platform, certificates and monitoring according to your service. Your team manages the workloads and configuration inside your namespace.'
    },
    {
      type: 'heading',
      text: 'Start with the right track'
    },
    {
      type: 'steps',
      items: [
        'Confirm the operating model listed in your onboarding details.',
        'For kubectl-based work, start with the Direct Kubernetes Access guides.',
        'For Git-based deployments, start with the Managed GitOps guides.',
        'Keep support contacts current so access and incident requests reach the right people.'
      ]
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Namespace boundary',
      text: 'Do not attempt to modify platform namespaces such as kube-system, argocd, monitoring, cert-manager or ingress components. Your access and responsibilities are scoped to your assigned namespace.'
    },
    {
      type: 'heading',
      text: 'Expected result'
    },
    {
      type: 'paragraph',
      text: 'You know which documentation path to follow and what SMEsCloud manages for you before you begin deploying or operating workloads.'
    }
  ]
};
