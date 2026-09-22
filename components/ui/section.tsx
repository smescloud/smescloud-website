import { type PropsWithChildren } from 'react';
import clsx from 'clsx';

export function Section({ className, children, id }: PropsWithChildren<{ className?: string; id?: string }>) {
  return (
    <section id={id} className={clsx('py-16 px-4 sm:px-6 lg:px-8', className)}>
      {children}
    </section>
  );
}
