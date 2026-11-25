/**
 * Website enquiry -> Dolibarr flow.
 *
 * Service submissions are idempotent by Project options_submission_id.
 * Managed Application Hosting Project Tasks are the normalized current
 * component records and are resumed by component_source_id after a partial failure.
 */

import { createHash } from 'crypto';
import { errorCategory, logSubmissionEvent } from '../submission-log';
import type { MahComponent, MahRequirements, MahResourceComponent } from '../managed-application-hosting';
import { DolibarrApiError, dolibarrRequest } from './client';
import {
  buildDolibarrProjectExtraFields,
  mapManagedApplicationHostingComponent,
  mapManagedApplicationHostingProject,
  mapManagedKubernetesNamespaceRequirements,
  type DolibarrProjectExtraFields,
  type ManagedHostingComponent,
  type MappingWarningDetails
} from './project-extra-fields';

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
type DolibarrTask = Record<string, unknown> & {
  ref?: string;
  array_options?: Record<string, unknown>;
};
type Resolution = { id: number; status: 'created' | 'resolved' };

const MAX_PROJECT_TITLE_LENGTH = 255;
const SERVICE_FORMS: EnquiryFormType[] = [
  'managed-business-applications',
  'managed-application-hosting',
  'managed-kubernetes-namespace'
];

function extractId(data: unknown, what: string): number {
  if (typeof data === 'number' && Number.isFinite(data) && data > 0) return data;
  if (typeof data === 'string' && /^\d+$/.test(data) && Number(data) > 0) return Number(data);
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

function isServiceForm(formType: EnquiryFormType): boolean {
  return SERVICE_FORMS.includes(formType);
}

async function findOrCreateThirdParty(enquiry: WebsiteEnquiry): Promise<Resolution> {
  const email = encodeURIComponent(enquiry.email);
  try {
    return { id: extractId(await dolibarrRequest(`thirdparties/email/${email}`), 'third party'), status: 'resolved' };
  } catch (error) {
    if (!isNotFound(error)) throw error;
  }
  const created = await dolibarrRequest('thirdparties', {
    method: 'POST',
    body: {
      name: enquiry.businessName || enquiry.fullName,
      client: 2,
      email: enquiry.email,
      phone: enquiry.phone || '',
      note_private: 'Prospect created automatically from smescloud.com.'
    }
  });
  return { id: extractId(created, 'created third party'), status: 'created' };
}

async function findOrCreateContact(enquiry: WebsiteEnquiry, thirdPartyId: number): Promise<Resolution> {
  const email = encodeURIComponent(enquiry.email);
  try {
    const existing = (await dolibarrRequest(`contacts/email/${email}`)) as Record<string, unknown>;
    const contactThirdPartyId = Number(existing?.socid ?? existing?.fk_soc ?? 0);
    if (contactThirdPartyId === thirdPartyId) {
      return { id: extractId(existing, 'contact'), status: 'resolved' };
    }
  } catch (error) {
    if (!isNotFound(error)) throw error;
  }
  const created = await dolibarrRequest('contacts', {
    method: 'POST',
    body: {
      lastname: enquiry.fullName,
      email: enquiry.email,
      phone_pro: enquiry.phone || '',
      socid: thirdPartyId,
      statut: 1
    }
  });
  return { id: extractId(created, 'created contact'), status: 'created' };
}

export function buildDolibarrProjectPrivateNote(enquiry: WebsiteEnquiry): string {
  const value = (input?: string) => (input && input.trim() ? input.trim() : '-');
  const lines = [
    'SMEsCloud Website Submission', '',
    `Submission ID: ${enquiry.submissionId}`,
    `Submitted: ${new Date().toISOString()}`,
    `Form type: ${enquiry.formType}`,
    `Solution: ${value(enquiry.solution)}`, '',
    'CONTACT',
    `Full name: ${value(enquiry.fullName)}`,
    `Business: ${value(enquiry.businessName)}`,
    `Email: ${value(enquiry.email)}`,
    `Phone: ${value(enquiry.phone)}`,
    `Country: ${value(enquiry.country)}`,
    `Preferred contact: ${value(enquiry.preferredContactMethod)}`, '',
    'SOURCE',
    `Source page: ${value(enquiry.sourcePage)}`,
    `Referrer: ${value(enquiry.referrer)}`,
    `UTM source: ${value(enquiry.utmSource)}`,
    `UTM medium: ${value(enquiry.utmMedium)}`,
    `UTM campaign: ${value(enquiry.utmCampaign)}`,
    `UTM content: ${value(enquiry.utmContent)}`, '',
    'MESSAGE', value(enquiry.message)
  ];
  if (enquiry.formType === 'managed-business-applications') {
    const requirements = enquiry.requirements ?? {};
    const auditFields = [
      ['Other business type', requirements.otherBusinessType],
      ['Other application', requirements.otherApplication],
      ['Other feature', requirements.otherFeature]
    ].filter((entry): entry is [string, string] => typeof entry[1] === 'string' && entry[1].trim().length > 0);
    if (auditFields.length > 0) {
      lines.push('', 'UNMAPPED WEBSITE REQUIREMENTS');
      for (const [label, fieldValue] of auditFields) lines.push(`${label}: ${fieldValue.trim()}`);
    }
    lines.push('', 'Structured service requirements are stored in Project Extra Fields.');
  } else if (isServiceForm(enquiry.formType)) {
    lines.push('', 'Structured service requirements are stored in Project Extra Fields and, for managed hosting, Project Tasks.');
  } else if (enquiry.requirements && Object.keys(enquiry.requirements).length > 0) {
    lines.push('', 'REQUIREMENTS', JSON.stringify(enquiry.requirements, null, 2));
  }
  return lines.join('\n');
}

async function findProjectBySubmissionId(submissionId: string): Promise<DolibarrProject | undefined> {
  const sqlfilters = encodeURIComponent(`(ef.submission_id:=:'${submissionId}')`);
  const projects = await dolibarrRequest<unknown>(`projects?sortfield=t.rowid&sortorder=DESC&limit=1&sqlfilters=${sqlfilters}`);
  return Array.isArray(projects) && projects[0] && typeof projects[0] === 'object'
    ? (projects[0] as DolibarrProject)
    : undefined;
}

async function validateAndReadProject(projectId: number): Promise<DolibarrProject> {
  try {
    await dolibarrRequest(`projects/${projectId}/validate`, { method: 'POST', body: { notrigger: 0 } });
  } catch (error) {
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

function getHostingRequirements(enquiry: WebsiteEnquiry): MahRequirements | ManagedHostingComponent[] {
  const requirements = enquiry.requirements;
  if ((requirements?.schemaVersion === 2 || requirements?.schemaVersion === 3) && (requirements.deploymentMethod === 'helm' || requirements.deploymentMethod === 'images')) {
    return requirements as unknown as MahRequirements;
  }
  const components = requirements?.components;
  return Array.isArray(components) ? components as ManagedHostingComponent[] : [];
}

function getHostingComponents(enquiry: WebsiteEnquiry): Array<MahComponent | MahResourceComponent | ManagedHostingComponent> {
  const requirements = getHostingRequirements(enquiry);
  return Array.isArray(requirements) ? requirements : requirements.deploymentMethod === 'images' ? requirements.components : [];
}

function buildProjectExtraFields(enquiry: WebsiteEnquiry): DolibarrProjectExtraFields | undefined {
  const warn = (_message: string, details?: MappingWarningDetails) => {
    logSubmissionEvent('warn', 'dolibarr_mapping_unsupported_value', {
      submissionId: enquiry.submissionId,
      formType: enquiry.formType,
      field: details?.field,
      value: typeof details?.value === 'string' || typeof details?.value === 'number' ? String(details.value) : undefined,
      errorCategory: details?.category
    });
  };
  if (enquiry.formType === 'managed-business-applications') {
    return buildDolibarrProjectExtraFields(enquiry.requirements ?? {}, enquiry.submissionId, warn);
  }
  if (enquiry.formType === 'managed-kubernetes-namespace') {
    return mapManagedKubernetesNamespaceRequirements(enquiry.requirements ?? {}, enquiry.submissionId);
  }
  if (enquiry.formType === 'managed-application-hosting') {
    return mapManagedApplicationHostingProject(getHostingRequirements(enquiry), enquiry.submissionId);
  }
  return undefined;
}

async function listProjectTasks(projectId: number): Promise<DolibarrTask[]> {
  const sqlfilters = encodeURIComponent(`(t.fk_projet:=:'${projectId}')`);
  const tasks = await dolibarrRequest<unknown>(`tasks?sortfield=t.rowid&sortorder=ASC&limit=1000&sqlfilters=${sqlfilters}`);
  return Array.isArray(tasks) ? tasks.filter((task): task is DolibarrTask => Boolean(task) && typeof task === 'object') : [];
}

function componentSourceId(task: DolibarrTask): string | undefined {
  const value = task.array_options?.options_component_source_id;
  return typeof value === 'string' ? value : value === undefined || value === null ? undefined : String(value);
}

function hostingTaskRef(projectId: number, sourceId: string): string {
  const digest = createHash('sha256').update(sourceId).digest('hex').slice(0, 16).toUpperCase();
  return `WEB-${projectId}-${digest}`;
}

async function createMissingHostingTasks(
  enquiry: WebsiteEnquiry,
  projectId: number,
  projectRef: string
): Promise<void> {
  const components = getHostingComponents(enquiry);
  let existingTasks = await listProjectTasks(projectId);
  const existingSourceIds = new Set(existingTasks.map(componentSourceId).filter((value): value is string => Boolean(value)));

  for (const component of components) {
    if (existingSourceIds.has(component.id)) continue;
    const arrayOptions = mapManagedApplicationHostingComponent(component);
    let taskId: number;
    try {
      taskId = extractId(
        await dolibarrRequest('tasks', {
          method: 'POST',
          body: {
            // A deterministic, project-scoped ref lets Dolibarr's unique task
            // reference constraint close the concurrent-retry race.
            ref: hostingTaskRef(projectId, component.id),
            label: component.name,
            fk_project: projectId,
            array_options: arrayOptions
          }
        }),
        'created project task'
      );
    } catch (error) {
      // A retry or concurrent worker may have created the component task after
      // our first read. Re-read within this project before treating it as a failure.
      existingTasks = await listProjectTasks(projectId);
      if (existingTasks.some((task) => componentSourceId(task) === component.id)) {
        existingSourceIds.add(component.id);
        continue;
      }
      throw error;
    }
    existingSourceIds.add(component.id);
    logSubmissionEvent('info', 'dolibarr_project_task_created', {
      submissionId: enquiry.submissionId,
      formType: enquiry.formType,
      serviceType: 'managed_application_hosting',
      projectId,
      projectRef,
      taskId,
      componentSourceId: component.id,
      mappedFieldKeys: Object.keys(arrayOptions)
    });
  }
}

function serviceType(enquiry: WebsiteEnquiry): string | undefined {
  if (enquiry.formType === 'managed-business-applications') return 'managed_business_applications';
  if (enquiry.formType === 'managed-kubernetes-namespace') return 'managed_kubernetes_namespace';
  if (enquiry.formType === 'managed-application-hosting') return 'managed_application_hosting';
  return undefined;
}

export async function createDolibarrEnquiry(enquiry: WebsiteEnquiry): Promise<DolibarrEnquiryResult> {
  let projectId: number | undefined;
  let projectRef: string | undefined;
  try {
    const arrayOptions = buildProjectExtraFields(enquiry);
    if (arrayOptions) {
      logSubmissionEvent('info', 'dolibarr_mapping_complete', {
        submissionId: enquiry.submissionId,
        formType: enquiry.formType,
        serviceType: serviceType(enquiry),
        mappedFieldKeys: Object.keys(arrayOptions)
      });

      const existingProject = await findProjectBySubmissionId(enquiry.submissionId);
      if (existingProject) {
        projectId = extractId(existingProject, 'existing project');
        const project = await validateAndReadProject(projectId);
        projectRef = project.ref || String(projectId);
        logSubmissionEvent('info', 'dolibarr_customer_resolved', {
          submissionId: enquiry.submissionId,
          formType: enquiry.formType,
          serviceType: serviceType(enquiry),
          thirdPartyId: Number(project.socid ?? project.fk_soc) || 0,
          contactId: 0,
          thirdPartyResolution: 'project',
          contactResolution: 'not_recreated'
        });
        logSubmissionEvent('info', 'dolibarr_project_resolved', {
          submissionId: enquiry.submissionId, formType: enquiry.formType, serviceType: serviceType(enquiry), projectId, projectRef
        });
        if (enquiry.formType === 'managed-application-hosting') {
          await createMissingHostingTasks(enquiry, projectId, projectRef);
        }
        return existingProjectResult(project);
      }
    }

    const thirdParty = await findOrCreateThirdParty(enquiry);
    const contact = await findOrCreateContact(enquiry, thirdParty.id);
    logSubmissionEvent('info', 'dolibarr_customer_resolved', {
      submissionId: enquiry.submissionId,
      formType: enquiry.formType,
      serviceType: serviceType(enquiry),
      thirdPartyId: thirdParty.id,
      contactId: contact.id,
      thirdPartyResolution: thirdParty.status,
      contactResolution: contact.status
    });

    const title = `${enquiry.solution || 'Website enquiry'} - ${enquiry.businessName || enquiry.fullName}`.slice(0, MAX_PROJECT_TITLE_LENGTH);
    try {
      projectId = extractId(
        await dolibarrRequest('projects', {
          method: 'POST',
          body: {
            ref: 'auto', title, socid: thirdParty.id, public: 0, usage_opportunity: 1,
            description: enquiry.message || '',
            note_private: buildDolibarrProjectPrivateNote(enquiry),
            ...(arrayOptions ? { array_options: arrayOptions } : {})
          }
        }),
        'created project'
      );
    } catch (error) {
      if (arrayOptions && error instanceof DolibarrApiError) {
        const existingProject = await findProjectBySubmissionId(enquiry.submissionId);
        if (existingProject) {
          projectId = extractId(existingProject, 'existing project');
          const project = await validateAndReadProject(projectId);
          projectRef = project.ref || String(projectId);
          logSubmissionEvent('info', 'dolibarr_customer_resolved', {
            submissionId: enquiry.submissionId,
            formType: enquiry.formType,
            serviceType: serviceType(enquiry),
            thirdPartyId: Number(project.socid ?? project.fk_soc) || thirdParty.id,
            contactId: contact.id,
            thirdPartyResolution: 'project_race',
            contactResolution: contact.status
          });
          logSubmissionEvent('info', 'dolibarr_project_resolved', {
            submissionId: enquiry.submissionId, formType: enquiry.formType, serviceType: serviceType(enquiry), projectId, projectRef
          });
          if (enquiry.formType === 'managed-application-hosting') await createMissingHostingTasks(enquiry, projectId, projectRef);
          return existingProjectResult(project);
        }
      }
      throw error;
    }

    const project = await validateAndReadProject(projectId);
    projectRef = project.ref || String(projectId);
    logSubmissionEvent('info', 'dolibarr_project_created', {
      submissionId: enquiry.submissionId, formType: enquiry.formType, serviceType: serviceType(enquiry), projectId, projectRef
    });
    if (enquiry.formType === 'managed-application-hosting') {
      await createMissingHostingTasks(enquiry, projectId, projectRef);
    }
    return { thirdPartyId: thirdParty.id, contactId: contact.id, projectId, projectRef };
  } catch (error) {
    logSubmissionEvent('error', 'submission_failed', {
      submissionId: enquiry.submissionId,
      formType: enquiry.formType,
      serviceType: serviceType(enquiry),
      projectId,
      projectRef,
      errorCategory: errorCategory(error),
      dolibarrStatus: error instanceof DolibarrApiError ? error.status : undefined
    });
    throw error;
  }
}
