import { randomUUID } from 'crypto';
import { NextResponse } from 'next/server';
import { createDolibarrEnquiry, type EnquiryFormType, type WebsiteEnquiry } from '../../../lib/dolibarr/enquiries';
import { DolibarrApiError } from '../../../lib/dolibarr/client';
import { isValidSubmissionId } from '../../../lib/dolibarr/project-extra-fields';
import { sendContactEmail } from '../../../lib/email';
import { verifyTurnstileToken } from '../../../lib/turnstile';

export const runtime = 'nodejs';

const FORM_TYPES: EnquiryFormType[] = [
  'contact',
  'managed-business-applications',
  'managed-application-hosting',
  'managed-kubernetes-namespace'
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_REQUEST_BYTES = 64 * 1024;
const MAX_REQUIREMENTS_BYTES = 48 * 1024;
const MAX_HOSTING_COMPONENTS = 30;

const MAX_LENGTHS = {
  fullName: 120,
  businessName: 180,
  email: 254,
  country: 100,
  phone: 50,
  solution: 120,
  preferredContactMethod: 50,
  message: 5000,
  sourcePage: 500,
  referrer: 1000,
  utm: 200,
  submissionId: 100
} as const;

type RawPayload = Record<string, unknown>;

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function asOptionalString(value: unknown, maxLength: number): string | undefined {
  const text = asString(value);
  return text ? text.slice(0, maxLength) : undefined;
}

function asRequirements(value: unknown): Record<string, unknown> | undefined {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return undefined;
}

function safeDolibarrLogDetails(value: unknown, depth = 0): unknown {
  if (depth > 4) return '[truncated]';
  const apiKey = process.env.DOLIBARR_API_KEY;
  if (typeof value === 'string') {
    const sanitized = apiKey ? value.split(apiKey).join('[redacted]') : value;
    return sanitized.slice(0, 2000);
  }
  if (typeof value === 'number' || typeof value === 'boolean' || value === null) return value;
  if (Array.isArray(value)) return value.slice(0, 20).map((item) => safeDolibarrLogDetails(item, depth + 1));
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .slice(0, 30)
        .map(([key, item]) => [
          key,
          /key|secret|password|token/i.test(key) ? '[redacted]' : safeDolibarrLogDetails(item, depth + 1)
        ])
    );
  }
  return String(value).slice(0, 2000);
}

function validate(data: RawPayload): {
  enquiry?: WebsiteEnquiry;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  // Honeypot: a filled hidden field means spam.
  if (asString(data.honeypot)) {
    return { errors: { honeypot: 'Spam detected.' } };
  }

  let formType: EnquiryFormType = 'contact';
  if (data.formType !== undefined && data.formType !== null && asString(data.formType)) {
    const candidate = asString(data.formType);
    if ((FORM_TYPES as string[]).includes(candidate)) {
      formType = candidate as EnquiryFormType;
    } else {
      errors.formType = 'Invalid form type.';
    }
  }

  const fullName = asString(data.fullName).slice(0, MAX_LENGTHS.fullName);
  const businessName = asString(data.businessName).slice(0, MAX_LENGTHS.businessName);
  const email = asString(data.email).slice(0, MAX_LENGTHS.email);
  const country = asString(data.country).slice(0, MAX_LENGTHS.country);
  const solution = asString(data.solution).slice(0, MAX_LENGTHS.solution);
  const phone = asOptionalString(data.phone, MAX_LENGTHS.phone);
  const preferredContactMethod = asOptionalString(data.preferredContactMethod, MAX_LENGTHS.preferredContactMethod);
  const message = asOptionalString(data.message, MAX_LENGTHS.message);

  if (!fullName) errors.fullName = 'Please enter your full name.';
  if (!businessName) errors.businessName = 'Please enter your business name.';
  if (!email) {
    errors.email = 'Please enter your work email.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!country) errors.country = 'Please select your country.';
  if (!solution) errors.solution = 'Please select the solution you are interested in.';
  if (formType === 'contact') {
    if (!message) errors.message = 'Please tell us how we can help.';
    if (!preferredContactMethod) errors.preferredContactMethod = 'Please select your preferred contact method.';
  }
  if (data.privacyConsent !== true) errors.privacyConsent = 'You must agree to the privacy policy.';

  const suppliedSubmissionId = asOptionalString(data.submissionId, MAX_LENGTHS.submissionId);
  if (formType === 'managed-business-applications') {
    if (!suppliedSubmissionId) {
      errors.submissionId = 'A submission ID is required.';
    } else if (!isValidSubmissionId(suppliedSubmissionId)) {
      errors.submissionId = 'The submission ID is invalid.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  const submissionId = suppliedSubmissionId ?? randomUUID();

  return {
    errors,
    enquiry: {
      formType,
      fullName,
      businessName,
      email,
      country,
      solution,
      phone,
      preferredContactMethod,
      message,
      requirements: asRequirements(data.requirements),
      sourcePage: asOptionalString(data.sourcePage, MAX_LENGTHS.sourcePage),
      referrer: asOptionalString(data.referrer, MAX_LENGTHS.referrer),
      utmSource: asOptionalString(data.utmSource, MAX_LENGTHS.utm),
      utmMedium: asOptionalString(data.utmMedium, MAX_LENGTHS.utm),
      utmCampaign: asOptionalString(data.utmCampaign, MAX_LENGTHS.utm),
      utmContent: asOptionalString(data.utmContent, MAX_LENGTHS.utm),
      submissionId
    }
  };
}

export async function POST(request: Request) {
  let data: RawPayload;
  const contentLength = request.headers.get('content-length');
  if (contentLength !== null && Number(contentLength) > MAX_REQUEST_BYTES) {
    return NextResponse.json({ ok: false, message: 'The request is too large.' }, { status: 413 });
  }

  try {
    const reader = request.body?.getReader();
    if (!reader) {
      return NextResponse.json({ ok: false, message: 'Invalid request body.' }, { status: 400 });
    }
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;
    let chunk = await reader.read();
    while (!chunk.done) {
      const { value } = chunk;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_REQUEST_BYTES) {
        await reader.cancel();
        return NextResponse.json({ ok: false, message: 'The request is too large.' }, { status: 413 });
      }
      chunks.push(value);
      chunk = await reader.read();
    }
    data = JSON.parse(Buffer.concat(chunks).toString('utf8')) as RawPayload;
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid request body.' }, { status: 400 });
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return NextResponse.json({ ok: false, message: 'Invalid request body.' }, { status: 400 });
  }

  const { enquiry, errors } = validate(data);

  if (!enquiry) {
    return NextResponse.json(
      {
        ok: false,
        message: errors.honeypot ? 'Spam detected.' : 'Validation failed.',
        errors
      },
      { status: 400 }
    );
  }

  if (enquiry.requirements) {
    if (Buffer.byteLength(JSON.stringify(enquiry.requirements), 'utf8') > MAX_REQUIREMENTS_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          message: 'The submitted requirements are too large. Please reduce the request or contact SMEsCloud support.'
        },
        { status: 413 }
      );
    }
    if (
      enquiry.formType === 'managed-application-hosting' &&
      Array.isArray(enquiry.requirements.components) &&
      enquiry.requirements.components.length > MAX_HOSTING_COMPONENTS
    ) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Please submit no more than 30 workload components.'
        },
        { status: 400 }
      );
    }
  }

  const turnstileToken = asString(data.turnstileToken);
  if (!turnstileToken) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Please complete the security verification and try again.'
      },
      { status: 400 }
    );
  }
  const verification = await verifyTurnstileToken(turnstileToken);
  if (verification === 'rejected') {
    return NextResponse.json(
      { ok: false, message: 'Security verification failed. Please try again.' },
      { status: 403 }
    );
  }
  if (verification !== 'success') {
    return NextResponse.json(
      {
        ok: false,
        message: 'Security verification is temporarily unavailable. Please try again.'
      },
      { status: 503 }
    );
  }

  let result;
  try {
    result = await createDolibarrEnquiry(enquiry);
  } catch (error) {
    // Sanitized: never leak Dolibarr internals (or the API key) to the client.
    console.error('Dolibarr enquiry failed.', {
      submissionId: enquiry.submissionId,
      status: error instanceof DolibarrApiError ? error.status : 0,
      details:
        error instanceof DolibarrApiError
          ? safeDolibarrLogDetails(error.data)
          : safeDolibarrLogDetails(error instanceof Error ? error.message : error)
    });
    return NextResponse.json(
      {
        ok: false,
        message: 'We could not submit your request. Please try again.'
      },
      { status: 502 }
    );
  }

  // Email is a secondary notification only — the enquiry is safely stored in
  // Dolibarr, so an SMTP failure must not fail the customer submission.
  try {
    await sendContactEmail(enquiry, result.projectRef);
  } catch (error) {
    console.error('Enquiry notification email failed:', error instanceof Error ? error.message : 'Unknown error');
  }

  return NextResponse.json({
    ok: true,
    message: 'Your request has been received.',
    reference: result.projectRef
  });
}
