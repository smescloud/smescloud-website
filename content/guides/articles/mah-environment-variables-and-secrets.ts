import type { GuideArticle } from '../types';

export const environmentVariablesAndSecrets: GuideArticle = {
  slug: 'environment-variables',
  title: 'Environment Variables and Secrets',
  description:
    'How to configure non-secret environment variables in Git and how to hand secrets to SMEsCloud safely.',
  category: 'managed-application-hosting',
  product: 'mah',
  order: 7,
  estimatedMinutes: 7,
  audience: 'Application developer',
  tags: ['configuration', 'secrets', 'security'],
  lastUpdated: '21 September 2026',
  relatedArticles: [
    '/guides/managed-application-hosting/understand-the-k8s-directory',
    '/guides/managed-application-hosting/request-support'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Your application is configured through environment variables. These fall into two groups: ordinary configuration values, and secrets such as passwords, API keys and tokens. The two groups are handled differently.'
    },
    { type: 'heading', text: 'Non-secret configuration' },
    {
      type: 'paragraph',
      text: 'Ordinary, non-sensitive values — feature flags, log levels, public URLs — live in your repository, typically in a ConfigMap or an env section of the deployment manifest inside your k8s/ directory. You change them by editing the file and merging to your deployment branch.'
    },
    { type: 'heading', text: 'Secrets' },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Never commit real secrets to Git',
      text: 'Do not put passwords, tokens, private keys or any other real secret value into any file in your repository — including the k8s/ directory. Git history is permanent and anyone with repository access can read old commits.'
    },
    {
      type: 'paragraph',
      text: 'Secrets are provided through the agreed onboarding channel and the SMEsCloud-managed secrets process. On the platform they are stored as Kubernetes Secrets, and your deployment manifest references them by name so the values are injected into your container at runtime.'
    },
    {
      type: 'steps',
      title: 'Add or rotate a secret',
      items: [
        'Decide the exact environment variable name your application expects, for example DATABASE_PASSWORD.',
        'Contact SMEsCloud through the agreed channel and state the variable name and the environment it applies to. Send the value only through the approved secrets channel — never by ordinary email or in Git.',
        'SMEsCloud stores the value as a Kubernetes Secret and confirms when it is in place.',
        'If the manifest needs a new reference, update your k8s/ files to reference the secret by name and merge as normal.',
        'Verify in ArgoCD that the application syncs and returns to a Healthy state.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Your manifests may contain Secret definitions with placeholder or empty value fields to document which secrets exist. The real values are always supplied through the SMEsCloud-managed process, not through Git.'
    },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'Application starts but cannot connect to a dependent service after a config change',
          likelyCause: 'An environment variable name is misspelled or a secret reference does not match the stored secret name',
          check: 'Compare variable and secret names in your manifests against the names SMEsCloud confirmed during onboarding',
          contactWhen: 'Names match but the application still reports missing configuration'
        }
      ]
    }
  ]
};
