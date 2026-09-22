import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

/**
 * Kubernetes readiness/liveness probe.
 * Intentionally has no dependencies: no Dolibarr, no SMTP, no external
 * calls, and it exposes no environment or infrastructure details.
 */
export async function GET() {
  return NextResponse.json({ status: 'ok' }, { status: 200 });
}
