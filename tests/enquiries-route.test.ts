import { beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '../app/api/enquiries/route';
import { createDolibarrEnquiry } from '../lib/dolibarr/enquiries';
import { DolibarrApiError } from '../lib/dolibarr/client';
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
  turnstileToken: 'XXXX.DUMMY.TOKEN.XXXX',
  sourcePage: '/contact',
  referrer: 'https://www.google.com/',
  utmSource: 'google',
  utmMedium: 'cpc',
  utmCampaign: 'launch',
  utmContent: 'ad-a',
  submissionId: '550e8400-e29b-41d4-a716-446655440000'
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
  vi.unstubAllEnvs();
  vi.stubEnv('NODE_ENV', 'test');
  process.env.TURNSTILE_SECRET_KEY = '1x0000000000000000000000000000000AA';
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: true }), { status: 200 })));
  vi.spyOn(console, 'info').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  vi.spyOn(console, 'error').mockImplementation(() => {});
  mockedCreate.mockResolvedValue({
    thirdPartyId: 10,
    contactId: 20,
    projectId: 30,
    projectRef: 'PROJ2609-0001'
  });
  mockedEmail.mockResolvedValue(undefined as never);
});

describe('POST /api/enquiries', () => {
  it.each(['contact', 'managed-business-applications', 'managed-application-hosting', 'managed-kubernetes-namespace'])(
    'accepts a normal %s submission',
    async (formType) => {
      const requirements = formType === 'managed-kubernetes-namespace'
        ? { cpu: '2 vCPU', memory: '2 GB', persistentStorage: '20 GB', accessMode: 'Managed GitOps', backup: false, https: true, highAvailability: false }
        : formType === 'managed-application-hosting'
          ? { components: [{ id: 'api-1', name: 'API', componentType: 'Web Service', customComponentType: null, containerImage: 'ghcr.io/api', port: 8080, replicas: 1, cpu: 0.5, memory: 2, storage: { value: 5, unit: 'GB' }, publiclyAccessible: true }] }
          : formType === 'managed-business-applications' ? {
            hostingPlanId: 'app-essential', hostingPlanName: 'App Essential',
            advertisedMonthlyPriceCents: 630, currency: 'EUR', billingPeriod: 'monthly', vatExclusive: true,
            customerType: 'direct', agencyEndCustomerReference: '', administratorName: 'Jane Doe',
            administratorEmail: 'jane@acme.example', intendedApplication: 'EspoCRM'
          } : undefined;
      const response = await POST(makeRequest({ ...validPayload, formType, requirements }));
      expect(response.status).toBe(200);
      expect(mockedCreate).toHaveBeenCalledOnce();
      expect(mockedCreate.mock.calls[0][0]).not.toHaveProperty('turnstileToken');
    }
  );

  it('rejects a missing token before Siteverify or Dolibarr', async () => {
    const response = await POST(makeRequest({ ...validPayload, turnstileToken: '' }));
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      ok: false,
      message: 'Please complete the security verification and try again.'
    });
    expect(fetch).not.toHaveBeenCalled();
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it.each([
    ['invalid', '2x0000000000000000000000000000000AA', ['invalid-input-response']],
    ['expired or duplicate', '3x0000000000000000000000000000000AA', ['timeout-or-duplicate']]
  ])('rejects an %s token', async (_label, secret, codes) => {
    process.env.TURNSTILE_SECRET_KEY = secret;
    vi.mocked(fetch).mockResolvedValueOnce(
      new Response(JSON.stringify({ success: false, 'error-codes': codes }), {
        status: 200
      })
    );
    const response = await POST(makeRequest(validPayload));
    expect(response.status).toBe(403);
    expect(await response.json()).toEqual({
      ok: false,
      message: 'Security verification failed. Please try again.'
    });
    expect(String(vi.mocked(fetch).mock.calls[0][1]?.body)).toContain(`secret=${secret}`);
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it.each([
    ['timeout', new DOMException('Timed out', 'TimeoutError')],
    ['network failure', new TypeError('Network unavailable')]
  ])('fails closed on Siteverify %s', async (_label, error) => {
    vi.mocked(fetch).mockRejectedValueOnce(error);
    const response = await POST(makeRequest(validPayload));
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({
      ok: false,
      message: 'Security verification is temporarily unavailable. Please try again.'
    });
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it('rejects a successful Siteverify response for an unapproved production hostname', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.mocked(fetch).mockResolvedValueOnce(
      new Response(JSON.stringify({ success: true, hostname: 'attacker.example' }), { status: 200 })
    );

    const response = await POST(makeRequest(validPayload));

    expect(response.status).toBe(403);
    expect(await response.json()).toEqual({
      ok: false,
      message: 'Security verification failed. Please try again.'
    });
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it.each(['smescloud.com', 'www.smescloud.com'])('accepts the production hostname %s', async (hostname) => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.mocked(fetch).mockResolvedValueOnce(
      new Response(JSON.stringify({ success: true, hostname }), {
        status: 200
      })
    );

    const response = await POST(makeRequest(validPayload));

    expect(response.status).toBe(200);
    expect(mockedCreate).toHaveBeenCalledOnce();
  });

  it('sends only the secret and token to Siteverify', async () => {
    await POST(makeRequest(validPayload));
    expect(fetch).toHaveBeenCalledWith(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      expect.objectContaining({
        method: 'POST',
        signal: expect.any(AbortSignal)
      })
    );
    const options = vi.mocked(fetch).mock.calls[0][1];
    expect(String(options?.body)).toContain('secret=1x0000000000000000000000000000000AA');
    expect(String(options?.body)).toContain('response=XXXX.DUMMY.TOKEN.XXXX');
    expect(String(options?.body)).not.toContain('remoteip');
  });

  it('rejects malformed JSON with HTTP 400', async () => {
    const response = await POST(
      new Request('http://localhost/api/enquiries', {
        method: 'POST',
        body: '{broken'
      })
    );
    expect(response.status).toBe(400);
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it('rejects a declared oversized request without reading its body', async () => {
    const request = new Request('http://localhost/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Length': String(64 * 1024 + 1) },
      body: '{}'
    });
    const response = await POST(request);
    expect(response.status).toBe(413);
    expect(fetch).not.toHaveBeenCalled();
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it('rejects an oversized request even without Content-Length', async () => {
    const response = await POST(makeRequest({ ...validPayload, padding: 'x'.repeat(64 * 1024) }));
    expect(response.status).toBe(413);
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it('rejects oversized serialized requirements with HTTP 413', async () => {
    const response = await POST(
      makeRequest({
        ...validPayload,
        requirements: { notes: 'x'.repeat(48 * 1024) }
      })
    );
    expect(response.status).toBe(413);
    expect(fetch).not.toHaveBeenCalled();
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it('rejects more than 30 managed hosting components with HTTP 400', async () => {
    const response = await POST(
      makeRequest({
        ...validPayload,
        formType: 'managed-application-hosting',
        requirements: {
          components: Array.from({ length: 31 }, (_, index) => ({
            name: `Component ${index}`
          }))
        }
      })
    );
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

  it.each(['managed-business-applications', 'managed-application-hosting', 'managed-kubernetes-namespace'])(
    'requires a valid website-generated UUID for %s', async (formType) => {
    const response = await POST(
      makeRequest({
        ...validPayload,
        formType,
        submissionId: 'retry-1'
      })
    );
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.errors.submissionId).toBeTruthy();
    expect(fetch).not.toHaveBeenCalled();
    expect(mockedCreate).not.toHaveBeenCalled();
    }
  );

  it('rejects string booleans in namespace requirements', async () => {
    const response = await POST(makeRequest({
      ...validPayload,
      formType: 'managed-kubernetes-namespace',
      requirements: {
        cpu: '2 vCPU', memory: '2 GB', persistentStorage: '20 GB', accessMode: 'Managed GitOps',
        backup: 'false', https: false, highAvailability: false
      }
    }));
    const body = await response.json();
    expect(response.status).toBe(400);
    expect(body.errors['requirements.backup']).toBeTruthy();
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it('rejects secret values in MAH contact notes before storage or notification', async () => {
    const response = await POST(makeRequest({
      ...validPayload,
      formType: 'managed-application-hosting',
      message: 'API_TOKEN=do-not-store',
      requirements: { components: [{ id: 'worker-1', name: 'Worker', componentType: 'Worker', customComponentType: null, containerImage: 'ghcr.io/acme/worker:1.0.0', port: null, replicas: 1, cpu: 0.5, memory: 1, storage: null, publiclyAccessible: false }] }
    }));
    const body = await response.json();
    expect(response.status).toBe(400);
    expect(body.errors.message).toMatch(/Do not submit/);
    expect(mockedCreate).not.toHaveBeenCalled();
    expect(mockedEmail).not.toHaveBeenCalled();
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
    expect(fetch).not.toHaveBeenCalled();
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it('returns HTTP 502 with a sanitized message when Dolibarr fails', async () => {
    process.env.DOLIBARR_API_KEY = 'super-secret-key';
    mockedCreate.mockRejectedValue(
      new DolibarrApiError(409, {
        message: 'duplicate super-secret-key',
        DOLAPIKEY: 'super-secret-key'
      })
    );

    const response = await POST(makeRequest(validPayload));
    const body = await response.json();

    expect(response.status).toBe(502);
    expect(body).toEqual({
      ok: false,
      message: 'We could not submit your request. Please try again.'
    });
    expect(mockedEmail).not.toHaveBeenCalled();
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toContain('super-secret-key');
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
