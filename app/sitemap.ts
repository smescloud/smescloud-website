import type { MetadataRoute } from 'next';
import { allArticles, articleHref, guideProducts } from '../content/guides';
import { siteConfig } from '../config/site';

const staticRoutes = [
  '',
  '/contact',
  '/guides',
  '/guides/managed-business-applications',
  '/guides/managed-application-hosting',
  '/guides/managed-kubernetes-namespaces',
  '/solutions/managed-business-applications',
  '/solutions/managed-application-hosting',
  '/solutions/managed-kubernetes-namespace',
  '/legal/terms',
  '/legal/privacy',
  '/legal/acceptable-use',
  '/legal/cookies',
  '/legal/data-processing'
];

export default function sitemap(): MetadataRoute.Sitemap {
  const productRoutes = guideProducts
    .filter((product) => product.path)
    .map((product) => `/guides/${product.category}/${product.path}`);

  const guideArticleRoutes = allArticles.map(articleHref);
  const routes = Array.from(new Set([...staticRoutes, ...productRoutes, ...guideArticleRoutes]));

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date('2026-09-21')
  }));
}
