import Link from 'next/link';
import Image from 'next/image';
import { FileCheck2, GitBranch, Headphones, Layers, UsersRound, type LucideIcon } from 'lucide-react';
import { Section } from '../components/ui/section';
import { SolutionCard } from '../components/solutions/solution-card';
import { solutions } from '../data/solutions';

type ValueCard = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  hover: string;
};

const valueCards: ValueCard[] = [
  {
    title: 'Predictable plans',
    description: 'Defined infrastructure capacity and service scope are combined into a clear monthly plan.',
    icon: FileCheck2,
    accent: 'border-violet-200 bg-violet-50 text-violet-600',
    hover: 'hover:border-violet-300 hover:bg-violet-50/50'
  },
  {
    title: 'One accountable operating layer',
    description: 'SMEsCloud handles deployment infrastructure, HTTPS, monitoring, storage integration and platform operations.',
    icon: Layers,
    accent: 'border-emerald-200 bg-emerald-50 text-emerald-600',
    hover: 'hover:border-emerald-300 hover:bg-emerald-50/50'
  },
  {
    title: 'Built for smaller teams',
    description: 'Designed for businesses, agencies and developers that need production discipline without building an internal cloud operations team.',
    icon: UsersRound,
    accent: 'border-orange-200 bg-orange-50 text-orange-600',
    hover: 'hover:border-orange-300 hover:bg-orange-50/50'
  },
  {
    title: 'Clear service boundaries',
    description: 'Every plan explains what SMEsCloud manages, what the customer manages and what requires additional agreement.',
    icon: GitBranch,
    accent: 'border-sky-200 bg-sky-50 text-sky-600',
    hover: 'hover:border-sky-300 hover:bg-sky-50/50'
  },
  {
    title: 'Practical human support',
    description: 'Customers can discuss their application and operational requirements with someone who understands the platform.',
    icon: Headphones,
    accent: 'border-indigo-200 bg-indigo-50 text-indigo-600',
    hover: 'hover:border-indigo-300 hover:bg-indigo-50/50'
  }
];

export default function HomePage() {
  return (
    <>
      <section className="overflow-hidden bg-white py-4 sm:py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center gap-2 text-center">
            <p className="my-0 text-[14px] font-semibold uppercase tracking-[0.26em] text-brand-600 leading-none sm:text-[15px]">
              Managed application infrastructure for small teams
            </p>
            <div className="space-y-2">
              <h1 className="mx-auto max-w-[1200px] text-[2.2rem] font-semibold leading-[0.82] tracking-[-0.07em] text-slate-900 sm:text-[3.2rem] lg:text-[5.5rem] lg:leading-[0.8]">
                <span className="block pb-3">Run your applications.</span>
                <span className="block pt-6">Not your cloud infrastructure.</span>
              </h1>
              <p className="block pt-6 mx-auto max-w-4xl text-[1.1rem] leading-7 text-slate-600 sm:text-[1.25rem] sm:leading-8">
                SMEsCloud deploys, secures and operates business applications and custom workloads on predictable, professionally managed infrastructure.
              </p>
            </div>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/contact" prefetch={false} className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">
                Request a Deployment Review
              </Link>
              <a href="#solutions" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">
                Explore Hosting Options
              </a>
            </div>
            <div className="relative isolate mt-4 w-full overflow-hidden p-0 sm:p-0">
              <Image
                src="/illustrations/smescloud-integrations-diagram.svg"
                alt="Architecture diagram showing integrations and managed operations"
                width={720}
                height={560}
                priority
                fetchPriority="high"
                sizes="(max-width: 1023px) calc(100vw - 32px), 50vw"
                className="mx-auto max-h-[620px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <Section className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">THE REAL CHALLENGE</p>
            <h2 className="text-[2.2rem] font-semibold tracking-[-0.04em] text-slate-900 sm:text-[2.8rem] sm:leading-[1.05]">
              Running what you need shouldn&apos;t mean managing everything behind it.
            </h2>
            <div className="space-y-4 text-[1.08rem] leading-8 text-slate-600 sm:text-[1.2rem]">
              <p>
                Whether you need business software, a home for your application, or Kubernetes resources, getting it running reliably means dealing with infrastructure, security, networking, storage, monitoring, backups and ongoing operations, often with costs that are difficult to predict.
              </p>
            </div>
          </div>
          <div className="p-0">
            <Image
              src="/illustrations/one-need-many-things-behind-it.svg"
              alt="Illustration showing how customer needs map to infrastructure, security, networking, storage, monitoring, backup and operations"
              width={1448}
              height={1086}
              className="mx-auto w-full h-auto"
            />
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">WHY SMESCLOUD</p>
          <h2 className="mt-4 text-[2.3rem] font-semibold tracking-[-0.04em] text-slate-900 sm:text-[4.2rem] sm:leading-[0.95]">
            A simpler way to run what your team needs
          </h2>
          <p className="mx-auto mt-6 max-w-4xl text-[1.08rem] leading-8 text-slate-600 sm:text-[1.2rem] sm:leading-9">
            Whether you need business software, a managed home for your application, or controlled Kubernetes resources, SMEsCloud combines predictable plans, clear responsibilities and ongoing operational support in one managed platform experience.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {valueCards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className={`group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-soft motion-safe:transition-[transform,box-shadow,border-color,background-color] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(15,23,42,0.12)] ${card.hover}`}
              >
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${card.accent}`}>
                  <Icon aria-hidden="true" className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-lg font-semibold leading-6 text-slate-900 group-hover:text-slate-950">{card.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-700 group-hover:text-slate-800">{card.description}</p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex items-center justify-center">
            <Image
              src="/illustrations/understand-prepare-operate-transparent.webp"
              alt="Understand, Prepare, Operate process illustration"
              width={1122}
              height={1402}
              sizes="(max-width: 1023px) calc(100vw - 64px), 544px"
              className="h-auto w-full"
            />
          </div>
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">HOW IT WORKS</p>
            <h2 className="text-[2.2rem] font-semibold tracking-[-0.04em] text-slate-900 sm:text-[2.8rem] sm:leading-[1.05]">
              Tell us what you need. We make it ready to run.
            </h2>
            <p className="text-[1.08rem] leading-8 text-slate-600 sm:text-[1.2rem]">
              Whether it is business software, an application environment, or Kubernetes resources, the process stays simple.
            </p>
            <div className="space-y-8 text-[1.08rem] leading-8 text-slate-600 sm:text-[1.2rem]">
              {[
                {
                  title: 'Understand',
                  subtitle: 'Tell us what you need.',
                  description: 'We understand what you want to run, who will use it, the resources you need, and the level of support that makes sense for you.'
                },
                {
                  title: 'Prepare',
                  subtitle: 'We set up the right environment.',
                  description: 'We configure the required resources, access, domains, security and supporting services, then make sure everything is ready for you to use.'
                },
                {
                  title: 'Operate',
                  subtitle: 'We take care of what runs behind it.',
                  description: 'We monitor and maintain the platform, handle agreed operational work, and support changes as your requirements evolve.'
                }
              ].map((item) => (
                <div key={item.title} className="space-y-3">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{item.title}</p>
                    <p className="text-sm text-slate-600">{item.subtitle}</p>
                  </div>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div className="text-left">
              <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-brand-600 sm:text-[13px]">OPERATIONAL CLARITY</p>

              <h2 className="mt-4 max-w-[780px] text-[1.8rem] font-semibold tracking-[-0.07em] text-slate-900 sm:text-[2.2rem] sm:leading-[0.95] lg:text-[3rem] lg:leading-[0.9]">
                No black boxes. No vague promises.
              </h2>

              <p className="mt-5 max-w-[980px] text-[0.95rem] leading-7 text-slate-600 sm:text-[1.08rem] sm:leading-[1.6]">
                Before anything runs on SMEsCloud, you know what resources are allocated, what we operate, what remains your responsibility, and how your environment is protected.
              </p>

              <div className="mt-8 space-y-5">
                <p className="text-[1.05rem] font-semibold text-slate-900 sm:text-[1.2rem]">Clear from day one</p>

                <div className="space-y-5">
                  <div>
                    <p className="text-[0.95rem] font-semibold text-slate-900 sm:text-[1.05rem]">Know what you pay for</p>
                    <p className="mt-1 max-w-[620px] text-[0.9rem] leading-6 text-slate-600 sm:text-[0.98rem] sm:leading-[1.7]">
                      Defined resources and an agreed monthly plan, without unpredictable usage charges inside the selected service.
                    </p>
                  </div>

                  <div>
                    <p className="text-[0.95rem] font-semibold text-slate-900 sm:text-[1.05rem]">Know who handles what</p>
                    <p className="mt-1 max-w-[620px] text-[0.9rem] leading-6 text-slate-600 sm:text-[0.98rem] sm:leading-[1.7]">
                      Every solution has clear responsibility boundaries between you and SMEsCloud.
                    </p>
                  </div>

                  <div>
                    <p className="text-[0.95rem] font-semibold text-slate-900 sm:text-[1.05rem]">Know how it is protected</p>
                    <p className="mt-1 max-w-[620px] text-[0.9rem] leading-6 text-slate-600 sm:text-[0.98rem] sm:leading-[1.7]">
                      Access, HTTPS, monitoring and recovery are handled according to the service and protection plan you choose.
                    </p>
                  </div>

                  <div>
                    <p className="text-[0.95rem] font-semibold text-slate-900 sm:text-[1.05rem]">Know where it runs</p>
                    <p className="mt-1 max-w-[620px] text-[0.9rem] leading-6 text-slate-600 sm:text-[0.98rem] sm:leading-[1.7]">
                      Deployment location and infrastructure requirements are agreed before we provision your environment.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <Image
                src="/illustrations/smescloud_opsclarity_trust.webp"
                alt="Operational clarity diagram showing resources, responsibilities, protection and deployment location"
                width={1024}
                height={1536}
                sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 48px), 520px"
                className="h-auto w-full max-w-[520px]"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section id="solutions">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">CHOOSE YOUR SOLUTION</p>
          <h2 className="mt-4 text-[2.2rem] font-semibold tracking-[-0.04em] text-slate-900 sm:text-[2.8rem] sm:leading-[1.05]">
            Choose the operating model that fits your team
          </h2>
        </div>
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {solutions.map((solution) => (
            <SolutionCard key={solution.id} {...solution} />
          ))}
        </div>
        <div className="mx-auto mt-14 max-w-3xl rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">Not sure which solution fits?</p>
          <h2 className="mt-4 text-[1.9rem] font-semibold leading-tight text-slate-900">Tell us what you need to run and we will recommend the most suitable operating model.</h2>
          <Link href="/contact" prefetch={false} className="mt-8 inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-[0.95rem] font-semibold text-white transition hover:bg-brand-700">
            Request a Deployment Review
          </Link>
        </div>
      </Section>
    </>
  );
}
