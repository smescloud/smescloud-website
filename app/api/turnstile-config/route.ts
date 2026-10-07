import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export function GET() {
  return NextResponse.json(
    { siteKey: process.env.TURNSTILE_SITE_KEY ?? '' },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
