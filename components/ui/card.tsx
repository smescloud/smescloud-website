import { type PropsWithChildren } from 'react';
import clsx from 'clsx';

export function Card({ className, children }: PropsWithChildren<{ className?: string }>) {
  return <div className={clsx('rounded-3xl border border-slate-200 bg-white p-6 shadow-soft', className)}>{children}</div>;
}
