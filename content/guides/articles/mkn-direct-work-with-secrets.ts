import type { GuideArticle } from '../types';

export const workWithSecrets: GuideArticle = {
  slug: 'secrets',
  title: 'Secrets',
  description:
    'Store passwords and tokens as Kubernetes Secrets inside your namespace and consume them safely.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 15,
  estimatedMinutes: 7,
  audience: 'Developer with namespace access',
  tags: ['secrets', 'security', 'configuration'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/work-with-configmaps',
    '/guides/managed-kubernetes-namespaces/direct-access/deploy-a-workload',
    '/guides/managed-kubernetes-namespaces/direct-access/store-your-kubeconfig-safely'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Secrets hold sensitive values such as database passwords and API tokens. They are scoped to your namespace and only readable with your namespace credentials.'
    },
    { type: 'heading', text: 'Create a Secret' },
    {
      type: 'code',
      language: 'bash',
      code: 'kubectl create secret generic <your-app>-secrets \\\n  --from-literal=DB_PASSWORD=<your-password> \\\n  -n <your-namespace>'
    },
    {
      type: 'paragraph',
      text: 'Creating from literals avoids writing the value into a YAML file. If you do use a manifest, values must be base64-encoded — and the file must never be committed to Git.'
    },
    { type: 'heading', text: 'Consume a Secret' },
    {
      type: 'code',
      language: 'yaml',
      code: 'spec:\n  containers:\n    - name: app\n      image: <your-image>:<tag>\n      env:\n        - name: DB_PASSWORD\n          valueFrom:\n            secretKeyRef:\n              name: <your-app>-secrets\n              key: DB_PASSWORD'
    },
    { type: 'heading', text: 'Good practice' },
    {
      type: 'list',
      items: [
        'Keep secret values out of Git, tickets, chat and CI logs.',
        'Rotate credentials by updating the Secret and restarting the deployment.',
        'Give each application its own Secret rather than sharing one across workloads.',
        'Use kubectl get secret (not describe with output piping into files) when inspecting metadata.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      text: 'Base64 is encoding, not encryption. Anyone with read access to Secrets in your namespace can decode the values — protect your kubeconfig accordingly.'
    },
    {
      type: 'callout',
      variant: 'note',
      text: 'Pods pick up changed environment variables only after a restart. Update the Secret, then run a rollout restart.'
    }
  ]
};
