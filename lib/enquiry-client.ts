/**
 * Client-safe helper for submitting website enquiry forms.
 *
 * Every website form (contact + solution-specific) posts to the single
 * /api/enquiries endpoint. This module runs in the browser and must never
 * contain Dolibarr credentials, server environment variables, or
 * application-specific business logic.
 */

export type EnquirySubmissionPayload = Record<string, unknown>;

export type EnquirySubmissionResult = {
  ok: boolean;
  message: string;
  reference?: string;
  errors?: Record<string, string>;
};

/** Shared email format check mirroring the server-side validation. */
export const ENQUIRY_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Generate a browser-side id once and reuse it for retries of one submission. */
export function createEnquirySubmissionId(): string {
  if (typeof globalThis.crypto?.randomUUID !== 'function') {
    throw new Error('Secure UUID generation is unavailable in this browser.');
  }
  return globalThis.crypto.randomUUID();
}

/**
 * POST JSON to /api/enquiries and normalize the response.
 *
 * Throws only for network failures or unparseable responses — callers should
 * wrap this in try/catch and show a generic failure message. API-level
 * validation problems are returned via `errors` with `ok: false`.
 */
export async function submitWebsiteEnquiry(payload: EnquirySubmissionPayload): Promise<EnquirySubmissionResult> {
  const response = await fetch('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const body = (await response.json()) as {
    ok?: unknown;
    message?: unknown;
    reference?: unknown;
    errors?: unknown;
  };

  return {
    ok: response.ok && body?.ok === true,
    message: typeof body?.message === 'string' ? body.message : '',
    reference: typeof body?.reference === 'string' ? body.reference : undefined,
    errors:
      body?.errors && typeof body.errors === 'object' && !Array.isArray(body.errors)
        ? (body.errors as Record<string, string>)
        : undefined
  };
}

export type EnquiryMetadata = {
  sourcePage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
};

/**
 * Browser metadata for attribution. Returns an empty object when not running
 * client-side (e.g. during SSR or tests).
 */
export function getEnquiryMetadata(): EnquiryMetadata {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return {};
  }

  const utmParams = new URLSearchParams(window.location.search);

  return {
    sourcePage: window.location.pathname,
    referrer: document.referrer || undefined,
    utmSource: utmParams.get('utm_source') || undefined,
    utmMedium: utmParams.get('utm_medium') || undefined,
    utmCampaign: utmParams.get('utm_campaign') || undefined,
    utmContent: utmParams.get('utm_content') || undefined
  };
}
