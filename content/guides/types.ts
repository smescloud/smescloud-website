/**
 * Content-driven guide registry.
 *
 * A new guide is added by creating ONE content file under
 * `content/guides/articles/` (exporting a `GuideArticle`) and adding it to
 * the `allArticles` array in `content/guides/index.ts`. No page.tsx needs to
 * be touched — routing, breadcrumbs, ordering and navigation derive from
 * metadata.
 */

export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'steps'; title?: string; items: string[] }
  | { type: 'list'; title?: string; items: string[] }
  | { type: 'callout'; variant: 'important' | 'warning' | 'note'; title?: string; text: string }
  | { type: 'code'; language?: string; code: string }
  | {
      type: 'troubleshooting';
      items: { symptom: string; likelyCause: string; check: string; contactWhen: string }[];
    };

export type GuideArticle = {
  /** URL slug, unique within its product/journey path. */
  slug: string;
  title: string;
  description: string;
  category: 'managed-business-applications' | 'managed-application-hosting' | 'managed-kubernetes-namespaces';
  /** Product key: dolibarr | espocrm | twenty-crm | shared | mah | mkn | direct-access | managed-gitops */
  product: string;
  /** Position within the ordered journey (1-based). */
  order: number;
  estimatedMinutes: number;
  audience: string;
  tags: string[];
  lastUpdated: string;
  prerequisites?: string[];
  /** Related article hrefs shown at the bottom of the article. */
  relatedArticles?: string[];
  content: ContentBlock[];
};

export type GuideProduct = {
  key: string;
  name: string;
  tagline: string;
  category: GuideArticle['category'];
  /** Route segment(s) below the category, e.g. "dolibarr" or "direct-access". */
  path: string;
  articles: GuideArticle[];
};

export const CATEGORY_LABELS: Record<GuideArticle['category'], string> = {
  'managed-business-applications': 'Managed Business Applications',
  'managed-application-hosting': 'Managed Application Hosting',
  'managed-kubernetes-namespaces': 'Managed Kubernetes Namespaces'
};

export const PRODUCT_LABELS: Record<string, string> = {
  dolibarr: 'Dolibarr ERP',
  espocrm: 'EspoCRM',
  'twenty-crm': 'Twenty CRM',
  shared: 'All business applications',
  mah: 'Managed Application Hosting',
  mkn: 'Managed Kubernetes Namespaces',
  'direct-access': 'Direct Kubernetes Access',
  'managed-gitops': 'Managed GitOps'
};

/** Canonical href for an article, e.g. /guides/managed-business-applications/dolibarr/getting-started */
export function articleHref(article: GuideArticle): string {
  const productPath =
    article.product === 'shared' || article.product === 'mah' || article.product === 'mkn'
      ? ''
      : `/${article.product}`;
  return `/guides/${article.category}${productPath}/${article.slug}`;
}

export function sortByOrder(articles: GuideArticle[]): GuideArticle[] {
  return [...articles].sort((a, b) => a.order - b.order);
}
