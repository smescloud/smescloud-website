'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { navigation } from '../../config/navigation';

const DROPDOWN_CLOSE_DELAY_MS = 500;

function NavDropdown({ item }: { item: { title: string; items: { title: string; href: string }[] } }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = () => {
    clearCloseTimer();
    setOpen(true);
  };

  // Delay closing so the pointer can travel from trigger to menu; re-entering
  // the combined interaction area cancels the pending close.
  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpen(false), DROPDOWN_CLOSE_DELAY_MS);
  };

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  // Clean up any pending close timer on unmount.
  useEffect(() => () => clearCloseTimer(), []);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((current) => !current)}
        onFocus={openMenu}
        className="text-lg font-semibold text-slate-700 transition hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
      >
        {item.title}
      </button>
      {/* pt-2 bridges the gap so there is no dead hover zone between trigger and menu. */}
      <div
        className={`absolute left-0 top-full w-64 pt-2 ${open ? 'block' : 'hidden'}`}
      >
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-soft">
          {item.items.map((sub) => (
            <Link
              key={sub.title}
              href={sub.href}
              prefetch={false}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-50"
            >
              {sub.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-slate-200 bg-white sticky top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center text-slate-900">
          <Image
            src="/brand/smescloud-logo-256.webp"
            alt="SMEsCloud logo"
            width={78}
            height={78}
            className="h-14 w-14 shrink-0 object-contain sm:h-[78px] sm:w-[78px]"
            style={{ marginRight: '-4px' }}
          />
          <div className="flex flex-col justify-center leading-none">
            <span className="text-[26px] font-black leading-[0.8] tracking-[-0.08em] text-slate-900 sm:text-[34px]" style={{ letterSpacing: '-0.02em' }}>
              S<span style={{ marginRight: '0.04em' }}>M</span>E<span style={{ marginRight: '0.04em' }}>s</span>C<span style={{ marginRight: '0.04em' }}>l</span>oud
            </span>
            <span className="mt-1 block w-auto max-w-full text-left text-[8px] font-black uppercase tracking-[0.2em] text-slate-500 sm:w-[300px] sm:text-[9px] sm:tracking-[0.24em]">
              Built for small teams
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) =>
            item.items ? (
              <NavDropdown key={item.title} item={item} />
            ) : (
              <Link
                key={item.title}
                href={item.href}
                prefetch={item.href === '/' ? undefined : false}
                className="text-lg font-semibold text-slate-700 transition hover:text-brand-600"
              >
                {item.title}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 shadow-sm hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Open menu"
          >
            <span aria-hidden="true">☰</span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="space-y-2 px-4 py-4">
            {navigation.map((item) =>
              item.items ? (
                <details key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50">
                  <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-slate-900">{item.title}</summary>
                  <div className="space-y-1 px-4 pb-3">
                    {item.items.map((sub) => (
                      <Link
                        key={sub.title}
                        href={sub.href}
                        prefetch={false}
                        onClick={() => setOpen(false)}
                        className="block rounded-2xl px-3 py-2 text-sm text-slate-700 hover:bg-white"
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                </details>
              ) : (
                <Link
                  key={item.title}
                  href={item.href}
                  prefetch={item.href === '/' ? undefined : false}
                  onClick={() => setOpen(false)}
                  className="block rounded-3xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {item.title}
                </Link>
              )
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
