import type { Metadata } from 'next';
import Image from 'next/image';
import { WorkloadAssessment } from '../../../components/solutions/workload-assessment';
import { siteConfig } from '../../../config/site';

export const metadata: Metadata = {
  title: 'Managed Application Hosting | SMEsCloud',
  description: 'Bring your Helm chart or container images. SMEsCloud handles compatible application deployment, Kubernetes infrastructure, networking, monitoring and platform operations.',
  alternates: { canonical: `${siteConfig.url}/solutions/managed-application-hosting` },
  openGraph: {
    title: 'Managed Application Hosting | SMEsCloud',
    description: 'Bring your Helm chart or container images. SMEsCloud handles compatible application deployment, Kubernetes infrastructure, networking, monitoring and platform operations.',
    url: `${siteConfig.url}/solutions/managed-application-hosting`
  }
};

const appRequirements = [
  'Application name and description',
  'Helm chart or container-image path',
  'Artifact reference when available',
  'Application environment',
  'Continuous services and one-time Jobs',
  'Application instance counts',
  'vCPU and RAM per instance',
  'Aggregate logical persistent SSD'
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
  'Application-level configuration',
  'Business logic',
  'Integrations',
  'Migrations and data/schema changes',
  'End-user support unless separately contracted'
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
                <span className="block">Bring your Helm chart or container images.</span>
                <span className="block">We operate the compatible platform.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                Bring your Helm chart or container images. SMEsCloud handles compatible application deployment, Kubernetes infrastructure, networking, monitoring and platform operations.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#workload"
                  className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
                >
                  Configure Resources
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
                Two deployment paths, one managed service.
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                Supply a Helm chart reference or list the components that make up your application. You only need to describe the resources; SMEsCloud designs the Kubernetes networking, secrets, health checks and deployment structure after approval.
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
                <p className="text-base font-semibold text-slate-900">Review comes before deployment</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  We do not execute charts, pull untrusted images or change a Kubernetes cluster when this form is submitted. Accepted workloads are scoped, quoted and onboarded through a reviewed provisioning process.
                </p>
              </div>

              <div className="mt-8">
                <a
                  href="#workload"
                  className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
                >
                  Open Resource Calculator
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
                <p className="text-base font-semibold text-slate-900">Namespace visibility after onboarding</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  SMEsCloud provides read-only Headlamp access to authorized MAH customer namespaces after onboarding. Access is provisioned with reviewed RBAC and is never granted automatically from website form values.
                </p>
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-600">
                Helm charts and images must pass security and compatibility assessment. Build assistance, CI/CD implementation, application support, SSO integration and complex migrations can be scoped separately.
              </p>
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
              Describe the application and its CPU, RAM and logical storage requirements. We show an illustrative resource subtotal, then review compatibility, capacity and implementation scope before anything is provisioned.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#workload-submit"
                className="inline-flex items-center justify-center rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
              >
                Request a Resource Quotation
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
