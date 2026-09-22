import type { GuideArticle } from '../types';

export const configurePersistentStorage: GuideArticle = {
  slug: 'persistent-storage',
  title: 'Persistent Storage',
  description:
    'Declare PersistentVolumeClaims in Git so your data survives pod restarts.',
  category: 'managed-kubernetes-namespaces',
  product: 'managed-gitops',
  order: 13,
  estimatedMinutes: 7,
  audience: 'Developer using GitOps',
  tags: ['storage', 'pvc', 'gitops'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/managed-gitops/understand-backup-options',
    '/guides/managed-kubernetes-namespaces/managed-gitops/understand-resource-limits',
    '/guides/managed-kubernetes-namespaces/managed-gitops/request-resource-changes'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Anything a container writes to its own filesystem vanishes on restart. For uploads, databases and other state, declare a PersistentVolumeClaim in your tracked directory and mount it into the workload.'
    },
    { type: 'heading', text: 'Declare the claim in Git' },
    {
      type: 'code',
      language: 'yaml',
      code: 'apiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: <your-app>-data\n  namespace: <your-namespace>\nspec:\n  accessModes:\n    - ReadWriteOnce\n  resources:\n    requests:\n      storage: 5Gi'
    },
    {
      type: 'paragraph',
      text: 'Do not specify a StorageClass unless SMEsCloud has told you which to use — omitting it selects the cluster default.'
    },
    { type: 'heading', text: 'Mount it from the Deployment' },
    {
      type: 'code',
      language: 'yaml',
      code: 'spec:\n  containers:\n    - name: app\n      image: <your-image>:<tag>\n      volumeMounts:\n        - name: data\n          mountPath: /data\n  volumes:\n    - name: data\n      persistentVolumeClaim:\n        claimName: <your-app>-data'
    },
    { type: 'heading', text: 'Roll out and verify' },
    {
      type: 'steps',
      items: [
        'Merge the change and let ArgoCD sync.',
        'In the resource tree, confirm the PVC node shows Bound.',
        'Confirm the application reaches Healthy and the pod starts with the volume mounted.',
        'Write a test file through the application, restart the workload and confirm the file persists.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      text: 'Storage counts toward your allocation. A claim that stays Pending in ArgoCD usually means the size exceeds what is available — check the node events and request more storage from SMEsCloud support if needed.'
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Deleting the claim deletes the data',
      text: 'If you remove the PVC from Git and sync with pruning enabled, the claim — and with default reclaim settings the data — is deleted. Treat PVC removals with the same care as a database drop.'
    }
  ]
};
