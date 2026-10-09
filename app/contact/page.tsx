import type { Metadata } from 'next';
import Image from 'next/image';
import { Headphones, Rocket, Settings2, type LucideIcon } from 'lucide-react';
import { ContactForm } from '../../components/forms/contact-form';
import { siteConfig } from '../../config/site';

export const metadata: Metadata = {
  title: 'Contact SMEsCloud | Talk to Our Team',
  description: 'Tell SMEsCloud about your application, infrastructure or hosting requirements and we will help you identify the right next step.',
  alternates: { canonical: `${siteConfig.url}/contact` },
  openGraph: {
    title: 'Contact SMEsCloud | Talk to Our Team',
    description: 'Tell SMEsCloud about your application, infrastructure or hosting requirements and we will help you identify the right next step.',
    url: `${siteConfig.url}/contact`
  }
};

const processItems: [LucideIcon, string, string, string][] = [
  [Headphones, 'We listen', 'Understand your goals and requirements', 'bg-brand-100 text-brand-600'],
  [Settings2, 'We advise', 'Recommend the right solution', 'bg-emerald-100 text-emerald-600'],
  [Rocket, 'We move forward', 'Help you get started quickly', 'bg-orange-100 text-orange-600']
];

export default function ContactPage() {
  return (
    <div className="relative isolate overflow-x-hidden bg-slate-50 py-10 sm:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(96,165,250,0.14),_transparent_35%)]" />
      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:px-8">
        <div className="py-4 lg:self-start lg:py-0">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-teal-600">CONTACT US</p>
            <h1 className="mt-4 max-w-sm text-4xl font-semibold leading-[1.08] tracking-[-0.06em] text-slate-900 sm:text-5xl">
              Let&apos;s build<br />something great<br />together
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-600">
              Tell us about your application, requirements and questions. We will review your request and get back to you with the best next steps.
            </p>

            <div className="mt-8 space-y-5">
              {processItems.map(([Icon, title, description, tone]) => (
                <div key={title} className="flex items-center gap-4">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${tone}`}><Icon className="h-5 w-5" strokeWidth={1.8} /></span>
                  <div><p className="text-sm font-semibold text-slate-900">{title}</p><p className="mt-1 text-xs text-slate-500">{description}</p></div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-6 w-full">
            <p className="absolute right-1 top-2 z-10 rounded-2xl border border-brand-200 bg-white/95 px-4 py-2.5 text-sm font-semibold text-brand-700 shadow-soft backdrop-blur-sm">
              Need any Help ??
              <span aria-hidden="true" className="absolute -bottom-2 right-8 h-4 w-4 rotate-45 border-b border-r border-brand-200 bg-white" />
            </p>
            <Image
              src="/illustrations/contact-reception-welcome.webp"
              alt="SMEsCloud representative welcoming customers at a reception desk"
              width={1200}
              height={800}
              sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 48px), 437px"
              priority
              fetchPriority="high"
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-[0_20px_60px_rgba(15,23,42,0.09)] sm:p-7">
          <h2 className="text-2xl font-semibold tracking-[-0.04em] text-slate-900">Send us a message</h2>
          <p className="mt-1 text-sm text-slate-500">Fill in the details below and we&apos;ll get back to you soon.</p>
          <div className="mt-6"><ContactForm /></div>
        </div>
      </div>
    </div>
  );
}
