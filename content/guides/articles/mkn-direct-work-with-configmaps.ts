import type { GuideArticle } from '../types';

export const workWithConfigMaps: GuideArticle = {
  slug: 'configmaps',
  title: 'ConfigMaps',
  description:
    'Keep non-sensitive configuration out of your container images using ConfigMaps.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 14,
  estimatedMinutes: 6,
  audience: 'Developer with namespace access',
  tags: ['configmaps', 'configuration'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/work-with-secrets',
    '/guides/managed-kubernetes-namespaces/direct-access/deploy-a-workload',
    '/guides/managed-kubernetes-namespaces/direct-access/restart-a-deployment'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'A ConfigMap stores non-sensitive configuration — feature flags, endpoints, file contents — separately from your image, so you can change settings without rebuilding.'
    },
    { type: 'heading', text: 'Create a ConfigMap' },
    {
      type: 'code',
      language: 'yaml',
      code: 'apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: <your-app>-config\n  namespace: <your-namespace>\ndata:\n  APP_ENV: production\n  LOG_LEVEL: info'
    },
    { type: 'heading', text: 'Consume it from a Deployment' },
    {
      type: 'code',
      language: 'yaml',
      code: 'spec:\n  containers:\n    - name: app\n      image: <your-image>:<tag>\n      envFrom:\n        - configMapRef:\n            name: <your-app>-config'
    },
    {
      type: 'paragraph',
      text: 'Each key becomes an environment variable in the container. For file-style configuration, mount the ConfigMap as a volume instead.'
    },
    { type: 'heading', text: 'Update configuration' },
    {
      type: 'steps',
      items: [
        'Edit the manifest and apply it again with kubectl apply -f configmap.yaml.',
        'Environment variables do not update in running pods — restart the deployment to pick up changes.',
        'Confirm the new values with kubectl describe configmap <your-app>-config -n <your-namespace>.'
      ]
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Not for secrets',
      text: 'ConfigMaps are stored and shown in plain text. Passwords, tokens and keys belong in Secrets, not ConfigMaps.'
    }
  ]
};
