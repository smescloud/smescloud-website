import type { GuideArticle } from '../types';

export const containerImageAndRegistryRequirements: GuideArticle = {
  slug: 'container-images',
  title: 'Container Images',
  description:
    'How to build, tag and publish your container image so the SMEsCloud platform can run it.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 6,
  estimatedMinutes: 7,
  audience: 'Application developer',
  tags: ['container', 'registry', 'images'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/deploy-a-new-application-version',
    '/guides/managed-application-hosting/configure-application-ports',
    '/guides/managed-application-hosting/configure-health-checks'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Managed Application Hosting runs your application as a container image. You build the image, publish it to a container registry, and reference it in your deployment manifest. The platform pulls the image from the registry when it starts or updates your application.'
    },
    { type: 'heading', text: 'Image requirements' },
    {
      type: 'list',
      items: [
        'The image must start your application without interactive input.',
        'The application must listen on the port you declared during onboarding.',
        'Configuration must come from environment variables, not from files baked into the image.',
        'The image must run on a standard Linux container runtime; avoid dependencies on specific host machines.'
      ]
    },
    { type: 'heading', text: 'Registry and tagging' },
    {
      type: 'paragraph',
      text: 'Publish images to a registry the platform can reach. During onboarding you agree the registry and credentials arrangement with SMEsCloud. Use a registry path and tag style such as ghcr.io/yourorg/your-app:tag.'
    },
    {
      type: 'code',
      language: 'bash',
      code: 'docker build -t ghcr.io/yourorg/your-app:1.4.2 .\ndocker push ghcr.io/yourorg/your-app:1.4.2'
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Use unique tags for every release',
      text: 'Do not reuse tags such as latest. Every release should have its own immutable tag — a version number or commit identifier. Reusing a tag makes it impossible to tell which version is running and makes rollbacks unreliable.'
    },
    { type: 'heading', text: 'Updating the deployment' },
    {
      type: 'paragraph',
      text: 'The deployment manifest in your k8s/ directory references the image and tag. To release a new version you build and push a new tag, then update the tag in the manifest. See the deploy-a-new-application-version article for the full procedure.'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'Application fails to start with an image pull error in ArgoCD',
          likelyCause: 'The image tag does not exist in the registry, or registry access is not configured',
          check: 'Confirm the exact tag exists in your registry and matches the tag in your deployment manifest',
          contactWhen: 'The tag exists and matches but the platform still cannot pull the image'
        }
      ]
    }
  ]
};
