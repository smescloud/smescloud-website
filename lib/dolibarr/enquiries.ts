/**
 * Website enquiry -> Dolibarr mapping.
 *
 * Flow: find/create Prospect (Third Party) -> find/create Contact ->
 * create Project/Opportunity -> validate (open) it -> read back its ref.
 */

import { DolibarrApiError, dolibarrRequest } from './client';

export type EnquiryFormType =
  | 'contact'
  | 'managed-business-applications'
  | 'managed-application-hosting'
  | 'managed-kubernetes-namespace';

export type WebsiteEnquiry = {
  formType: EnquiryFormType;
  fullName: string;
  businessName: string;
  email: string;
  phone?: string;
  country?: string;
  solution?: string;
  preferredContactMethod?: string;
  message?: string;
  /** Arbitrary JSON-safe structured requirements data. */
  requirements?: Record<string, unknown>;
  sourcePage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  submissionId: string;
};

export type DolibarrEnquiryResult = {
  thirdPartyId: number;
  contactId: number;
  projectId: number;
  projectRef: string;
};

const MAX_PROJECT_TITLE_LENGTH = 255;

/** Dolibarr create endpoints return either a raw id or an object containing it. */
function extractId(data: unknown, what: string): number {
  if (typeof data === 'number' && Number.isFinite(data)) return data;
  if (typeof data === 'string' && /^\d+$/.test(data)) return Number(data);
  if (data && typeof data === 'object') {
    const id = Number((data as Record<string, unknown>).id);
    if (Number.isFinite(id) && id > 0) return id;
  }
  throw new Error(`Dolibarr returned an unexpected ${what} response.`);
}

function isNotFound(error: unknown): boolean {
  return error instanceof DolibarrApiError && error.status === 404;
}

async function findOrCreateThirdParty(enquiry: WebsiteEnquiry): Promise<number> {
  const email = encodeURIComponent(enquiry.email);

  try {
    const existing = await dolibarrRequest(`thirdparties/email/${email}`);
    return extractId(existing, 'third party');
  } catch (error) {
    if (!isNotFound(error)) throw error;
  }

  const created = await dolibarrRequest('thirdparties', {
    method: 'POST',
    body: {
      name: enquiry.businessName || enquiry.fullName,
      client: 2, // 2 = Prospect
      email: enquiry.email,
      phone: enquiry.phone || '',
      note_private: 'Prospect created automatically from smescloud.com.'
    }
  });

  return extractId(created, 'created third party');
}

async function findOrCreateContact(enquiry: WebsiteEnquiry, thirdPartyId: number): Promise<number> {
  const email = encodeURIComponent(enquiry.email);

  try {
    const existing = (await dolibarrRequest(`contacts/email/${email}`)) as Record<string, unknown>;
    const contactThirdPartyId = Number(existing?.socid ?? existing?.fk_soc ?? 0);
    if (contactThirdPartyId === thirdPartyId) {
      return extractId(existing, 'contact');
    }
    // Contact exists but belongs to another third party — create our own below.
  } catch (error) {
    if (!isNotFound(error)) throw error;
  }

  const created = await dolibarrRequest('contacts', {
    method: 'POST',
    body: {
      // Preserve the submitted full name exactly — no first/last name splitting.
      lastname: enquiry.fullName,
      email: enquiry.email,
      phone_pro: enquiry.phone || '',
      socid: thirdPartyId,
      statut: 1
    }
  });

  return extractId(created, 'created contact');
}

function buildPrivateNote(enquiry: WebsiteEnquiry): string {
  const value = (input?: string) => (input && input.trim() ? input.trim() : '-');
  const requirements =
    enquiry.requirements && Object.keys(enquiry.requirements).length > 0
      ? JSON.stringify(enquiry.requirements, null, 2)
      : '-';

  return [
    'SMEsCloud Website Submission',
    '',
    `Submission ID: ${enquiry.submissionId}`,
    `Submitted: ${new Date().toISOString()}`,
    `Form type: ${enquiry.formType}`,
    `Solution: ${value(enquiry.solution)}`,
    '',
    'CONTACT',
    `Full name: ${value(enquiry.fullName)}`,
    `Business: ${value(enquiry.businessName)}`,
    `Email: ${value(enquiry.email)}`,
    `Phone: ${value(enquiry.phone)}`,
    `Country: ${value(enquiry.country)}`,
    `Preferred contact: ${value(enquiry.preferredContactMethod)}`,
    '',
    'SOURCE',
    `Source page: ${value(enquiry.sourcePage)}`,
    `Referrer: ${value(enquiry.referrer)}`,
    `UTM source: ${value(enquiry.utmSource)}`,
    `UTM medium: ${value(enquiry.utmMedium)}`,
    `UTM campaign: ${value(enquiry.utmCampaign)}`,
    `UTM content: ${value(enquiry.utmContent)}`,
    '',
    'MESSAGE',
    value(enquiry.message),
    '',
    'REQUIREMENTS',
    requirements
  ].join('\n');
}

export async function createDolibarrEnquiry(enquiry: WebsiteEnquiry): Promise<DolibarrEnquiryResult> {
  const thirdPartyId = await findOrCreateThirdParty(enquiry);
  const contactId = await findOrCreateContact(enquiry, thirdPartyId);

  const title = `${enquiry.solution || 'Website enquiry'} - ${enquiry.businessName || enquiry.fullName}`.slice(
    0,
    MAX_PROJECT_TITLE_LENGTH
  );

  const projectId = extractId(
    await dolibarrRequest('projects', {
      method: 'POST',
      body: {
        ref: 'auto',
        title,
        socid: thirdPartyId,
        public: 0,
        usage_opportunity: 1,
        description: enquiry.message || '',
        note_private: buildPrivateNote(enquiry)
      }
    }),
    'created project'
  );

  // Open/validate the project so it becomes an active opportunity.
  // Dolibarr answers HTTP 304 when the project is already validated — that is
  // an idempotent success for this operation only, so do not fail the enquiry.
  try {
    await dolibarrRequest(`projects/${projectId}/validate`, {
      method: 'POST',
      body: { notrigger: 0 }
    });
  } catch (error) {
    if (!(error instanceof DolibarrApiError && error.status === 304)) {
      throw error;
    }
  }

  const project = (await dolibarrRequest(`projects/${projectId}`)) as { ref?: string };

  return {
    thirdPartyId,
    contactId,
    projectId,
    projectRef: project?.ref || String(projectId)
  };
}
