import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createDolibarrEnquiry, type WebsiteEnquiry } from '../lib/dolibarr/enquiries';
import { DolibarrApiError, dolibarrRequest } from '../lib/dolibarr/client';

vi.mock('../lib/dolibarr/client', async () => {
  const actual = await vi.importActual<typeof import('../lib/dolibarr/client')>('../lib/dolibarr/client');
  return { ...actual, dolibarrRequest: vi.fn() };
});

const mockedRequest = vi.mocked(dolibarrRequest);

const enquiry: WebsiteEnquiry = {
  formType: 'managed-kubernetes-namespace',
  fullName: 'Jane Doe',
  businessName: 'Acme Ltd',
  email: 'jane@acme.example',
  country: 'United Kingdom',
  solution: 'Managed Kubernetes Namespace',
  requirements: { cpu: '2 vCPU', memory: '4 GB' },
  submissionId: 'test-submission-1'
};

/**
 * Wires the Dolibarr mock for the happy path:
 * prospect 404 -> create 10, contact 404 -> create 20, project -> create 30.
 */
function mockProspectContactAndProject() {
  mockedRequest.mockImplementation(async (endpoint: string, options?: { method?: string }) => {
    if (endpoint.startsWith('thirdparties/email/')) throw new DolibarrApiError(404, null);
    if (endpoint === 'thirdparties' && options?.method === 'POST') return 10;
    if (endpoint.startsWith('contacts/email/')) throw new DolibarrApiError(404, null);
    if (endpoint === 'contacts' && options?.method === 'POST') return 20;
    if (endpoint === 'projects' && options?.method === 'POST') return 30;
    throw new Error(`Unexpected Dolibarr call: ${options?.method ?? 'GET'} ${endpoint}`);
  });
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe('createDolibarrEnquiry project validation', () => {
  it('treats HTTP 304 from project validation as idempotent success and still returns the project ref', async () => {
    mockProspectContactAndProject();
    mockedRequest.mockImplementation(async (endpoint: string, options?: { method?: string }) => {
      if (endpoint === 'projects/30/validate') throw new DolibarrApiError(304, null);
      if (endpoint === 'projects/30') return { ref: 'PROJ2609-0007' };
      if (endpoint.startsWith('thirdparties/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'thirdparties' && options?.method === 'POST') return 10;
      if (endpoint.startsWith('contacts/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'contacts' && options?.method === 'POST') return 20;
      if (endpoint === 'projects' && options?.method === 'POST') return 30;
      throw new Error(`Unexpected Dolibarr call: ${options?.method ?? 'GET'} ${endpoint}`);
    });

    const result = await createDolibarrEnquiry(enquiry);

    expect(result).toEqual({
      thirdPartyId: 10,
      contactId: 20,
      projectId: 30,
      projectRef: 'PROJ2609-0007'
    });
    expect(mockedRequest).toHaveBeenCalledWith('projects/30');
  });

  it('still fails the enquiry when project validation returns any other error', async () => {
    mockProspectContactAndProject();
    mockedRequest.mockImplementation(async (endpoint: string, options?: { method?: string }) => {
      if (endpoint === 'projects/30/validate') throw new DolibarrApiError(500, { error: 'boom' });
      if (endpoint.startsWith('thirdparties/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'thirdparties' && options?.method === 'POST') return 10;
      if (endpoint.startsWith('contacts/email/')) throw new DolibarrApiError(404, null);
      if (endpoint === 'contacts' && options?.method === 'POST') return 20;
      if (endpoint === 'projects' && options?.method === 'POST') return 30;
      throw new Error(`Unexpected Dolibarr call: ${options?.method ?? 'GET'} ${endpoint}`);
    });

    await expect(createDolibarrEnquiry(enquiry)).rejects.toMatchObject({
      status: 500
    });

    // The project must NOT be read back after a failed validation.
    expect(mockedRequest).not.toHaveBeenCalledWith('projects/30');
  });

  it('creates a Managed Business Applications project with array_options and a concise note', async () => {
    const managedEnquiry: WebsiteEnquiry = {
      ...enquiry,
      formType: 'managed-business-applications',
      solution: 'Managed Business Applications',
      submissionId: '550e8400-e29b-41d4-a716-446655440000',
      requirements: {
        businessType: 'Small business',
        intendedApplication: 'EspoCRM',
        existingApplication: 'No, starting fresh',
        requiredFeatures: ['Sales pipeline'],
        administrators: '1'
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

    await createDolibarrEnquiry(managedEnquiry);

    const projectCall = mockedRequest.mock.calls.find(
      ([endpoint, options]) => endpoint === 'projects' && options?.method === 'POST'
    );
    expect(projectCall).toBeDefined();
    const body = projectCall?.[1]?.body as Record<string, unknown>;
    expect(body.array_options).toMatchObject({
      options_service_type: 'managed_business_applications',
      options_application: 'espocrm',
      options_business_type: 'small',
      options_deployment_type: 'new',
      options_required_features: 'sales_pipeline',
      options_submission_id: managedEnquiry.submissionId,
      options_lead_source: 'website',
      options_provisioning_status: 'requirements_review'
    });
    expect(body.note_private).toContain('Administrators: 1');
    expect(body.note_private).toContain('Structured onboarding requirements are stored in Project Extra Fields.');
    expect(body.note_private).not.toContain('\nREQUIREMENTS\n');
  });

  it('reuses an existing project for the same Managed Business Applications submission UUID', async () => {
    const managedEnquiry: WebsiteEnquiry = {
      ...enquiry,
      formType: 'managed-business-applications',
      submissionId: '550e8400-e29b-41d4-a716-446655440000',
      requirements: {}
    };

    mockedRequest.mockImplementation(async (endpoint: string) => {
      if (endpoint.startsWith('projects?')) return [{ id: 88, ref: 'PROJ2610-0088', socid: 12 }];
      if (endpoint === 'projects/88/validate') throw new DolibarrApiError(304, null);
      if (endpoint === 'projects/88') return { id: 88, ref: 'PROJ2610-0088', socid: 12 };
      throw new Error(`Unexpected Dolibarr call: GET ${endpoint}`);
    });

    const result = await createDolibarrEnquiry(managedEnquiry);

    expect(result).toEqual({
      thirdPartyId: 12,
      contactId: 0,
      projectId: 88,
      projectRef: 'PROJ2610-0088'
    });
    expect(mockedRequest).not.toHaveBeenCalledWith('thirdparties', expect.anything());
    expect(mockedRequest).not.toHaveBeenCalledWith('projects', expect.objectContaining({ method: 'POST' }));
  });
});
