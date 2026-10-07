'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { CATEGORY_LABELS, PRODUCT_LABELS, articleHref, type GuideArticle } from '../../content/guides';

/**
 * Lightweight client-side search over the static guide set.
 * No backend search engine — just a filtered list over title, description,
 * product and tags.
 */
export function GuideSearch({ articles }: { articles: GuideArticle[] }) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return articles.filter((article) => {
      const haystack = [article.title, article.description, PRODUCT_LABELS[article.product] ?? '', ...article.tags]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [articles, query]);

  return (
    <div>
      <label htmlFor="guide-search" className="sr-only">
        Search guides
      </label>
      <div className="relative">
        <input
          id="guide-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search guides"
          className="h-11 w-full rounded-full border border-slate-200 bg-white px-4 pr-10 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
        <span aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
          ⌕
        </span>
      </div>

      {query.trim() && (
        <div className="mt-4" role="region" aria-live="polite" aria-label="Search results">
          {results.length === 0 ? (
            <p className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-500">
              No guides match &ldquo;{query}&rdquo;. Try a different term or browse the categories below.
            </p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {results.map((article) => (
                <li key={`${article.product}-${article.slug}`}>
                  <Link
                    href={articleHref(article)}
                    prefetch={false}
                    className="block rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-300 hover:shadow-sm"
                  >
                    <p className="text-sm font-semibold text-slate-900">{article.title}</p>
                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">{article.description}</p>
                    <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-600">
                      {CATEGORY_LABELS[article.category]} · {PRODUCT_LABELS[article.product]}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
