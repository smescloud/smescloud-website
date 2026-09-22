export type TurnstileVerification = 'success' | 'rejected' | 'unavailable';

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
    if (result.success === true) return 'success';
    if (result.success === false) return 'rejected';
    return 'unavailable';
  } catch {
    return 'unavailable';
  }
}
