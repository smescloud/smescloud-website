'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, ChevronRight, Menu, Search, X } from 'lucide-react';
import type { GuideNavItem, GuideNavSection, GuideSearchEntry } from '../../content/guides/navigation';

function itemContainsPath(item: GuideNavItem, pathname: string): boolean {
  return item.href === pathname || Boolean(item.children?.some((child) => itemContainsPath(child, pathname)));
}

function activeParentIds(items: GuideNavItem[], pathname: string): string[] {
  return items.flatMap((item) => {
    if (!item.children?.length) return [];
    const childActive = item.children.some((child) => itemContainsPath(child, pathname));
    return childActive ? [item.id, ...activeParentIds(item.children, pathname)] : activeParentIds(item.children, pathname);
  });
}

function GuideSearchBox({
  entries,
  inputId,
  onNavigate
}: {
  entries: GuideSearchEntry[];
  inputId: string;
  onNavigate?: () => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;

      if (event.key === '/' && !isTyping) {
        if (!inputRef.current || inputRef.current.offsetParent === null) return;
        event.preventDefault();
        inputRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];

    return entries
      .filter((entry) =>
        [entry.title, entry.description, entry.category, entry.product, ...entry.tags]
          .join(' ')
          .toLowerCase()
          .includes(normalized)
      )
      .slice(0, 8);
  }, [entries, query]);

  return (
    <div className="relative">
      <label htmlFor={inputId} className="sr-only">
        Search guides
      </label>
      <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
      <input
        ref={inputRef}
        id={inputId}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search guides..."
        className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
      />

      {query.trim() ? (
        <div className="mt-2 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft" role="region" aria-live="polite">
          {results.length > 0 ? (
            <ul className="max-h-80 overflow-y-auto py-1">
              {results.map((result) => (
                <li key={result.href}>
                  <Link
                    href={result.href}
                    prefetch={false}
                    onClick={onNavigate}
                    className="block px-3 py-2.5 text-left transition hover:bg-slate-50 focus:bg-slate-50 focus:outline-none"
                  >
                    <span className="block text-sm font-semibold text-slate-900">{result.title}</span>
                    <span className="mt-0.5 block text-xs text-slate-500">{result.product}</span>
                    <span className="mt-1 line-clamp-2 block text-xs leading-5 text-slate-600">{result.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-3 text-sm text-slate-500">No guides found.</p>
          )}
        </div>
      ) : null}
    </div>
  );
}

function SidebarItem({
  item,
  pathname,
  openIds,
  onToggle,
  onNavigate,
  depth = 0
}: {
  item: GuideNavItem;
  pathname: string;
  openIds: Set<string>;
  onToggle: (id: string) => void;
  onNavigate?: () => void;
  depth?: number;
}) {
  const hasChildren = Boolean(item.children?.length);
  const isOpen = openIds.has(item.id);
  const isActive = item.href === pathname;
  const childActive = hasChildren && item.children!.some((child) => itemContainsPath(child, pathname));
  const linkClass = [
    'group flex min-h-9 w-full items-center gap-2 rounded-lg py-2 pr-2 text-left text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
    depth === 0 ? 'pl-3' : 'pl-6',
    isActive
      ? 'bg-brand-50 font-semibold text-brand-700 shadow-[inset_3px_0_0_#386cff]'
      : childActive
        ? 'bg-slate-100/70 font-semibold text-slate-900'
        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
  ].join(' ');

  if (hasChildren) {
    const panelId = `guide-nav-${item.id.replace(/[^a-z0-9]+/gi, '-')}`;
    return (
      <li>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => onToggle(item.id)}
            className={linkClass}
          >
            <span className="min-w-0 flex-1 truncate">{item.title}</span>
            <ChevronRight
              aria-hidden="true"
              className={`h-4 w-4 shrink-0 text-slate-500 motion-safe:transition-transform motion-safe:duration-200 ${isOpen ? 'rotate-90' : ''}`}
            />
          </button>
        <ul id={panelId} className={`mt-1 space-y-1 ${isOpen ? 'block' : 'hidden'}`}>
          {item.children!.map((child) => (
            <SidebarItem
              key={child.id}
              item={child}
              pathname={pathname}
              openIds={openIds}
              onToggle={onToggle}
              onNavigate={onNavigate}
              depth={depth + 1}
            />
          ))}
        </ul>
      </li>
    );
  }

  return (
    <li>
      <Link href={item.href ?? '#'} prefetch={false} onClick={onNavigate} className={linkClass} aria-current={isActive ? 'page' : undefined}>
        <span className="min-w-0 truncate">{item.title}</span>
      </Link>
    </li>
  );
}

function SidebarContents({
  sections,
  searchIndex,
  pathname,
  openIds,
  onToggle,
  onNavigate,
  searchId
}: {
  sections: GuideNavSection[];
  searchIndex: GuideSearchEntry[];
  pathname: string;
  openIds: Set<string>;
  onToggle: (id: string) => void;
  onNavigate?: () => void;
  searchId: string;
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="shrink-0 border-b border-slate-200 px-5 py-5">
        <div className="flex items-center gap-2 text-slate-900">
          <BookOpen aria-hidden="true" className="h-5 w-5 text-brand-600" />
          <div>
            <p className="text-sm font-semibold leading-5">SMEsCloud</p>
            <p className="text-xs text-slate-500">Guides</p>
          </div>
        </div>
        <div className="mt-4">
          <GuideSearchBox entries={searchIndex} inputId={searchId} onNavigate={onNavigate} />
        </div>
      </div>

      <nav aria-label="Guide navigation" className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-4 py-5">
        <div className="space-y-6">
          {sections.map((section) => (
            <section key={section.title} aria-label={section.title}>
              <p className="px-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{section.title}</p>
              <ul className="mt-2 space-y-1">
                {section.items.map((item) => (
                  <SidebarItem
                    key={item.id}
                    item={item}
                    pathname={pathname}
                    openIds={openIds}
                    onToggle={onToggle}
                    onNavigate={onNavigate}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </nav>
    </div>
  );
}

export function DocsSidebar({
  sections,
  searchIndex
}: {
  sections: GuideNavSection[];
  searchIndex: GuideSearchEntry[];
}) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openOverrides, setOpenOverrides] = useState<Map<string, boolean>>(new Map());
  const routeOpenIds = useMemo(
    () => new Set(sections.flatMap((section) => activeParentIds(section.items, pathname))),
    [pathname, sections]
  );
  const openIds = useMemo(() => {
    const next = new Set(routeOpenIds);
    openOverrides.forEach((isOpen, id) => {
      if (isOpen) next.add(id);
      else next.delete(id);
    });
    return next;
  }, [openOverrides, routeOpenIds]);

  useEffect(() => {
    setOpenOverrides(new Map());
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setDrawerOpen(false);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  function toggleItem(id: string) {
    setOpenOverrides((current) => {
      const next = new Map(current);
      next.set(id, !openIds.has(id));
      return next;
    });
  }

  return (
    <>
      <div className="border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          aria-expanded={drawerOpen}
        >
          <Menu aria-hidden="true" className="h-4 w-4" />
          Guide navigation
        </button>
      </div>

      <aside className="sticky top-[111px] hidden h-[calc(100vh-111px)] h-[calc(100dvh-111px)] self-start overflow-hidden border-r border-slate-200 bg-slate-50 lg:flex">
        <SidebarContents
          sections={sections}
          searchIndex={searchIndex}
          pathname={pathname}
          openIds={openIds}
          onToggle={toggleItem}
          searchId="guide-search-desktop"
        />
      </aside>

      {drawerOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Guide navigation">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/30"
            aria-label="Close guide navigation"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex min-h-0 w-[min(88vw,340px)] flex-col overflow-hidden border-r border-slate-200 bg-slate-50 shadow-2xl">
            <div className="flex shrink-0 items-center justify-end border-b border-slate-200 px-4 py-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <X aria-hidden="true" className="h-5 w-5" />
                <span className="sr-only">Close guide navigation</span>
              </button>
            </div>
            <SidebarContents
              sections={sections}
              searchIndex={searchIndex}
              pathname={pathname}
              openIds={openIds}
              onToggle={toggleItem}
              onNavigate={() => setDrawerOpen(false)}
              searchId="guide-search-mobile"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
