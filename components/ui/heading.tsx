import { type PropsWithChildren } from 'react';

export function Eyebrow({ children }: PropsWithChildren<{ children: React.ReactNode }>) {
  return <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">{children}</p>;
}

export function SectionHeading({ children }: PropsWithChildren<{ children: React.ReactNode }>) {
  return <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{children}</h2>;
}
