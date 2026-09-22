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

    expect(result).toEqual({ thirdPartyId: 10, contactId: 20, projectId: 30, projectRef: 'PROJ2609-0007' });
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

    await expect(createDolibarrEnquiry(enquiry)).rejects.toMatchObject({ status: 500 });

    // The project must NOT be read back after a failed validation.
    expect(mockedRequest).not.toHaveBeenCalledWith('projects/30');
  });
});
