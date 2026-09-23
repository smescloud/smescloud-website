import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DolibarrApiError, dolibarrRequest } from '../lib/dolibarr/client';

beforeEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  process.env.DOLIBARR_BASE_URL = 'https://dolibarr.internal.example';
  process.env.DOLIBARR_API_KEY = 'test-api-key';
});

describe('dolibarrRequest', () => {
  it('adds a ten-second timeout signal to every request', async () => {
    const signal = new AbortController().signal;
    const timeout = vi.spyOn(AbortSignal, 'timeout').mockReturnValue(signal);
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: 10 }), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    await dolibarrRequest('thirdparties/10');

    expect(timeout).toHaveBeenCalledWith(10000);
    expect(fetchMock).toHaveBeenCalledWith(
      'https://dolibarr.internal.example/api/index.php/thirdparties/10',
      expect.objectContaining({ signal })
    );
  });

  it('routes a timeout through the safe Dolibarr network error path', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new DOMException('Timed out', 'TimeoutError')));

    const request = dolibarrRequest('thirdparties/10');

    await expect(request).rejects.toMatchObject({
      name: 'DolibarrApiError',
      status: 0,
      data: null
    } satisfies Partial<DolibarrApiError>);
  });
});
