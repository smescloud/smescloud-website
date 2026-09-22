import type { GuideArticle } from '../types';

export const prepareKubernetesManifests: GuideArticle = {
  slug: 'prepare-manifests',
  title: 'Prepare Manifests',
  description:
    'Write plain manifests that deploy cleanly into your namespace through ArgoCD.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 3,
  estimatedMinutes: 9,
  audience: 'Developer using GitOps',
  tags: ['gitops', 'manifests', 'yaml'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/understand-the-repository-workflow',
    '/guides/managed-kubernetes-namespaces/managed-gitops/submit-manifest-changes',
    '/guides/managed-kubernetes-namespaces/managed-gitops/understand-resource-limits'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Your tracked directory should contain plain Kubernetes YAML — Deployments, Services, ConfigMaps, PersistentVolumeClaims and Ingress entries. Keep it simple: one resource per document, clearly named.'
    },
    { type: 'heading', text: 'A minimal set of files' },
    {
      type: 'list',
      items: [
        'deployment.yaml — your application workload, with resource requests and limits.',
        'service.yaml — a ClusterIP Service pointing at the deployment.',
        'ingress.yaml — the hostname route, once agreed with SMEsCloud.',
        'configmap.yaml — non-sensitive configuration.',
        'pvc.yaml — storage claims, if your app keeps data.'
      ]
    },
    { type: 'heading', text: 'Rules that keep syncs green' },
    {
      type: 'steps',
      items: [
        'Set metadata.namespace to your namespace, or omit it and let ArgoCD set the destination.',
        'Always declare resource requests and limits — the namespace quota rejects pods without them.',
        'Never include cluster-scoped resources (ClusterRoles, CustomResourceDefinitions, StorageClasses). ArgoCD is not permitted to create them and the sync will fail.',
        'Do not reference other namespaces in manifests.',
        'Keep secrets out of Git — ask SMEsCloud about the agreed secrets approach.'
      ]
    },
    {
      type: 'code',
      language: 'yaml',
      code: 'apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: <your-app>\n  namespace: <your-namespace>\nspec:\n  replicas: 2\n  selector:\n    matchLabels:\n      app: <your-app>\n  template:\n    metadata:\n      labels:\n        app: <your-app>\n    spec:\n      containers:\n        - name: app\n          image: <your-image>:<tag>\n          ports:\n            - containerPort: 8080\n          resources:\n            requests:\n              cpu: 100m\n              memory: 128Mi\n            limits:\n              cpu: 500m\n              memory: 512Mi'
    },
    {
      type: 'callout',
      variant: 'important',
      text: 'Validate YAML before merging. A syntax error in the tracked branch blocks every sync until it is fixed, not just the broken file\u2019s changes.'
    }
  ]
};
