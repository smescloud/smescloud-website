'use client';

import Image from 'next/image';
import { useState } from 'react';
import { RequirementsWizard } from './requirements-wizard';

const applicationCards = [
  {
    id: 'espocrm',
    name: 'EspoCRM',
    label: 'CRM',
    description: 'Manage customers, leads and sales in one place.',
    features: ['Managed', 'HTTPS', 'Backup', 'SSO'],
    cta: 'Get EspoCRM Managed',
    variant: 'espocrm' as const,
    note: null
  },
  {
    id: 'twenty',
    name: 'Twenty CRM',
    label: 'CRM',
    description: 'A modern, flexible CRM for growing teams.',
    features: ['Managed', 'HTTPS', 'Backup'],
    cta: 'Get Twenty CRM Managed',
    variant: 'twenty' as const,
    note: 'SSO available with an eligible Twenty license'
  },
  {
    id: 'dolibarr',
    name: 'Dolibarr',
    label: 'ERP + CRM',
    description: 'Manage customers, invoices, products and day-to-day operations.',
    features: ['Managed', 'HTTPS', 'Backup'],
    cta: 'Get Dolibarr Managed',
    variant: 'dolibarr' as const,
    note: null
  }
];

function ProductVisual({ variant }: { variant: 'espocrm' | 'twenty' | 'dolibarr' }) {
  const imageMap: Record<string, string> = {
    espocrm: '/tiles/espocrm.webp',
    twenty: '/tiles/twentycrm.webp',
    dolibarr: '/tiles/dolibarr.webp'
  };

  return (
    <div className="relative h-72 overflow-hidden">
      <Image
        src={imageMap[variant]}
        alt={`${variant} application tile`}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw"
        className="object-cover"
      />
    </div>
  );
}

export function BusinessApplicationsSelector({ siteKey }: { siteKey: string }) {
  const [selectedApplication, setSelectedApplication] = useState<string | null>(null);

  return (
    <>
      <section id="applications" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-600">Available Applications</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-4xl">
              Start with the software that fits your business.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {applicationCards.map((app) => (
              <article
                key={app.id}
                className="group flex h-full flex-col rounded-[2rem] border border-slate-200 bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(37,99,235,0.10)]"
              >
                <ProductVisual variant={app.variant} />
                <div className="mt-5 flex-1">
                  <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">
                    {app.label}
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold text-slate-900">{app.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{app.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {app.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full border border-brand-100 bg-brand-50 px-2.5 py-1 text-[11px] font-medium text-brand-700"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  {app.note && <p className="mt-4 text-xs leading-5 text-slate-600">{app.note}</p>}
                </div>

                <a
                  href="#request"
                  onClick={() => setSelectedApplication(app.name)}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
                >
                  {app.cta} <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}

            <article className="flex h-full flex-col justify-between p-5 text-center">
              <div className="relative h-72 overflow-hidden">
                <Image
                  src="/tiles/Need_an_app.webp"
                  alt="Need another application"
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-5 flex-1">
                <h3 className="text-2xl font-semibold text-slate-900">Need another app?</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">Tell us what your business needs.</p>
              </div>
              <a
                href="#request"
                onClick={() => setSelectedApplication(null)}
                className="mt-6 inline-flex items-center justify-center gap-2 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
              >
                Request an Application <span aria-hidden="true">→</span>
              </a>
            </article>
          </div>
        </div>
      </section>

      <section id="request" className="pb-20 pt-4 sm:pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] sm:p-8 lg:p-10">
            <div className="mb-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-600">Tell Us What You Need</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-4xl">
                We’ll recommend the right application and operating model.
              </h2>
            </div>
            <RequirementsWizard solution="mba" defaultApplication={selectedApplication ?? undefined} siteKey={siteKey} />
          </div>
        </div>
      </section>
    </>
  );
}
