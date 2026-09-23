/**
 * Server-side only Dolibarr REST API client.
 *
 * Reads configuration from:
 * - DOLIBARR_BASE_URL (e.g. https://erp-dolibarr-eu001.smescloud.com)
 * - DOLIBARR_API_KEY
 *
 * The API key is only ever sent as the DOLAPIKEY header and is never
 * logged, returned, or exposed to the browser.
 */

export class DolibarrApiError extends Error {
  readonly status: number;
  readonly data: unknown;

  constructor(status: number, data: unknown, message?: string) {
    super(message ?? `Dolibarr API request failed (HTTP ${status}).`);
    this.name = 'DolibarrApiError';
    this.status = status;
    this.data = data;
  }
}

type DolibarrRequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
};

function getDolibarrConfig() {
  // The configured base URL may have a trailing slash — normalize it.
  const baseUrl = (process.env.DOLIBARR_BASE_URL ?? '').replace(/\/+$/, '');
  const apiKey = process.env.DOLIBARR_API_KEY ?? '';

  if (!baseUrl || !apiKey) {
    throw new Error('Dolibarr is not configured. Set DOLIBARR_BASE_URL and DOLIBARR_API_KEY.');
  }

  return { baseUrl, apiKey };
}

function parseResponseBody(text: string): unknown {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    // Dolibarr sometimes answers with plain text — keep it as raw data.
    return text;
  }
}

export async function dolibarrRequest<T = unknown>(endpoint: string, options: DolibarrRequestOptions = {}): Promise<T> {
  if (typeof window !== 'undefined') {
    throw new Error('The Dolibarr client must only be used server-side.');
  }

  const { baseUrl, apiKey } = getDolibarrConfig();
  const path = endpoint.replace(/^\/+/, '');
  const url = `${baseUrl}/api/index.php/${path}`;
  const method = options.method ?? 'GET';

  let response: Response;
  try {
    response = await fetch(url, {
      method,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        DOLAPIKEY: apiKey
      },
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: AbortSignal.timeout(10000),
      cache: 'no-store'
    });
  } catch (cause) {
    // Network-level failure (DNS, TLS, connection refused, ...).
    throw new DolibarrApiError(0, null, `Dolibarr request failed: ${(cause as Error).message}`);
  }

  const data = parseResponseBody(await response.text());

  if (!response.ok) {
    throw new DolibarrApiError(response.status, data);
  }

  return data as T;
}
