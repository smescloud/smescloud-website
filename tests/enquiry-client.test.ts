import { afterEach, describe, expect, it, vi } from 'vitest';
import { getEnquiryMetadata, submitWebsiteEnquiry } from '../lib/enquiry-client';

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('submitWebsiteEnquiry', () => {
  it('posts JSON to /api/enquiries and returns the reference on success', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      jsonResponse(200, { ok: true, message: 'Your request has been received.', reference: 'PROJ2609-0001' })
    );
    vi.stubGlobal('fetch', fetchMock);

    const payload = { formType: 'managed-kubernetes-namespace', fullName: 'Jane Doe' };
    const result = await submitWebsiteEnquiry(payload);

    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('/api/enquiries');
    expect(init.method).toBe('POST');
    expect(JSON.parse(String(init.body))).toEqual(payload);

    expect(result.ok).toBe(true);
    expect(result.reference).toBe('PROJ2609-0001');
    expect(result.errors).toBeUndefined();
  });

  it('returns API validation errors without throwing', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        jsonResponse(400, { ok: false, message: 'Validation failed.', errors: { email: 'Please enter a valid email address.' } })
      )
    );

    const result = await submitWebsiteEnquiry({ formType: 'managed-application-hosting' });

    expect(result.ok).toBe(false);
    expect(result.message).toBe('Validation failed.');
    expect(result.errors?.email).toBeTruthy();
  });

  it('returns a sanitized failure for server errors without exposing internals', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        jsonResponse(502, { ok: false, message: 'We could not submit your request. Please try again.' })
      )
    );

    const result = await submitWebsiteEnquiry({ formType: 'contact' });

    expect(result.ok).toBe(false);
    expect(result.message).toBe('We could not submit your request. Please try again.');
  });

  it('throws on network failure so callers can show a generic message', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('connection refused')));

    await expect(submitWebsiteEnquiry({ formType: 'contact' })).rejects.toThrow('connection refused');
  });
});

describe('getEnquiryMetadata', () => {
  it('returns an empty object when not running in a browser', () => {
    expect(getEnquiryMetadata()).toEqual({});
  });
});
