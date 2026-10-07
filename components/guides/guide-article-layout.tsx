import Link from 'next/link';
import {
  CATEGORY_LABELS,
  PRODUCT_LABELS,
  allArticles,
  articleHref,
  getJourney,
  getProduct,
  type GuideArticle
} from '../../content/guides';
import { GuideBreadcrumbs } from './guide-breadcrumbs';
import { GuideBlock, guideHeadingId } from './guide-block';

export function GuideArticleLayout({ article }: { article: GuideArticle }) {
  const product = getProduct(article);
  const journey = getJourney(article);
  const index = journey.findIndex((item) => item.slug === article.slug && item.product === article.product);
  const previous = index > 0 ? journey[index - 1] : undefined;
  const next = index >= 0 && index < journey.length - 1 ? journey[index + 1] : undefined;

  const categoryHref = `/guides/${article.category}`;
  const productHref = product && product.path ? `${categoryHref}/${product.path}` : categoryHref;

  const toc = article.content
    .filter((block) => block.type === 'heading')
    .map((block) => ({ text: (block as { text: string }).text, id: guideHeadingId(article.slug, (block as { text: string }).text) }));

  const related = (article.relatedArticles ?? [])
    .map((href) => ({ href, article: allArticles.find((item) => articleHref(item) === href) }))
    .filter((item) => item.article);

  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,880px)_220px] xl:gap-10">
      <article className="max-w-[880px]">
        <GuideBreadcrumbs
          items={[
            { label: 'Guides', href: '/guides' },
            { label: CATEGORY_LABELS[article.category], href: categoryHref },
            ...(product && product.path ? [{ label: product.name, href: productHref }] : []),
            { label: article.title }
          ]}
        />

        <header className="mt-6 border-b border-slate-200 pb-8">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">{article.title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">{article.description}</p>

          <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
            <div className="flex gap-1.5">
              <dt className="font-semibold">Read</dt>
              <dd>{article.estimatedMinutes} min</dd>
            </div>
            <div className="flex gap-1.5">
              <dt className="font-semibold">Applies to</dt>
              <dd>{PRODUCT_LABELS[article.product] ?? article.audience}</dd>
            </div>
            <div className="flex gap-1.5">
              <dt className="font-semibold">Updated</dt>
              <dd>{article.lastUpdated}</dd>
            </div>
          </dl>
        </header>

        {article.prerequisites && article.prerequisites.length > 0 ? (
          <div className="mt-8 rounded-lg border border-brand-100 bg-brand-50/50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">Before you start</p>
            <ul className="mt-2 space-y-1.5 text-sm leading-6 text-slate-700">
              {article.prerequisites.map((item, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-9 space-y-7 text-base leading-8 text-slate-700">
          {article.content.map((block, idx) => (
            <GuideBlock key={idx} block={block} headingPrefix={article.slug} />
          ))}
        </div>

        {related.length > 0 ? (
          <div className="mt-12 border-t border-slate-200 pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">Related guides</p>
            <ul className="mt-3 space-y-2">
              {related.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false} className="text-sm font-medium text-brand-600 hover:text-brand-700">
                    {item.article!.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <nav aria-label="Guide pagination" className="docs-pagination mt-10 grid gap-3 border-t border-slate-200 pt-6 text-sm sm:grid-cols-2">
          {previous ? (
            <Link href={articleHref(previous)} className="rounded-lg border border-slate-200 bg-white p-4 font-medium text-slate-700 transition hover:border-brand-200 hover:text-brand-700">
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Previous</span>
              <span className="mt-1 block">&larr; {previous.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={articleHref(next)} className="rounded-lg border border-slate-200 bg-white p-4 text-right font-medium text-slate-700 transition hover:border-brand-200 hover:text-brand-700">
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Next</span>
              <span className="mt-1 block">{next.title} &rarr;</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>

        <div className="guide-support mt-8 rounded-lg border border-slate-200 bg-slate-50 p-5">
          <p className="text-base font-semibold text-slate-900">Need help?</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">If the steps above do not resolve the issue, contact SMEsCloud support.</p>
          <Link
            href="/contact"
            prefetch={false}
            className="mt-4 inline-flex items-center justify-center rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            Contact Support
          </Link>
        </div>
      </article>

      {toc.length > 1 ? (
        <aside className="mt-8 hidden xl:mt-0 xl:block">
          <div className="sticky top-36 border-l border-slate-200 pl-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">On this page</p>
            <ul className="mt-3 space-y-2">
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-sm leading-5 text-slate-600 transition hover:text-brand-600">
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
