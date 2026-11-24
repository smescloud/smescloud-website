import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createDolibarrEnquiry, type WebsiteEnquiry } from '../lib/dolibarr/enquiries';
import { DolibarrApiError, dolibarrRequest } from '../lib/dolibarr/client';

vi.mock('../lib/dolibarr/client', async () => {
  const actual = await vi.importActual<typeof import('../lib/dolibarr/client')>('../lib/dolibarr/client');
  return { ...actual, dolibarrRequest: vi.fn() };
});

const mockedRequest = vi.mocked(dolibarrRequest);
const submissionId = '550e8400-e29b-41d4-a716-446655440000';

const namespaceEnquiry: WebsiteEnquiry = {
  formType: 'managed-kubernetes-namespace', fullName: 'Jane Doe', businessName: 'Acme Ltd',
  email: 'jane@acme.example', country: 'United Kingdom', solution: 'Managed Kubernetes Namespace',
  requirements: {
    cpu: '2 vCPU', memory: '4 GB', persistentStorage: '20 GB', accessMode: 'Managed GitOps',
    backup: false, https: true, highAvailability: false
  },
  submissionId
};

const hostingComponents = [
  { id: 'api-1', name: 'API', componentType: 'Web Service', customComponentType: null, containerImage: 'ghcr.io/api', port: 8080, replicas: 1, cpu: 0.5, memory: 2, storage: { value: 5, unit: 'GB' }, publiclyAccessible: true },
  { id: 'database-1', name: 'Database', componentType: 'Database', customComponentType: null, containerImage: 'ghcr.io/database', port: 1443, replicas: 1, cpu: 0.5, memory: 2, storage: { value: 10, unit: 'GB' }, publiclyAccessible: false }
] as const;

const hostingEnquiry: WebsiteEnquiry = {
  ...namespaceEnquiry,
  formType: 'managed-application-hosting',
  solution: 'Managed Application Hosting',
  requirements: { components: hostingComponents }
};

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, 'info').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

describe('createDolibarrEnquiry project lifecycle', () => {
  it('treats HTTP 304 from validation as idempotent success and returns the project ref', async () => {
    mockedRequest.mockImplementation(async (endpoint: string, options?: { method?: string }) => {
      if (endpoint.startsWith('projects?')) return [];
      if (endpoint.startsWith('thirdparties/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'thirdparties' && options?.method === 'POST') return 10;
      if (endpoint.startsWith('contacts/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'contacts' && options?.method === 'POST') return 20;
      if (endpoint === 'projects' && options?.method === 'POST') return 30;
      if (endpoint === 'projects/30/validate') throw new DolibarrApiError(304, null);
      if (endpoint === 'projects/30') return { id: 30, ref: 'PROJ2609-0007' };
      throw new Error(`Unexpected Dolibarr call: ${options?.method ?? 'GET'} ${endpoint}`);
    });

    await expect(createDolibarrEnquiry(namespaceEnquiry)).resolves.toEqual({
      thirdPartyId: 10, contactId: 20, projectId: 30, projectRef: 'PROJ2609-0007'
    });
  });

  it('fails when project validation returns another error', async () => {
    mockedRequest.mockImplementation(async (endpoint: string, options?: { method?: string }) => {
      if (endpoint.startsWith('projects?')) return [];
      if (endpoint.startsWith('thirdparties/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'thirdparties' && options?.method === 'POST') return 10;
      if (endpoint.startsWith('contacts/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'contacts' && options?.method === 'POST') return 20;
      if (endpoint === 'projects' && options?.method === 'POST') return 30;
      if (endpoint === 'projects/30/validate') throw new DolibarrApiError(500, { error: 'boom' });
      throw new Error(`Unexpected Dolibarr call: ${options?.method ?? 'GET'} ${endpoint}`);
    });
    await expect(createDolibarrEnquiry(namespaceEnquiry)).rejects.toMatchObject({ status: 500 });
    expect(mockedRequest).not.toHaveBeenCalledWith('projects/30');
  });

  it('creates an MBA project with mapped array_options and a concise note', async () => {
    const enquiry: WebsiteEnquiry = {
      ...namespaceEnquiry, formType: 'managed-business-applications', solution: 'Managed Business Applications',
      requirements: {
        hostingPlanId: 'app-essential', hostingPlanName: 'App Essential', advertisedMonthlyPriceCents: 630,
        currency: 'EUR', billingPeriod: 'monthly', vatExclusive: true, customerType: 'agency',
        agencyEndCustomerReference: 'CLIENT-42', administratorName: 'Jane Doe', administratorEmail: 'jane@acme.example',
        businessType: 'Small business', intendedApplication: 'EspoCRM', existingApplication: 'No, starting fresh',
        requiredFeatures: ['Sales pipeline'], administrators: '2'
      }
    };
    mockedRequest.mockImplementation(async (endpoint: string, options?: { method?: string }) => {
      if (endpoint.startsWith('projects?')) return [];
      if (endpoint.startsWith('thirdparties/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'thirdparties' && options?.method === 'POST') return 10;
      if (endpoint.startsWith('contacts/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'contacts' && options?.method === 'POST') return 20;
      if (endpoint === 'projects' && options?.method === 'POST') return 30;
      if (endpoint === 'projects/30/validate') return null;
      if (endpoint === 'projects/30') return { id: 30, ref: 'PROJ2610-0001' };
      throw new Error(`Unexpected Dolibarr call: ${options?.method ?? 'GET'} ${endpoint}`);
    });

    await createDolibarrEnquiry(enquiry);
    const projectCall = mockedRequest.mock.calls.find(([endpoint, options]) => endpoint === 'projects' && options?.method === 'POST');
    const body = projectCall?.[1]?.body as Record<string, unknown>;
    expect(body.array_options).toMatchObject({
      options_service_type: 'managed_business_applications', options_application: 'espocrm',
      options_business_type: 'small', options_deployment_type: 'new', options_administrators: '2',
      options_required_features: 'sales_pipeline', options_submission_id: submissionId,
      options_lead_source: 'website', options_provisioning_status: 'requirements_review'
    });
    expect(JSON.parse(String((body.array_options as Record<string, unknown>).options_workload_definition_json))).toMatchObject({
      hostingPlanId: 'app-essential', hostingPlanName: 'App Essential', advertisedMonthlyPriceCents: 630,
      currency: 'EUR', billingPeriod: 'monthly', vatExclusive: true, customerType: 'agency',
      agencyEndCustomerReference: 'CLIENT-42'
    });
    expect(body.note_private).toContain('Structured service requirements are stored in Project Extra Fields');
    expect(body.note_private).not.toContain('\nREQUIREMENTS\n');
  });

  it('reuses an existing service project before resolving the customer', async () => {
    mockedRequest.mockImplementation(async (endpoint: string) => {
      if (endpoint.startsWith('projects?')) return [{ id: 88, ref: 'PROJ2610-0088', socid: 12 }];
      if (endpoint === 'projects/88/validate') throw new DolibarrApiError(304, null);
      if (endpoint === 'projects/88') return { id: 88, ref: 'PROJ2610-0088', socid: 12 };
      throw new Error(`Unexpected Dolibarr call: GET ${endpoint}`);
    });
    const result = await createDolibarrEnquiry(namespaceEnquiry);
    expect(result).toEqual({ thirdPartyId: 12, contactId: 0, projectId: 88, projectRef: 'PROJ2610-0088' });
    expect(mockedRequest).not.toHaveBeenCalledWith('thirdparties', expect.anything());
    expect(mockedRequest).not.toHaveBeenCalledWith('projects', expect.objectContaining({ method: 'POST' }));
  });
});

describe('Managed Application Hosting task creation', () => {
  it('creates a Helm project but no fake chart component tasks', async () => {
    const helmEnquiry: WebsiteEnquiry = {
      ...hostingEnquiry,
      requirements: {
        schemaVersion: 2, deploymentMethod: 'helm',
        application: { name: 'Plane', description: '', category: '', environment: 'Production', expectedUsers: '', preferredDomain: 'plane.example.com', externalDependencies: '' },
        helm: { sourceType: 'https', repositoryUrl: 'https://helm.plane.so/', ociReference: '', chartName: 'plane-ce', chartVersion: '1.2.3', applicationVersion: '', documentationUrl: '', valuesFileReferenceUrl: '', configurationNotes: '', secretReferences: [], persistentStorage: '50 GiB', ingressTlsExpectations: 'TLS', externalDataDependencies: 'PostgreSQL' },
        components: [], dependencies: [], operationalRequirements: { backupRequirement: 'Required', additionalRequirements: '' }
      }
    };
    mockedRequest.mockImplementation(async (endpoint: string, options?: { method?: string }) => {
      if (endpoint.startsWith('projects?')) return [];
      if (endpoint.startsWith('thirdparties/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'thirdparties' && options?.method === 'POST') return 10;
      if (endpoint.startsWith('contacts/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'contacts' && options?.method === 'POST') return 20;
      if (endpoint === 'projects' && options?.method === 'POST') return 30;
      if (endpoint === 'projects/30/validate') return null;
      if (endpoint === 'projects/30') return { id: 30, ref: 'PROJ2610-0030' };
      if (endpoint.startsWith('tasks?')) return [];
      throw new Error(`Unexpected Dolibarr call: ${options?.method ?? 'GET'} ${endpoint}`);
    });

    await createDolibarrEnquiry(helmEnquiry);
    const projectBody = mockedRequest.mock.calls.find(([endpoint, options]) => endpoint === 'projects' && options?.method === 'POST')?.[1]?.body as Record<string, any>;
    expect(JSON.parse(projectBody.array_options.options_workload_definition_json)).toMatchObject({ deploymentMethod: 'helm', helm: { chartVersion: '1.2.3' } });
    expect(mockedRequest.mock.calls.filter(([endpoint]) => endpoint === 'tasks')).toHaveLength(0);
  });

  it('creates exactly one task per component with the supported Tasks API', async () => {
    let nextTaskId = 40;
    mockedRequest.mockImplementation(async (endpoint: string, options?: { method?: string }) => {
      if (endpoint.startsWith('projects?')) return [];
      if (endpoint.startsWith('thirdparties/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'thirdparties' && options?.method === 'POST') return 10;
      if (endpoint.startsWith('contacts/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'contacts' && options?.method === 'POST') return 20;
      if (endpoint === 'projects' && options?.method === 'POST') return 30;
      if (endpoint === 'projects/30/validate') return null;
      if (endpoint === 'projects/30') return { id: 30, ref: 'PROJ2610-0030' };
      if (endpoint.startsWith('tasks?')) return [];
      if (endpoint === 'tasks' && options?.method === 'POST') return ++nextTaskId;
      throw new Error(`Unexpected Dolibarr call: ${options?.method ?? 'GET'} ${endpoint}`);
    });

    await createDolibarrEnquiry(hostingEnquiry);
    const projectBody = mockedRequest.mock.calls.find(([endpoint, options]) => endpoint === 'projects' && options?.method === 'POST')?.[1]?.body as Record<string, any>;
    expect(projectBody.array_options).toMatchObject({
      options_component_count: 2, options_total_requested_cpu: 1,
      options_total_requested_memory_gb: 4, options_total_requested_storage_gb: 15,
      options_public_component_count: 1
    });

    const taskCalls = mockedRequest.mock.calls.filter(([endpoint, options]) => endpoint === 'tasks' && options?.method === 'POST');
    expect(taskCalls).toHaveLength(2);
    expect(taskCalls[0][1]?.body).toMatchObject({
      ref: expect.stringMatching(/^WEB-30-[A-F0-9]{16}$/), label: 'API', fk_project: 30,
      array_options: {
        options_component_source_id: 'api-1', options_component_type: 'web_service',
        options_component_requested_cpu: 0.5, options_publicly_accessible: 1,
        options_component_status: 'requested'
      }
    });
    expect(taskCalls[1][1]?.body).toMatchObject({
      ref: expect.stringMatching(/^WEB-30-[A-F0-9]{16}$/), label: 'Database', fk_project: 30,
      array_options: {
        options_component_source_id: 'database-1', options_component_type: 'database',
        options_component_requested_cpu: 0.5, options_publicly_accessible: 0,
        options_component_status: 'requested'
      }
    });
  });

  it('resumes an existing project and creates only a missing component task', async () => {
    mockedRequest.mockImplementation(async (endpoint: string, options?: { method?: string }) => {
      if (endpoint.startsWith('projects?')) return [{ id: 88, ref: 'PROJ2610-0088', socid: 12 }];
      if (endpoint === 'projects/88/validate') throw new DolibarrApiError(304, null);
      if (endpoint === 'projects/88') return { id: 88, ref: 'PROJ2610-0088', socid: 12 };
      if (endpoint.startsWith('tasks?')) return [{ id: 41, array_options: { options_component_source_id: 'api-1' } }];
      if (endpoint === 'tasks' && options?.method === 'POST') return 42;
      throw new Error(`Unexpected Dolibarr call: ${options?.method ?? 'GET'} ${endpoint}`);
    });

    await createDolibarrEnquiry(hostingEnquiry);
    const taskCalls = mockedRequest.mock.calls.filter(([endpoint, options]) => endpoint === 'tasks' && options?.method === 'POST');
    expect(taskCalls).toHaveLength(1);
    expect(taskCalls[0][1]?.body).toMatchObject({ label: 'Database' });
    expect(mockedRequest).not.toHaveBeenCalledWith('thirdparties', expect.anything());
  });

  it('does not report success when a component task fails', async () => {
    let taskPosts = 0;
    mockedRequest.mockImplementation(async (endpoint: string, options?: { method?: string }) => {
      if (endpoint.startsWith('projects?')) return [];
      if (endpoint.startsWith('thirdparties/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'thirdparties' && options?.method === 'POST') return 10;
      if (endpoint.startsWith('contacts/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'contacts' && options?.method === 'POST') return 20;
      if (endpoint === 'projects' && options?.method === 'POST') return 30;
      if (endpoint === 'projects/30/validate') return null;
      if (endpoint === 'projects/30') return { id: 30, ref: 'PROJ2610-0030' };
      if (endpoint.startsWith('tasks?')) {
        return taskPosts === 0 ? [] : [{ id: 41, array_options: { options_component_source_id: 'api-1' } }];
      }
      if (endpoint === 'tasks' && options?.method === 'POST') {
        taskPosts += 1;
        if (taskPosts === 1) return 41;
        throw new DolibarrApiError(500, { error: 'task failed' });
      }
      throw new Error(`Unexpected Dolibarr call: ${options?.method ?? 'GET'} ${endpoint}`);
    });
    await expect(createDolibarrEnquiry(hostingEnquiry)).rejects.toMatchObject({ status: 500 });
  });
});
