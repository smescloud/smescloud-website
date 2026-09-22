import type { GuideArticle } from '../types';

export const copyTheKubernetesManifestsIntoYourRepository: GuideArticle = {
  slug: 'prepare-manifests-repository',
  title: 'Prepare Manifests Repository',
  description:
    'How to place the SMEsCloud deployment package into your own Git repository and verify it is picked up.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 5,
  estimatedMinutes: 8,
  audience: 'Application developer',
  tags: ['onboarding', 'git', 'manifests'],
  lastUpdated: '21 September 2026',
  prerequisites: ['Received a deployment package from SMEsCloud'],
  relatedArticles: [
    '/guides/managed-application-hosting/understand-the-k8s-directory',
    '/guides/managed-application-hosting/find-your-application-in-argocd',
    '/guides/managed-application-hosting/understand-sync-status'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Once SMEsCloud has prepared your deployment package, you place it in your own Git repository. This makes your repository the single source of truth for both the application and the way it is deployed.'
    },
    { type: 'heading', text: 'Procedure' },
    {
      type: 'steps',
      title: 'Add the manifests to your repository',
      items: [
        'Create a k8s/ directory at the root of your repository if it does not already exist.',
        'Copy the files from the deployment package into k8s/, keeping the file names exactly as supplied.',
        'Check that no real secret values were copied — secrets must not live in Git.',
        'Commit the files on a branch and open a pull request for review, following your normal team process.',
        'Merge to the branch that SMEsCloud configured as the deployment branch, usually your main branch.',
        'Where Managed GitOps is included, open the ArgoCD interface and confirm your application reports a Synced status.'
      ]
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Keep the agreed directory path',
      text: 'SMEsCloud configures the GitOps tooling to watch a specific repository, branch and directory path. If you move or rename the k8s/ directory, deployments will stop updating. Tell SMEsCloud before restructuring.'
    },
    { type: 'heading', text: 'Verifying the result' },
    {
      type: 'paragraph',
      text: 'After merging, the platform picks up the new or updated manifests automatically where Managed GitOps applies. Your application should appear in ArgoCD and reach a Synced and Healthy state. If it does not, check the sync status article and then contact SMEsCloud support with what you observe.'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'Application does not appear in ArgoCD after merging',
          likelyCause: 'The manifests were placed at a path different from the one configured during onboarding',
          check: 'Confirm the directory name and branch match what SMEsCloud documented for your onboarding',
          contactWhen: 'The path and branch are correct but nothing appears after several minutes'
        },
        {
          symptom: 'ArgoCD shows an error on the new manifests',
          likelyCause: 'A file was renamed or edited incorrectly during the copy',
          check: 'Compare the files in your repository against the originals in the deployment package',
          contactWhen: 'The files match the package but the error remains'
        }
      ]
    }
  ]
};
