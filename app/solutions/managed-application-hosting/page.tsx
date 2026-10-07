import type { Metadata } from 'next';
import Image from 'next/image';
import { WorkloadAssessment } from '../../../components/solutions/workload-assessment';
import { siteConfig } from '../../../config/site';

export const metadata: Metadata = {
  title: 'Managed Application Hosting | SMEsCloud',
  description: 'Run your containerized application on managed production infrastructure with deployment, networking, monitoring and platform operations handled by SMEsCloud.',
  alternates: { canonical: `${siteConfig.url}/solutions/managed-application-hosting` },
  openGraph: {
    title: 'Managed Application Hosting | SMEsCloud',
    description: 'Run your containerized application on managed production infrastructure with deployment, networking, monitoring and platform operations handled by SMEsCloud.',
    url: `${siteConfig.url}/solutions/managed-application-hosting`
  }
};

const appRequirements = [
  'Container image',
  'Services and dependencies',
  'Ports and connectivity',
  'CPU, memory and replicas',
  'Storage and database needs',
  'Environment variables',
  'Secret names',
  'Domains and public endpoints',
  'Health checks',
  'Backup requirements'
];

const handledResponsibilities = [
  'Production deployment configuration',
  'Git-based deployment synchronization',
  'Domains and HTTPS',
  'Service networking',
  'Resource configuration',
  'Storage integration',
  'Database runtime',
  'Monitoring',
  'Backup protection according to plan',
  'Platform maintenance'
];

const customerResponsibilities = [
  'Application code',
  'Business logic',
  'Application users',
  'Authentication and authorization',
  'Application compatibility',
  'Data and schema changes'
];

function HeroDiagram() {
  return (
    <div className="relative mx-auto h-[28rem] w-full max-w-[34rem] sm:h-[34rem] lg:h-[38rem]">
      <Image
        src="/illustrations/smescloud-mah-hero-illustration.webp"
        alt="Managed application hosting illustration"
        fill
        sizes="(max-width: 639px) calc(100vw - 32px), 544px"
        className="object-contain"
        priority
        fetchPriority="high"
      />
    </div>
  );
}

function ApplicationSpecDiagram() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[44rem] overflow-hidden lg:aspect-auto lg:h-[44rem]">
      <Image
        src="/illustrations/start_your_application.webp"
        alt="Diagram showing an application connected to managed infrastructure"
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-contain"
      />
    </div>
  );
}

function ResponsibilityDiagram() {
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,0.08)] sm:p-6">
      <div className="relative h-[26rem] overflow-hidden rounded-[1.6rem] border border-slate-200 bg-slate-50 p-4 sm:h-[30rem]">
        <Image
          src="/illustrations/smescloud-operational-layers.svg"
          alt="SMEsCloud operational layers diagram"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain"
        />
      </div>
    </div>
  );
}

export default function ManagedApplicationHostingPage() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.12),_transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.26em] text-brand-600">MANAGED APPLICATION HOSTING</p>
              <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.05em] text-slate-900 sm:text-[2.55rem] sm:leading-[1.05] lg:text-[3rem]">
                <span className="block sm:whitespace-nowrap">You build the application.</span>
                <span className="block sm:whitespace-nowrap">We run what it needs in production.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                Bring a tested container image and tell us how your application should run. SMEsCloud turns your requirements into a managed production environment and operates the infrastructure behind it.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#workload"
                  className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
                >
                  Describe Your Workload
                </a>
                <a
                  href="#requirements"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
                >
                  See What We Need
                </a>
              </div>
            </div>

            <HeroDiagram />
          </div>
        </div>
      </section>

      <section id="requirements" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:items-stretch lg:grid-cols-[1.05fr_0.95fr]">
            <ApplicationSpecDiagram />

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.26em] text-brand-600">START WITH YOUR APPLICATION</p>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-4xl">
                You know your application. Tell us how it needs to run.
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                Give us the information we need to understand your workload:
              </p>

              <ul className="mt-6 grid gap-3 text-sm leading-7 text-slate-600 sm:grid-cols-2">
                {appRequirements.map((item) => (
                  <li key={item} className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2.5 shadow-sm">
                    <span className="inline-flex h-2.5 w-2.5 rounded-full bg-brand-500" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
                <p className="text-base font-semibold text-slate-900">Need help building the image?</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Provide your source or artifact with documented build instructions. Build and pipeline assistance can be scoped separately.
                </p>
              </div>

              <div className="mt-8">
                <a
                  href="#workload"
                  className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
                >
                  View Workload Requirements
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WorkloadAssessment />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.26em] text-brand-600">WE OPERATE THE PLATFORM</p>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-4xl">
                Your application stays yours. The production infrastructure becomes our job.
              </h2>

              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                  <p className="text-base font-semibold text-slate-900">SMEsCloud handles</p>
                  <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-600">
                    {handledResponsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-2 w-2 rounded-full bg-brand-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-base font-semibold text-slate-900">You handle</p>
                  <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-600">
                    {customerResponsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-2 w-2 rounded-full bg-slate-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-5">
                <p className="text-base font-semibold text-slate-900">Optional</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Build assistance, CI/CD implementation, SSO integration and complex migrations can be scoped separately.
                </p>
              </div>
            </div>

            <ResponsibilityDiagram />
          </div>
        </div>
      </section>

      <section className="pb-20 pt-6 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2.5rem] border border-brand-100 bg-[linear-gradient(135deg,_#edf7ff_0%,_#f8fbff_100%)] p-8 text-center shadow-[0_24px_80px_rgba(59,130,246,0.08)] sm:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.26em] text-brand-600">READY FOR PRODUCTION?</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-4xl lg:text-5xl">
              Bring the application. Leave the production plumbing to us.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              Tell us how your workload runs. We review the architecture, resources and implementation effort, then provide a clear deployment scope and monthly estimate before anything is provisioned.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#workload-submit"
                className="inline-flex items-center justify-center rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
              >
                Submit Workload Requirements
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
              >
                Request Build Assistance
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
