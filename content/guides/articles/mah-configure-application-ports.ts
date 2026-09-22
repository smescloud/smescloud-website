import type { GuideArticle } from '../types';

export const configureApplicationPorts: GuideArticle = {
  slug: 'ports-and-connectivity',
  title: 'Ports and Connectivity',
  description:
    'How the port your application listens on connects to the Service and ingress definitions in your manifests.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 9,
  estimatedMinutes: 5,
  audience: 'Application developer',
  tags: ['networking', 'ports', 'configuration'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/configure-health-checks',
    '/guides/managed-application-hosting/configure-your-domain'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Your application listens on a port inside its container — for example 8080. The platform routes traffic to that port using two definitions in your k8s/ directory: the container port in the deployment manifest and the port mapping in the Service manifest.'
    },
    { type: 'heading', text: 'How the pieces connect' },
    {
      type: 'list',
      items: [
        'Your container listens on its application port, for example 8080.',
        'The deployment manifest declares that container port so the platform knows where the application listens.',
        'The Service manifest maps an internal service port to that container port.',
        'For web-facing applications, the ingress sends external HTTPS traffic for your domain to the Service.'
      ]
    },
    {
      type: 'callout',
      variant: 'important',
      title: 'Three places must agree',
      text: 'The port your application actually listens on, the container port in the deployment manifest, and the target port in the Service manifest must all match. A mismatch is a common reason a deployment starts but serves no traffic.'
    },
    { type: 'heading', text: 'Changing the port' },
    {
      type: 'steps',
      title: 'Change your application port',
      items: [
        'Update your application to listen on the new port and verify it locally in a container.',
        'Update the container port in k8s/deployment.yaml.',
        'Update the target port in k8s/service.yaml to the same value.',
        'Update any health probe ports that reference the old value.',
        'Merge the changes and confirm in ArgoCD that the application becomes Synced and Healthy.',
        'Tell SMEsCloud support about the change so platform documentation stays accurate.'
      ]
    },
    {
      type: 'paragraph',
      text: 'External traffic always arrives over HTTPS on the standard port 443 regardless of your internal application port. You do not need to configure TLS ports in your container — TLS is terminated at the platform ingress layer.'
    }
  ]
};
