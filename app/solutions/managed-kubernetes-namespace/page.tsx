import type { Metadata } from 'next';
import Image from 'next/image';
import { NamespaceRequestForm } from '../../../components/solutions/namespace-request-form';
import { siteConfig } from '../../../config/site';

export const metadata: Metadata = {
  title: 'Managed Kubernetes Namespace | SMEsCloud',
  description: 'Get isolated Kubernetes resources with defined capacity, secure access and managed cluster operations without running the underlying cluster.',
  alternates: { canonical: `${siteConfig.url}/solutions/managed-kubernetes-namespace` },
  openGraph: {
    title: 'Managed Kubernetes Namespace | SMEsCloud',
    description: 'Get isolated Kubernetes resources with defined capacity, secure access and managed cluster operations without running the underlying cluster.',
    url: `${siteConfig.url}/solutions/managed-kubernetes-namespace`
  }
};

const customerControls = [
  'Application workloads',
  'Container images',
  'Services and Ingress resources',
  'DNS records',
  'Application secrets',
  'Application configuration',
  'Application logs',
  'Application data'
];

const smescloudControls = [
  'Kubernetes cluster',
  'Namespace provisioning',
  'Resource quotas and limits',
  'Namespace access controls',
  'Baseline network policies',
  'Persistent storage provisioning',
  'Platform monitoring',
  'Cluster upgrades and maintenance',
  'Supported HTTPS certificate issuance',
  'Workload availability alerts'
];

function NamespaceHeroVisual() {
  return (
    <Image
      src="/illustrations/smescloud_mkn_hero_illustration.svg"
      alt="Managed Kubernetes namespace with customer workloads and platform-managed cluster resources"
      width={1536}
      height={1024}
      sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 48px), 624px"
      priority
      fetchPriority="high"
      className="h-auto w-full"
    />
  );
}

function ResourceIcon({ type }: { type: 'cpu' | 'memory' | 'storage' }) {
  if (type === 'cpu') {
    return (
      <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="6.5" y="6.5" width="11" height="11" rx="1.5" />
        <path d="M9.5 9.5h5v5h-5zM9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3" />
      </svg>
    );
  }

  if (type === 'memory') {
    return (
      <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="4" y="7" width="16" height="10" rx="1.5" />
        <path d="M7.5 10h3v4h-3zM13.5 10h3v4h-3zM7 4v3M12 4v3M17 4v3M7 17v3M12 17v3M17 17v3" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </svg>
  );
}

function RequirementIcon({ type }: { type: 'storage' | 'workloads' | 'domain' | 'backup' | 'alerts' }) {
  const paths = {
    storage: <><ellipse cx="12" cy="6" rx="6.5" ry="2.5" /><path d="M5.5 6v5c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5V6M5.5 11v5c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5v-5" /></>,
    workloads: <><circle cx="12" cy="5" r="2" /><circle cx="5" cy="15" r="2" /><circle cx="19" cy="15" r="2" /><path d="m10.5 6.5-4 7M13.5 6.5l4 7M7 15h10" /></>,
    domain: <><circle cx="12" cy="12" r="8" /><path d="M4.5 12h15M12 4c2 2.2 3 4.9 3 8s-1 5.8-3 8c-2-2.2-3-4.9-3-8s1-5.8 3-8Z" /></>,
    backup: <><path d="M6 17.5A4.5 4.5 0 1 1 7.8 9a5.2 5.2 0 0 1 9.9 1.8A3.6 3.6 0 0 1 18 17.5H6Z" /><path d="M12 10v6M9.8 13.8 12 16l2.2-2.2" /></>,
    alerts: <><path d="M7 17h10l-1.4-2.3V10a3.6 3.6 0 0 0-7.2 0v4.7L7 17Z" /><path d="M10 20h4" /></>
  };

  return <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">{paths[type]}</svg>;
}

function ResponsibilityBoundary() {
  return (
    <div className="rounded-2xl border border-brand-200 bg-white p-4 shadow-[0_20px_60px_rgba(37,99,235,0.08)] sm:p-5">
      <div className="rounded-xl border border-brand-100 bg-brand-50/40 p-3 sm:p-4">
        <div className="flex items-center justify-center gap-3 py-2 text-sm font-semibold text-slate-800">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-xl text-white">⌘</span>
          SMEsCloud Kubernetes Cluster
        </div>

        <div className="mt-4 rounded-2xl border border-brand-100 bg-white p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-xl text-brand-600">♟</span>
            <div>
              <p className="text-sm font-semibold uppercase text-slate-800">Customer workloads</p>
              <p className="mt-1 text-xs text-slate-500">You run your applications in your namespace.</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {['API', 'Web', 'Worker'].map((item) => (
              <div key={item} className="flex h-12 items-center justify-center gap-2 rounded-xl border border-brand-100 bg-brand-50/60 text-xs font-semibold text-slate-800">
                <span className="text-base text-brand-600">◆</span>{item}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 py-3 text-brand-600">
          <span className="text-3xl leading-none">↓</span>
          <span className="max-w-[150px] text-xs italic leading-5 text-slate-500">Your workloads run on our managed platform</span>
        </div>

        <div className="rounded-2xl border border-brand-200 bg-brand-100/50 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-brand-600">▤</span>
            <div>
              <p className="text-sm font-semibold uppercase text-slate-800">Platform controls</p>
              <p className="mt-1 text-xs text-slate-500">SMEsCloud operates and manages the platform.</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {['Quotas', 'Ingress', 'Storage', 'Monitoring'].map((item) => (
              <div key={item} className="flex h-14 flex-col items-center justify-center gap-1 rounded-xl border border-brand-200 bg-white text-[11px] font-semibold text-slate-800">
                <span className="text-base text-brand-600">◆</span>{item}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center gap-2 pt-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
        <span>▣</span> Secure <span>•</span> Scalable <span>•</span> Highly available
      </div>
    </div>
  );
}

export default function ManagedKubernetesNamespacePage() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(202,138,4,0.08),_transparent_40%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.26em] text-brand-600">MANAGED KUBERNETES NAMESPACE</p>
              <h1 className="mt-5 text-4xl font-semibold tracking-[-0.06em] text-slate-900 sm:text-5xl lg:text-5xl lg:leading-[1]">
                Your Kubernetes space<br />
                We run the cluster behind it
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                Get namespace-scoped Kubernetes resources with defined CPU, memory and storage capacity, without managing the cluster itself.
              </p>
              <p className="mt-3 max-w-xl text-lg leading-8 text-slate-600">
                Choose direct Kubernetes access or a GitOps workflow.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#configure" className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50">
                  Configure Your Namespace
                </a>
                <a href="#access" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50">
                  Compare Access Modes
                </a>
              </div>
            </div>

            <NamespaceHeroVisual />
          </div>
        </div>
      </section>

      <section id="access" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">YOUR ACCESS, YOUR WORKFLOW</p>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.05em] text-slate-900 sm:text-5xl">Work directly with Kubernetes or deploy through Git.</h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">Same cluster. Two ways to operate. You choose what fits your team.</p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-brand-300 bg-brand-50/30 p-4 shadow-[0_16px_40px_rgba(37,99,235,0.08)] sm:p-5">
              <div className="flex items-center gap-3 px-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-2xl text-white">⌘</span>
                <div><h3 className="text-2xl font-bold tracking-[-0.04em] text-slate-900">DIRECT KUBERNETES ACCESS</h3><p className="mt-1 text-xs text-brand-700">Use kubectl from your local machine to access a Kubernetes namespace directly.</p></div>
              </div>
              <div className="mt-4 rounded-xl border border-brand-200 bg-white/80 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand-600">KUBECTL</p>
                <div className="mt-3 grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
                  <div className="text-center"><div className="mx-auto flex h-14 w-20 items-center justify-center rounded border-2 border-slate-700 bg-slate-800 text-xl text-white">&gt;_</div><p className="mt-2 text-xs font-semibold text-slate-900">Your local machine</p><p className="text-[11px] text-slate-600">(kubectl)</p></div>
                  <span className="hidden text-xl text-brand-600 sm:block">⟶</span>
                  <div className="text-center"><div className="mx-auto flex h-14 w-20 items-center justify-center rounded-xl bg-brand-100 text-3xl text-brand-600">♙</div><p className="mt-2 text-xs font-semibold text-slate-900">local</p><p className="text-[11px] text-slate-600">local access</p></div>
                  <span className="hidden text-xl text-brand-600 sm:block">⟶</span>
                  <div className="text-center"><div className="mx-auto flex h-14 w-20 items-center justify-center rounded-xl border border-dashed border-brand-400 bg-white text-2xl text-brand-600">⌘</div><p className="mt-2 text-xs font-semibold text-slate-900">namespace</p><p className="text-[11px] text-slate-600">direct namespace access</p></div>
                </div>
              </div>
              <div className="mt-3 rounded-xl border border-brand-200 bg-white/80 p-4">
                <p className="text-sm font-bold text-slate-900">WORKLOADS</p><p className="mt-1 text-[11px] text-slate-500">Examples of workloads inside the namespace.</p>
                <div className="mt-3 space-y-1.5">{['API', 'Worker', 'DB', 'Queue', 'Cache', 'Cron Jobs', 'Background Jobs'].map((item, index) => <div key={item} className="flex items-center gap-3 rounded-md border border-brand-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"><span className="text-brand-600">{['◈', '⚙', '▤', '◈', '◇', '◷', '▷'][index]}</span>{item}</div>)}</div>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-300 bg-emerald-50/30 p-4 shadow-[0_16px_40px_rgba(16,185,129,0.08)] sm:p-5">
              <div className="flex items-center gap-3 px-2"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-2xl text-white">⌘</span><div><h3 className="text-2xl font-bold tracking-[-0.04em] text-slate-900">MANAGED GITOPS</h3><p className="mt-1 text-xs text-emerald-700">Connect an approved Git repository and manage deployments through Git.</p></div></div>
              <div className="mt-4 rounded-xl border border-emerald-200 bg-white/80 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand-600">GIT</p>
                <div className="mt-3 grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
                  <div className="text-center"><div className="mx-auto flex h-12 w-28 items-center justify-center gap-2 rounded-full border border-brand-200 bg-white text-xl text-brand-600">&lt;/&gt;</div><p className="mt-2 text-xs font-semibold text-slate-800">repo</p></div><span className="hidden text-xl text-brand-600 sm:block">⟶</span>
                  <div className="text-center"><div className="mx-auto flex h-12 w-28 items-center justify-center gap-2 rounded-full border border-brand-200 bg-white text-xl text-orange-500">◉</div><p className="mt-2 text-xs font-semibold text-slate-800">Argo CD</p></div><span className="hidden text-xl text-brand-600 sm:block">⟶</span>
                  <div className="text-center"><div className="mx-auto flex h-12 w-28 items-center justify-center gap-2 rounded-full border border-brand-200 bg-white text-xl text-brand-600">⌘</div><p className="mt-2 text-xs font-semibold text-slate-800">namespace</p></div>
                </div>
                <p className="mt-4 text-center text-[11px] text-slate-600">Code changes flow from repository → Argo CD → Kubernetes namespace</p>
              </div>
              <div className="mt-3 rounded-xl border border-emerald-200 bg-white/80 p-4"><p className="text-sm font-bold text-slate-900">WORKFLOW</p><div className="mt-3 space-y-2">{[['1', 'Commit changes', '⌘'], ['2', 'GitOps sync', '⟳'], ['3', 'Deployment validation', '◆']].map(([number, label, icon]) => <div key={number} className="flex items-center gap-3 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-white">{number}</span><span className="text-lg text-brand-600">{icon}</span>{label}</div>)}</div></div>
            </div>
          </div>

          <div className="mt-4 grid divide-y divide-brand-200 rounded-xl bg-brand-50/70 sm:grid-cols-3 sm:divide-x sm:divide-y-0">{[['⚙', 'Flexible', 'Work the way your team prefers.'], ['◆', 'Secure', 'Namespace isolation and guardrails.'], ['▮', 'Consistent', 'Reliable, repeatable deployments.']].map(([icon, title, description]) => <div key={title} className="flex items-center gap-4 px-5 py-4 sm:px-8"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-100 text-2xl text-brand-600">{icon}</span><div><p className="text-sm font-semibold text-slate-900">{title}</p><p className="mt-1 text-xs text-slate-600">{description}</p></div></div>)}</div>
        </div>
      </section>

      <section id="configure" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
            <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.26em] text-brand-600">START WITH WHAT YOU NEED</p>
            <h2 className="mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.05em] text-slate-900 sm:text-5xl">
              Tell us the capacity. We provision the namespace.
            </h2>

            <div className="mt-7 space-y-3">
              {[
                { type: 'cpu' as const, value: '1 vCPU', detail: 'Compute' },
                { type: 'memory' as const, value: '2 GB Memory', detail: 'Guaranteed' },
                { type: 'storage' as const, value: '20 GB Persistent Storage', detail: 'High performance SSD' }
              ].map((resource) => (
                <div key={resource.value} className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brand-100 bg-brand-50 text-brand-600 shadow-sm">
                    <ResourceIcon type={resource.type} />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-slate-900">{resource.value}</p>
                    <p className="mt-0.5 text-sm text-slate-600">{resource.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-7 max-w-md text-sm leading-7 text-slate-600">
              Need more later? Request a resource upgrade without rebuilding your environment.
            </p>

            <p className="mt-6 text-sm font-semibold text-slate-900">You can also specify:</p>

            <ul className="mt-3 grid max-w-2xl gap-2 sm:grid-cols-2">
              {[
                ['storage', 'Persistent volume requirements'],
                ['workloads', 'Public and internal workloads'],
                ['domain', 'Domain and ingress requirements'],
                ['backup', 'Backup requirements'],
                ['alerts', 'Availability alerts']
              ].map(([type, item]) => (
                <li key={item}>
                  <a href="#namespace-request" className="flex min-h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 shadow-sm transition hover:border-brand-200 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
                    <span className="text-brand-600"><RequirementIcon type={type as 'storage' | 'workloads' | 'domain' | 'backup' | 'alerts'} /></span>
                    <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <a href="#namespace-request" className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">
                <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m4 16 5-5 3 3 7-7" /><path d="M14 7h5v5" /><path d="m4 20 3-3" /></svg>
                Build Your Resource Request
              </a>
            </div>

          </div>
          <NamespaceRequestForm />
        </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
            <ResponsibilityBoundary />

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.26em] text-brand-600">YOU RUN THE WORKLOADS</p>
              <h2 className="mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.05em] text-slate-900 sm:text-5xl">
                Your namespace is yours. The cluster stays ours.
              </h2>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-xl text-brand-600">♙</span>
                    <p className="text-base font-semibold text-slate-900">You manage</p>
                  </div>
                  <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-600">
                    {customerControls.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-xl text-brand-600">⚙</span>
                    <p className="text-base font-semibold text-slate-900">SMEsCloud manages</p>
                  </div>
                  <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-600">
                    {smescloudControls.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-4 rounded-2xl border border-brand-100 bg-brand-50/50 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xl text-brand-600">♢</span>
                <div>
                  <p className="text-base font-semibold text-slate-900">Optional protection</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                  Backups are available for selected persistent workloads based on retention and storage requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 pt-6 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2.5rem] border border-brand-100 bg-[linear-gradient(135deg,_#edf7ff_0%,_#f8fbff_100%)] p-8 text-center shadow-[0_24px_80px_rgba(59,130,246,0.08)] sm:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.26em] text-brand-600">READY FOR YOUR NAMESPACE?</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-4xl lg:text-5xl">
              Tell us the resources. We prepare the boundary.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              Choose your CPU, memory, storage and access model. Add any persistent storage, backup or HTTPS requirements, and we will provision the namespace for you.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#namespace-request" className="inline-flex items-center justify-center rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50">
                Configure Your Namespace
              </a>
              <a href="/contact" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50">
                Request a Custom Resource Plan
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
