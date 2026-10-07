import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsLayout } from '../../components/guides/docs-layout';
import { GuideBreadcrumbs } from '../../components/guides/guide-breadcrumbs';
import { siteConfig } from '../../config/site';

export const metadata: Metadata = {
  title: 'Guides | SMEsCloud',
  description: 'Step-by-step guidance for setting up, accessing and operating your SMEsCloud services.',
  alternates: {
    canonical: `${siteConfig.url}/guides`
  }
};

const options = [
  {
    title: 'Managed Business Applications',
    description: 'Set up and operate managed Dolibarr ERP, EspoCRM and Twenty CRM services.',
    href: '/guides/managed-business-applications'
  },
  {
    title: 'Managed Application Hosting',
    description: 'Prepare, deploy and operate your hosted application with SMEsCloud.',
    href: '/guides/managed-application-hosting'
  },
  {
    title: 'Managed Kubernetes Namespaces',
    description: 'Choose direct Kubernetes access or managed GitOps for your namespace.',
    href: '/guides/managed-kubernetes-namespaces'
  }
];

export default function GuidesPage() {
  return (
    <DocsLayout>
      <div className="max-w-[880px]">
        <GuideBreadcrumbs items={[{ label: 'Guides' }]} />
        <header className="mt-6 border-b border-slate-200 pb-8">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">Guides</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            Step-by-step guidance for setting up, accessing and operating your SMEsCloud services.
          </p>
        </header>

        <div className="mt-8 grid gap-3">
          {options.map((option) => (
            <Link
              key={option.href}
              href={option.href}
              prefetch={false}
              className="rounded-lg border border-slate-200 bg-white p-5 transition hover:border-brand-200 hover:bg-brand-50/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <span className="block text-base font-semibold text-slate-950">{option.title}</span>
              <span className="mt-1 block text-sm leading-6 text-slate-600">{option.description}</span>
            </Link>
          ))}
        </div>
      </div>
    </DocsLayout>
  );
}
