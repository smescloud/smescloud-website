import { describe, expect, it } from 'vitest';
import { businessApplications } from '../data/businessApplications';
import { validateServiceRequirements } from '../lib/enquiry-validation';
import {
  businessApplicationPlans,
  formatBusinessApplicationPlanPrice
} from '../lib/pricing';
import { buildDolibarrProjectExtraFields } from '../lib/dolibarr/project-extra-fields';

const submissionId = '550e8400-e29b-41d4-a716-446655440000';

const baseRequirements = {
  hostingPlanId: 'app-comfort', hostingPlanName: 'App Comfort', advertisedMonthlyPriceCents: 945,
  currency: 'EUR', billingPeriod: 'monthly', vatExclusive: true, customerType: 'direct',
  agencyEndCustomerReference: '', administratorName: 'Jane Doe', administratorEmail: 'jane@acme.example',
  intendedApplication: 'EspoCRM'
};

describe('Managed Business Application resource plans', () => {
  it('defines exactly four ordered plans with the approved names, prices and resources', () => {
    expect(businessApplicationPlans).toHaveLength(4);
    expect(businessApplicationPlans.map((plan) => ({
      id: plan.id, name: plan.name, cents: plan.monthlyPriceCents,
      memory: plan.memoryGiB, cpu: plan.vcpu, storage: plan.storageGiB
    }))).toEqual([
      { id: 'app-starter', name: 'App Starter', cents: 320, memory: 1, cpu: 0.5, storage: 10 },
      { id: 'app-essential', name: 'App Essential', cents: 630, memory: 2, cpu: 1, storage: 25 },
      { id: 'app-comfort', name: 'App Comfort', cents: 945, memory: 4, cpu: 2, storage: 50 },
      { id: 'app-performance', name: 'App Performance', cents: 1620, memory: 8, cpu: 4, storage: 100 }
    ]);
    for (const plan of businessApplicationPlans) {
      expect(plan.currency).toBe('EUR');
      expect(plan.billingPeriod).toBe('monthly');
      expect(plan.vatExclusive).toBe(true);
    }
  });

  it('formats all approved EUR monthly prices without floating point arithmetic', () => {
    expect(businessApplicationPlans.map(formatBusinessApplicationPlanPrice)).toEqual(['€3.20', '€6.30', '€9.45', '€16.20']);
  });

  it('keeps EspoCRM, Twenty CRM, Dolibarr and other-application support in the catalog', () => {
    const titles = businessApplications.map((application) => application.title);
    expect(titles).toEqual(expect.arrayContaining(['EspoCRM', 'Twenty CRM', 'Dolibarr', 'Other Application']));
  });

  it.each([
    ['direct', ''],
    ['agency', 'CLIENT-42']
  ])('validates a %s customer and preserves the approved price snapshot', (customerType, reference) => {
    const result = validateServiceRequirements('managed-business-applications', {
      ...baseRequirements, customerType, agencyEndCustomerReference: reference
    });
    expect(result.errors).toEqual({});
    expect(result.requirements).toMatchObject({
      hostingPlanId: 'app-comfort', hostingPlanName: 'App Comfort', advertisedMonthlyPriceCents: 945,
      currency: 'EUR', billingPeriod: 'monthly', vatExclusive: true, customerType,
      agencyEndCustomerReference: reference
    });
  });

  it('rejects a client-supplied price that does not match the selected plan', () => {
    const result = validateServiceRequirements('managed-business-applications', {
      ...baseRequirements, advertisedMonthlyPriceCents: 320
    });
    expect(result.errors['requirements.advertisedMonthlyPriceCents']).toBeTruthy();
  });

  it('stores the complete plan and price snapshot in the existing Dolibarr workload JSON field', () => {
    const fields = buildDolibarrProjectExtraFields(baseRequirements, submissionId);
    expect(JSON.parse(String(fields.options_workload_definition_json))).toMatchObject({
      hostingPlanId: 'app-comfort', hostingPlanName: 'App Comfort', advertisedMonthlyPriceCents: 945,
      currency: 'EUR', billingPeriod: 'monthly', vatExclusive: true,
      intendedApplication: 'EspoCRM'
    });
  });
});
