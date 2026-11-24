import type { Metadata } from 'next';
import Image from 'next/image';
import { BusinessApplicationsSelector } from '../../../components/solutions/business-applications-selector';
import { siteConfig } from '../../../config/site';

export const metadata: Metadata = {
  title: 'Managed Business Applications | SMEsCloud',
  description: 'Choose a resource plan for a compatible managed CRM, ERP or business application, with reviewed deployment and infrastructure operations from SMEsCloud.',
  alternates: { canonical: `${siteConfig.url}/solutions/managed-business-applications` },
  openGraph: {
    title: 'Managed Business Applications | SMEsCloud',
    description: 'Choose a resource plan for a compatible managed CRM, ERP or business application, with reviewed deployment and infrastructure operations from SMEsCloud.',
    url: `${siteConfig.url}/solutions/managed-business-applications`
  }
};

export default function ManagedBusinessApplicationsPage() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.12),_transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr]">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-600">Business software, ready to use</p>
              <h1 className="mt-5 text-4xl font-semibold tracking-[-0.06em] text-slate-900 sm:text-5xl lg:text-[4rem] lg:leading-[0.95]">
                Business software without infrastructure work.
              </h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">Run the tools your business needs. We handle what runs behind them.</p>
              <p className="mt-3 max-w-lg text-base leading-7 text-slate-600">
                CRM, ERP and other business applications deployed, secured and operated for you, with predictable monthly pricing.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#applications"
                  className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
                >
                  Compare Plans
                </a>
                <a
                  href="#request"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
                >
                  Tell Us What You Need
                </a>
              </div>
            </div>

            <div className="relative mx-auto h-[34rem] w-full max-w-[34rem] sm:h-[40rem] lg:h-[42rem]">
              <Image
                src="/illustrations/smescloud_mba_hero_illustration.webp"
                alt="Business dashboard illustration for managed business applications"
                sizes="(max-width: 639px) calc(100vw - 32px), 544px"
                className="object-contain"
                fill
                priority
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <BusinessApplicationsSelector />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-600">We handle the technical side</p>
              <h2 className="text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-4xl">
                Use the application. Leave the infrastructure to us.
              </h2>

              <div className="mt-8 space-y-6">
                <div>
                  <p className="text-lg font-semibold text-slate-900">You get</p>
                  <p className="mt-2 max-w-xl text-base leading-7 text-slate-600">
                    A reviewed application deployment, contracted resource allocation, HTTPS, infrastructure monitoring and initial availability verification. Backup services follow the accepted order.
                  </p>
                </div>

                <div>
                  <p className="text-lg font-semibold text-slate-900">You manage</p>
                  <p className="mt-2 max-w-xl text-base leading-7 text-slate-600">
                    Application configuration, business workflows, integrations, migrations, application data, custom development and end-user support.
                  </p>
                </div>

                <div>
                  <p className="text-lg font-semibold text-slate-900">We manage</p>
                  <p className="mt-2 max-w-xl text-base leading-7 text-slate-600">
                    The contracted platform and infrastructure operations: deployment, Kubernetes operations, ingress, HTTPS, monitoring, incident response, resources and storage.
                  </p>
                </div>

                <div>
                  <p className="text-lg font-semibold text-slate-900">For agencies</p>
                  <p className="mt-2 max-w-xl text-base leading-7 text-slate-600">
                    The agency remains the contractual customer and manages its downstream client relationship. SMEsCloud communicates with the agency unless another support arrangement is agreed.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <Image
                src="/illustrations/business_to_cloud.webp"
                alt="Business to cloud illustration showing data flow to SMEsCloud infrastructure"
                width={1448}
                height={1086}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-600">Simple to get started</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-4xl">
              Tell us what your business needs.
            </h2>
          </div>

          <div className="mt-12">
            <div>
              <Image
                src="/illustrations/ccl_workflow.webp"
                alt="SMEsCloud customer onboarding workflow"
                width={1200}
                height={800}
                sizes="(max-width: 768px) 100vw, 960px"
                className="h-auto w-full"
              />
            </div>

            <div className="mt-10 flex justify-center">
              <a
                href="#request"
                className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
              >
                Start Your Setup <span className="ml-2" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 pt-4 sm:pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2.25rem] border border-brand-100 bg-[#edf7ff] px-6 py-12 text-center shadow-[0_24px_80px_rgba(37,99,235,0.08)] sm:px-8 lg:px-12">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-700">Ready to get started?</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-4xl">
              Your business needs software, not another infrastructure project.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">
              Choose a supported application or tell us what you need. We will recommend the right setup and give you a clear monthly estimate before anything is deployed.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#applications"
                className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#edf7ff]"
              >
                Choose Your Plan
              </a>
              <a
                href="#request"
                className="inline-flex items-center justify-center rounded-full border border-brand-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-brand-300 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#edf7ff]"
              >
                Request an Application
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
