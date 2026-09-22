import type { GuideArticle } from '../types';

export const dolibarrEnableAndConfigureBusinessModules: GuideArticle = {
  slug: 'business-modules',
  title: 'Business Modules',
  description: 'How to turn on the Dolibarr modules you need and adjust their settings.',
  category: 'managed-business-applications',
  product: 'dolibarr',
  order: 7,
  estimatedMinutes: 8,
  audience: 'Application administrator',
  tags: ['dolibarr', 'modules', 'configuration'],
  lastUpdated: '21 September 2026',
  prerequisites: [
    'You can sign in to Dolibarr as an administrator',
    'Company information is configured'
  ],
  relatedArticles: [
    '/guides/managed-business-applications/dolibarr/configure-company-information',
    '/guides/managed-business-applications/dolibarr/understand-users-groups-and-permissions'
  ],
  content: [
    {
      type: 'paragraph',
      text: 'Dolibarr is modular: features such as invoicing, products, proposals, and projects are separate modules that you enable as needed. A small set of well-configured modules is easier to run than many unused ones.'
    },
    { type: 'heading', text: 'Enable a module' },
    {
      type: 'steps',
      title: 'Turn on a module',
      items: [
        'Open Home, then Setup, then Modules/Applications.',
        'Find the module you need, for example Invoices or Products/Services.',
        'Switch the module on.',
        'If the module shows a setup icon, open it and work through the module’s settings.',
        'Confirm the module’s menu entries appear and that the right groups have permission to use it.'
      ]
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Enable only what you need',
      text: 'Each enabled module adds menus, permissions, and settings. Start with the modules for your immediate processes and add more later.'
    },
    { type: 'heading', text: 'Common modules to consider' },
    {
      type: 'list',
      items: [
        'Third parties and contacts: the shared customer and supplier records most modules rely on.',
        'Products and services: your catalogue, used by proposals, orders, and invoices.',
        'Proposals, orders, and invoices: the sales documents.',
        'Projects: track work linked to customers.'
      ]
    },
    { type: 'heading', text: 'If a module does not appear' },
    {
      type: 'troubleshooting',
      items: [
        {
          symptom: 'An enabled module is not in the menu',
          likelyCause: 'Missing read permission for your group, or a stale browser page',
          check: 'Reload the page, then check group permissions under Home, Users & Groups',
          contactWhen: 'The module is enabled and permissions are set but the menu is still missing'
        },
        {
          symptom: 'A module’s setup page is empty or shows an error',
          likelyCause: 'The module depends on another module that is not enabled',
          check: 'Read the module description on the Modules/Applications page and enable the dependency first',
          contactWhen: 'Dependencies are enabled but the setup page still fails'
        }
      ]
    }
  ]
};
