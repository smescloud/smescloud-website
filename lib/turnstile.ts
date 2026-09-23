export type TurnstileVerification = 'success' | 'rejected' | 'unavailable';

const PRODUCTION_HOSTNAMES = new Set(['smescloud.com', 'www.smescloud.com']);
const CLOUDFLARE_TEST_SECRETS = new Set([
  '1x0000000000000000000000000000000AA',
  '2x0000000000000000000000000000000AA',
  '3x0000000000000000000000000000000AA'
]);

type SiteverifyResult = {
  success?: unknown;
  hostname?: unknown;
};

function isAcceptedHostname(hostname: unknown, secret: string): boolean {
  if (process.env.NODE_ENV !== 'production' && CLOUDFLARE_TEST_SECRETS.has(secret)) {
    return true;
  }

  return typeof hostname === 'string' && PRODUCTION_HOSTNAMES.has(hostname.toLowerCase());
}

/** Fail closed on transport, configuration, or malformed Siteverify responses. */
export async function verifyTurnstileToken(token: string): Promise<TurnstileVerification> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return 'unavailable';

  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(5000),
      cache: 'no-store'
    });
    if (!response.ok) return 'unavailable';
    const result: unknown = await response.json();
    if (!result || typeof result !== 'object' || !('success' in result)) return 'unavailable';
    const verification = result as SiteverifyResult;
    if (verification.success === true) {
      return isAcceptedHostname(verification.hostname, secret) ? 'success' : 'rejected';
    }
    if (verification.success === false) return 'rejected';
    return 'unavailable';
  } catch {
    return 'unavailable';
  }
}
