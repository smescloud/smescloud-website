/**
 * Website enquiry -> Dolibarr mapping.
 *
 * Flow: find/create Prospect (Third Party) -> find/create Contact ->
 * create Project/Opportunity -> validate (open) it -> read back its ref.
 */

import { DolibarrApiError, dolibarrRequest } from './client';
import { buildDolibarrProjectExtraFields } from './project-extra-fields';

export type EnquiryFormType =
  'contact' | 'managed-business-applications' | 'managed-application-hosting' | 'managed-kubernetes-namespace';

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

type DolibarrProject = Record<string, unknown> & { ref?: string };

const MAX_PROJECT_TITLE_LENGTH = 255;

/** Dolibarr create endpoints return either a raw id or an object containing it. */
function extractId(data: unknown, what: string): number {
  if (typeof data === 'number' && Number.isFinite(data)) return data;
  if (typeof data === 'string' && /^\d+$/.test(data)) return Number(data);
  if (data && typeof data === 'object') {
    const record = data as Record<string, unknown>;
    const id = Number(record.id ?? record.rowid);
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
    if (contactThirdPartyId === thirdPartyId) return extractId(existing, 'contact');
    // Contact exists but belongs to another third party - create our own below.
  } catch (error) {
    if (!isNotFound(error)) throw error;
  }

  const created = await dolibarrRequest('contacts', {
    method: 'POST',
    body: {
      // Preserve the submitted full name exactly - no first/last name splitting.
      lastname: enquiry.fullName,
      email: enquiry.email,
      phone_pro: enquiry.phone || '',
      socid: thirdPartyId,
      statut: 1
    }
  });

  return extractId(created, 'created contact');
}

export function buildDolibarrProjectPrivateNote(enquiry: WebsiteEnquiry): string {
  const value = (input?: string) => (input && input.trim() ? input.trim() : '-');
  const lines = [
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
    value(enquiry.message)
  ];

  if (enquiry.formType === 'managed-business-applications') {
    const requirements = enquiry.requirements ?? {};
    const auditFields = [
      ['Administrators', requirements.administrators],
      ['Other business type', requirements.otherBusinessType],
      ['Other application', requirements.otherApplication],
      ['Other feature', requirements.otherFeature],
      ['Onboarding', requirements.onboarding],
      ['Support level', requirements.supportLevel],
      ['Launch date', requirements.noFixedLaunchDate === true ? 'No fixed date yet' : requirements.launchDate]
    ].filter((entry): entry is [string, string] => typeof entry[1] === 'string' && entry[1].trim().length > 0);

    if (auditFields.length > 0) {
      lines.push('', 'UNMAPPED WEBSITE REQUIREMENTS');
      for (const [label, fieldValue] of auditFields) lines.push(`${label}: ${fieldValue.trim()}`);
    }
    lines.push('', 'Structured onboarding requirements are stored in Project Extra Fields.');
  } else {
    const requirements =
      enquiry.requirements && Object.keys(enquiry.requirements).length > 0
        ? JSON.stringify(enquiry.requirements, null, 2)
        : '-';
    lines.push('', 'REQUIREMENTS', requirements);
  }

  return lines.join('\n');
}

async function findProjectBySubmissionId(submissionId: string): Promise<DolibarrProject | undefined> {
  // The mapping helper UUID-validates this before the filter is constructed.
  const sqlfilters = encodeURIComponent(`(ef.submission_id:=:'${submissionId}')`);
  const projects = await dolibarrRequest<unknown>(
    `projects?sortfield=t.rowid&sortorder=DESC&limit=1&sqlfilters=${sqlfilters}`
  );
  return Array.isArray(projects) && projects[0] && typeof projects[0] === 'object'
    ? (projects[0] as DolibarrProject)
    : undefined;
}

async function validateAndReadProject(projectId: number): Promise<DolibarrProject> {
  try {
    await dolibarrRequest(`projects/${projectId}/validate`, {
      method: 'POST',
      body: { notrigger: 0 }
    });
  } catch (error) {
    // HTTP 304 means this project was already validated, which is success for
    // this idempotent operation only.
    if (!(error instanceof DolibarrApiError && error.status === 304)) throw error;
  }
  return (await dolibarrRequest(`projects/${projectId}`)) as DolibarrProject;
}

function existingProjectResult(project: DolibarrProject): DolibarrEnquiryResult {
  const projectId = extractId(project, 'existing project');
  return {
    thirdPartyId: Number(project.socid ?? project.fk_soc) || 0,
    contactId: 0,
    projectId,
    projectRef: project.ref || String(projectId)
  };
}

export async function createDolibarrEnquiry(enquiry: WebsiteEnquiry): Promise<DolibarrEnquiryResult> {
  let arrayOptions: Record<string, string | number> | undefined;

  if (enquiry.formType === 'managed-business-applications') {
    arrayOptions = buildDolibarrProjectExtraFields(enquiry.requirements ?? {}, enquiry.submissionId, (message) =>
      console.warn(message, { submissionId: enquiry.submissionId })
    );

    const existingProject = await findProjectBySubmissionId(enquiry.submissionId);
    if (existingProject) {
      const projectId = extractId(existingProject, 'existing project');
      return existingProjectResult(await validateAndReadProject(projectId));
    }
  }

  const thirdPartyId = await findOrCreateThirdParty(enquiry);
  const contactId = await findOrCreateContact(enquiry, thirdPartyId);
  const title = `${enquiry.solution || 'Website enquiry'} - ${enquiry.businessName || enquiry.fullName}`.slice(
    0,
    MAX_PROJECT_TITLE_LENGTH
  );

  let projectId: number;
  try {
    projectId = extractId(
      await dolibarrRequest('projects', {
        method: 'POST',
        body: {
          ref: 'auto',
          title,
          socid: thirdPartyId,
          public: 0,
          usage_opportunity: 1,
          description: enquiry.message || '',
          note_private: buildDolibarrProjectPrivateNote(enquiry),
          ...(arrayOptions ? { array_options: arrayOptions } : {})
        }
      }),
      'created project'
    );
  } catch (error) {
    // A concurrent request may have won the unique submission-id race.
    if (arrayOptions && error instanceof DolibarrApiError) {
      const existingProject = await findProjectBySubmissionId(enquiry.submissionId);
      if (existingProject) {
        console.warn('Recovered an idempotent duplicate Dolibarr project submission.', {
          submissionId: enquiry.submissionId,
          status: error.status
        });
        const existingProjectId = extractId(existingProject, 'existing project');
        return existingProjectResult(await validateAndReadProject(existingProjectId));
      }
    }
    throw error;
  }

  const project = await validateAndReadProject(projectId);
  return {
    thirdPartyId,
    contactId,
    projectId,
    projectRef: project.ref || String(projectId)
  };
}
