import type { GuideArticle } from '../types';

export const usePersistentStorage: GuideArticle = {
  slug: 'persistent-storage',
  title: 'Persistent Storage',
  description:
    'Keep data across pod restarts with a PersistentVolumeClaim in your namespace.',
  category: 'managed-kubernetes-namespaces',
  product: 'direct-access',
  order: 13,
  estimatedMinutes: 8,
  audience: 'Developer with namespace access',
  tags: ['storage', 'pvc', 'data'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-kubernetes-namespaces/direct-access/deploy-a-workload',
    '/guides/managed-kubernetes-namespaces/direct-access/understand-backup-options',
    '/guides/managed-kubernetes-namespaces/direct-access/request-more-resources'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Files written inside a container disappear when the pod restarts. For data that must survive — uploads, databases, state — create a PersistentVolumeClaim (PVC) and mount it into your pods.'
    },
    { type: 'heading', text: 'Create a claim' },
    {
      type: 'code',
      language: 'yaml',
      code: 'apiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: <your-app>-data\n  namespace: <your-namespace>\nspec:\n  accessModes:\n    - ReadWriteOnce\n  resources:\n    requests:\n      storage: 5Gi'
    },
    {
      type: 'paragraph',
      text: 'You do not choose a StorageClass unless SMEsCloud has told you which ones are available — omitting it uses the cluster default.'
    },
    { type: 'heading', text: 'Mount it in a Deployment' },
    {
      type: 'code',
      language: 'yaml',
      code: 'spec:\n  containers:\n    - name: app\n      image: <your-image>:<tag>\n      volumeMounts:\n        - name: data\n          mountPath: /data\n  volumes:\n    - name: data\n      persistentVolumeClaim:\n        claimName: <your-app>-data'
    },
    { type: 'heading', text: 'Verify' },
    {
      type: 'steps',
      items: [
        'Apply the PVC and check it reaches the Bound state: kubectl get pvc -n <your-namespace>.',
        'Apply the updated Deployment and wait for the rollout.',
        'Write a test file into the mount path, restart the deployment, and confirm the file is still there.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      text: 'Storage size counts toward your allocation. If a claim stays Pending, check events with kubectl describe pvc — you may need to request more storage from SMEsCloud support.'
    },
    {
      type: 'callout',
      variant: 'note',
      text: 'A PVC keeps data across restarts, but it is not a backup. See the backup options article for how data protection works.'
    }
  ]
};
