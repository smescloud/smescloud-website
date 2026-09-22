import { beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '../app/api/enquiries/route';
import { createDolibarrEnquiry } from '../lib/dolibarr/enquiries';
import { sendContactEmail } from '../lib/email';

vi.mock('../lib/dolibarr/enquiries', () => ({
  createDolibarrEnquiry: vi.fn()
}));

vi.mock('../lib/email', () => ({
  sendContactEmail: vi.fn()
}));

const mockedCreate = vi.mocked(createDolibarrEnquiry);
const mockedEmail = vi.mocked(sendContactEmail);

const validPayload = {
  formType: 'contact',
  fullName: 'Jane Doe',
  businessName: 'Acme Ltd',
  email: 'jane@acme.example',
  country: 'United Kingdom',
  phone: '+44 20 1234 5678',
  solution: 'Managed Business Applications',
  message: 'We need help hosting our application.',
  preferredContactMethod: 'Email',
  privacyConsent: true,
  honeypot: '',
  sourcePage: '/contact',
  referrer: 'https://www.google.com/',
  utmSource: 'google',
  utmMedium: 'cpc',
  utmCampaign: 'launch',
  utmContent: 'ad-a'
};

function makeRequest(body: unknown): Request {
  return new Request('http://localhost/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, 'error').mockImplementation(() => {});
  mockedCreate.mockResolvedValue({ thirdPartyId: 10, contactId: 20, projectId: 30, projectRef: 'PROJ2609-0001' });
  mockedEmail.mockResolvedValue(undefined as never);
});

describe('POST /api/enquiries', () => {
  it.each([
    'contact',
    'managed-business-applications',
    'managed-application-hosting',
    'managed-kubernetes-namespace'
  ])('accepts a normal %s submission', async (formType) => {
    const response = await POST(makeRequest({ ...validPayload, formType }));
    expect(response.status).toBe(200);
    expect(mockedCreate).toHaveBeenCalledOnce();
  });

  it('rejects malformed JSON with HTTP 400', async () => {
    const response = await POST(new Request('http://localhost/api/enquiries', { method: 'POST', body: '{broken' }));
    expect(response.status).toBe(400);
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it('rejects a declared oversized request without reading its body', async () => {
    const request = new Request('http://localhost/api/enquiries', {
      method: 'POST', headers: { 'Content-Length': String(64 * 1024 + 1) }, body: '{}'
    });
    const response = await POST(request);
    expect(response.status).toBe(413);
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it('rejects an oversized request even without Content-Length', async () => {
    const response = await POST(makeRequest({ ...validPayload, padding: 'x'.repeat(64 * 1024) }));
    expect(response.status).toBe(413);
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it('rejects oversized serialized requirements with HTTP 413', async () => {
    const response = await POST(makeRequest({ ...validPayload, requirements: { notes: 'x'.repeat(48 * 1024) } }));
    expect(response.status).toBe(413);
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it('rejects more than 30 managed hosting components with HTTP 400', async () => {
    const response = await POST(makeRequest({
      ...validPayload,
      formType: 'managed-application-hosting',
      requirements: { components: Array.from({ length: 31 }, (_, index) => ({ name: `Component ${index}` })) }
    }));
    expect(response.status).toBe(400);
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it('rejects an invalid email address with HTTP 400', async () => {
    const response = await POST(makeRequest({ ...validPayload, email: 'not-an-email' }));
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.ok).toBe(false);
    expect(body.errors.email).toBeTruthy();
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it('rejects missing required fields with HTTP 400', async () => {
    const { fullName: _fullName, message: _message, ...rest } = validPayload;
    const response = await POST(makeRequest(rest));
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.ok).toBe(false);
    expect(body.errors.fullName).toBeTruthy();
    expect(body.errors.message).toBeTruthy();
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it('rejects submissions with a filled honeypot as spam', async () => {
    const response = await POST(makeRequest({ ...validPayload, honeypot: 'spammy' }));
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.ok).toBe(false);
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it('returns HTTP 502 with a sanitized message when Dolibarr fails', async () => {
    mockedCreate.mockRejectedValue(new Error('Dolibarr connection refused'));

    const response = await POST(makeRequest(validPayload));
    const body = await response.json();

    expect(response.status).toBe(502);
    expect(body).toEqual({ ok: false, message: 'We could not submit your request. Please try again.' });
    expect(mockedEmail).not.toHaveBeenCalled();
  });

  it('returns the Dolibarr reference on success', async () => {
    const response = await POST(makeRequest(validPayload));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.reference).toBe('PROJ2609-0001');
    expect(mockedCreate).toHaveBeenCalledOnce();
    expect(mockedEmail).toHaveBeenCalledOnce();
  });

  it('still succeeds when the notification email fails after Dolibarr succeeded', async () => {
    mockedEmail.mockRejectedValue(new Error('SMTP down'));

    const response = await POST(makeRequest(validPayload));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.reference).toBe('PROJ2609-0001');
  });
});
