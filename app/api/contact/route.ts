/**
 * Backwards-compatible alias for POST /api/enquiries.
 * All contact submission logic lives in app/api/enquiries/route.ts —
 * this wrapper only exists so older links keep working.
 */

export const runtime = 'nodejs';

export { POST } from '../enquiries/route';
