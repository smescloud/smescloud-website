import type { GuideArticle } from '../types';

export const deployANewApplicationVersion: GuideArticle = {
  slug: 'deploy-a-new-version',
  title: 'Deploy a New Version',
  description:
    'The standard release procedure: build and push a new image, update the manifest in Git, and verify in ArgoCD.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 16,
  estimatedMinutes: 8,
  audience: 'Application developer',
  tags: ['deployment', 'release', 'gitops'],
  lastUpdated: '21 September 2026',
  prerequisites: [
    'Container image and registry set up',
    'Deployment branch configured with SMEsCloud'
  ],
  relatedArticles: [
    '/guides/managed-application-hosting/container-image-and-registry-requirements',
    '/guides/managed-application-hosting/understand-sync-status',
    '/guides/managed-application-hosting/roll-back-a-deployment'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Releasing a new version is a Git operation. You build and push a new container image, update the image tag in your deployment manifest, and merge. Where Managed GitOps is included, ArgoCD detects the change and applies it automatically.'
    },
    { type: 'heading', text: 'Release procedure' },
    {
      type: 'steps',
      title: 'Deploy a new version',
      items: [
        'Finish and test your application changes on a branch.',
        'Build a new container image with a unique tag, for example ghcr.io/yourorg/your-app:1.4.3.',
        'Push the image to your registry and confirm the tag exists there.',
        'Update the image tag in k8s/deployment.yaml to the new tag.',
        'Open a pull request, get review, and merge to your deployment branch.',
        'In ArgoCD, watch the application move through OutOfSync and Progressing to Synced and Healthy.',
        'Verify the running version — check the applied commit in ArgoCD matches your merge commit, and smoke-test the site.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Push the image before merging',
      text: 'If you merge a manifest that references an image tag the registry does not have yet, the platform cannot start the new version and the application can go Degraded. Always push the image first, then merge.'
    },
    { type: 'heading', text: 'If something goes wrong' },
    {
      type: 'paragraph',
      text: 'If the new version fails its health checks or goes Degraded, roll back using the rollback procedure in this series, then investigate offline. Do not leave the application in a broken state while you debug.'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'ArgoCD stays OutOfSync after merging',
          likelyCause: 'The merge went to a different branch than the one ArgoCD watches, or the change has not been detected yet',
          check: 'Confirm the commit is on the configured deployment branch and wait a few minutes for detection',
          contactWhen: 'The commit is on the right branch but the status never updates'
        },
        {
          symptom: 'New version goes Degraded immediately',
          likelyCause: 'The image tag does not exist, or the new version fails its health checks',
          check: 'Confirm the image tag exists in the registry and review the application logs',
          contactWhen: 'The image exists and logs show no obvious application error'
        }
      ]
    }
  ]
};
