import Link from 'next/link';
import Image from 'next/image';

type SolutionCardProps = {
  title: string;
  description: string;
  question: string;
  microLabel: string;
  href: string;
  cta: string;
  illustration: string;
  illustrationAlt: string;
};

export function SolutionCard({ title, description, question, microLabel, href, cta, illustration, illustrationAlt }: SolutionCardProps) {
  return (
    <Link
      href={href}
      prefetch={false}
      className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_65px_rgba(15,23,42,0.13)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 sm:p-8"
    >
      <div className="mb-7 flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-surface-50 p-4 sm:h-44">
        <Image
          src={illustration}
          alt={illustrationAlt}
          width={640}
          height={480}
          sizes="(max-width: 639px) calc(100vw - 80px), (max-width: 1023px) 45vw, 320px"
          className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-600">{question}</p>
        <h3 className="mt-4 text-[1.55rem] font-semibold leading-tight text-slate-900">{title}</h3>
        <p className="mt-4 text-sm leading-7 text-slate-600">{description}</p>
        <div className="mt-auto pt-5">
          <p className="text-sm font-medium text-slate-900">{microLabel}</p>
          <span className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition group-hover:bg-brand-700">
            {cta}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
