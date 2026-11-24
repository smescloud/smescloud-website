'use client';

import { Check, Cpu, Globe2, HardDrive, MemoryStick, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import {
  businessApplicationPlans,
  formatBusinessApplicationPlanPrice,
  type BusinessApplicationPlanId
} from '../../lib/pricing';
import { RequirementsWizard } from './requirements-wizard';

export function BusinessApplicationsSelector() {
  const [selectedPlanId, setSelectedPlanId] = useState<BusinessApplicationPlanId | null>(null);

  return (
    <>
      <section id="applications" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-600">Managed Application Plans</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-4xl">
              Choose the right resources for your business application.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Select a managed hosting plan for one business application deployment. SMEsCloud handles compatible application deployment and infrastructure operations after review and acceptance.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {businessApplicationPlans.slice().sort((a, b) => a.displayOrder - b.displayOrder).map((plan) => (
              <article
                key={plan.id}
                data-plan-id={plan.id}
                className={`relative flex h-full flex-col rounded-[2rem] border bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(37,99,235,0.10)] ${plan.featured ? 'border-brand-300 ring-2 ring-brand-100' : 'border-slate-200'}`}
              >
                {plan.featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-700">Featured configuration</span>}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">Managed plan</p>
                  <h3 className="mt-3 text-2xl font-semibold text-slate-900">{plan.name}</h3>
                  <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-slate-600">{plan.description}</p>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2">
                  <div className="rounded-xl bg-slate-50 p-3 text-center"><MemoryStick className="mx-auto text-brand-600" size={19} /><p className="mt-2 text-sm font-semibold text-slate-900">{plan.memoryGiB} GB</p><p className="text-[10px] text-slate-500">RAM plan allocation</p></div>
                  <div className="rounded-xl bg-slate-50 p-3 text-center"><Cpu className="mx-auto text-brand-600" size={19} /><p className="mt-2 text-sm font-semibold text-slate-900">{plan.vcpu} vCPU</p><p className="text-[10px] text-slate-500">Plan allocation</p></div>
                  <div className="rounded-xl bg-slate-50 p-3 text-center"><HardDrive className="mx-auto text-brand-600" size={19} /><p className="mt-2 text-sm font-semibold text-slate-900">{plan.storageGiB} GB</p><p className="text-[10px] text-slate-500">Logical SSD</p></div>
                </div>

                <ul className="mt-6 flex-1 space-y-3 text-xs leading-5 text-slate-600">
                  {plan.features.map((feature) => <li key={feature} className="flex items-start gap-2"><Check className="mt-0.5 shrink-0 text-emerald-600" size={15} /><span>{feature}</span></li>)}
                </ul>

                <div className="mt-7 border-t border-slate-200 pt-6">
                  <div className="flex items-end gap-1"><span className="text-3xl font-semibold tracking-[-0.05em] text-slate-900">{formatBusinessApplicationPlanPrice(plan)}</span><span className="pb-1 text-sm font-medium text-slate-500">/mo</span></div>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Excl. VAT</p>
                  <a
                    href="#request"
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`mt-5 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${plan.featured ? 'bg-brand-600 text-white hover:bg-brand-700' : 'border border-brand-200 bg-brand-50 text-brand-700 hover:border-brand-300'}`}
                  >
                    Select Plan
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-xs leading-5 text-slate-600 sm:grid-cols-2">
            <p className="flex items-start gap-2"><ShieldCheck className="mt-0.5 shrink-0 text-brand-600" size={17} />CPU, memory reservation and limit policy is confirmed during platform review. Figures describe the total purchased application entitlement, not a per-component allocation.</p>
            <p className="flex items-start gap-2"><Globe2 className="mt-0.5 shrink-0 text-brand-600" size={17} />Application compatibility, backup frequency, retention and restore process are documented in the accepted order before provisioning.</p>
          </div>
        </div>
      </section>

      <section id="request" className="pb-20 pt-4 sm:pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] sm:p-8 lg:p-10">
            <div className="mb-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-600">Plan and Application Request</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-4xl">Choose your application and tell us what it needs.</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">The advertised price is informational until compatibility, scope and resource policy have been reviewed and accepted.</p>
            </div>
            <RequirementsWizard solution="mba" defaultPlanId={selectedPlanId ?? undefined} />
          </div>
        </div>
      </section>
    </>
  );
}
