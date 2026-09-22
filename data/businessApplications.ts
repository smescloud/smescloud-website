export type BusinessApplication = {
  id: string;
  title: string;
  description: string;
  status: 'available' | 'launching-soon';
  profile: string;
  functions: string[];
  whatWeConfigure: string[];
  notes: string[];
  documentationUrl: string;
  ctaLabel: string;
  ctaValue: string;
};

export const businessApplications: BusinessApplication[] = [
  {
    id: 'espocrm',
    title: 'EspoCRM',
    description:
      'Manage leads, customer records, sales activities and support workflows.',
    status: 'available',
    profile:
      'Suitable for small teams who need CRM, customer records and basic sales process support.',
    functions: [
      'Leads, contacts and accounts',
      'Sales opportunities and activity tracking',
      'Support cases and task management',
      'Custom fields and business process automation'
    ],
    whatWeConfigure: [
      'Application deployment and infrastructure',
      'HTTPS and domain configuration',
      'Monitoring and alerting',
      'Standard application settings and initial business configuration'
    ],
    notes: [
      'Migrations are handled as part of requirements intake.',
      'Backups are included according to the selected protection plan.',
      'SSO availability is assessed during the deployment review.'
    ],
    documentationUrl: 'https://www.espocrm.com/documentation/',
    ctaLabel: 'Request EspoCRM in the wizard',
    ctaValue: 'espocrm'
  },
  {
    id: 'dolibarr',
    title: 'Dolibarr',
    description:
      'Manage invoicing, products, orders, operations and internal business processes.',
    status: 'available',
    profile:
      'Suitable for businesses that need ERP capabilities such as invoicing, stock and order management.',
    functions: [
      'Invoicing and order management',
      'Product and inventory tracking',
      'Customer and supplier management',
      'Basic financial and workflow tools'
    ],
    whatWeConfigure: [
      'Application deployment and infrastructure',
      'HTTPS and domain configuration',
      'Monitoring and alerting',
      'Standard application settings and initial business configuration'
    ],
    notes: [
      'Migrations are handled as part of requirements intake.',
      'Backups are included according to the selected protection plan.',
      'SSO availability is assessed during the deployment review.'
    ],
    documentationUrl: 'https://wiki.dolibarr.org/index.php/Main_Page',
    ctaLabel: 'Request Dolibarr in the wizard',
    ctaValue: 'dolibarr'
  },
  {
    id: 'business-workspace',
    title: 'Business Workspace',
    description:
      'Bring email, files, office tools, communication and collaboration into one browser-based workspace.',
    status: 'launching-soon',
    profile:
      'A browser workspace for teams that want collaboration tools without managing the underlying software stack.',
    functions: [
      'Email and calendar tools',
      'File storage and documentation',
      'Browser collaboration and communication',
      'Shared workspace access and administration'
    ],
    whatWeConfigure: [
      'Workspace deployment and infrastructure',
      'HTTPS and domain configuration',
      'Platform monitoring and alerting'
    ],
    notes: [
      'This service is launching soon and currently does not accept new deployments.',
      'Customers may request details during the requirements review process.'
    ],
    documentationUrl: 'https://example.com/business-workspace',
    ctaLabel: 'Launching soon',
    ctaValue: ''
  }
];
