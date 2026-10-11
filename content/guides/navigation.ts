import {
  CATEGORY_LABELS,
  PRODUCT_LABELS,
  allArticles,
  articleHref,
  getProductsByCategory,
  guideProducts,
  type GuideArticle
} from '.';

export type GuideNavItem = {
  id: string;
  title: string;
  href?: string;
  children?: GuideNavItem[];
};

export type GuideNavSection = {
  title: string;
  items: GuideNavItem[];
};

export type GuideSearchEntry = {
  title: string;
  description: string;
  href: string;
  category: string;
  product: string;
  tags: string[];
};

function articleItem(article: GuideArticle): GuideNavItem {
  return {
    id: articleHref(article),
    title: article.title,
    href: articleHref(article)
  };
}

function productHref(category: GuideArticle['category'], path: string): string {
  return path ? `/guides/${category}/${path}` : `/guides/${category}`;
}

export function getGuideNavSections(): GuideNavSection[] {
  const businessProducts = getProductsByCategory('managed-business-applications');
  const hosting = guideProducts.find((product) => product.key === 'mah');
  const namespaces = guideProducts.find((product) => product.key === 'mkn');
  const directAccess = guideProducts.find((product) => product.key === 'direct-access');
  const managedGitops = guideProducts.find((product) => product.key === 'managed-gitops');

  return [
    {
      title: 'Get Started',
      items: [{ id: '/guides', title: 'Overview', href: '/guides' }]
    },
    {
      title: 'Managed Business Applications',
      items: [
        {
          id: '/guides/managed-business-applications',
          title: 'Managed Business Applications Overview',
          href: '/guides/managed-business-applications'
        },
        ...businessProducts.map((product) => ({
          id: `${productHref(product.category, product.path)}:group`,
          title: product.name,
          children: [
            {
              id: productHref(product.category, product.path),
              title: 'Overview',
              href: productHref(product.category, product.path)
            },
            ...product.articles.map(articleItem)
          ]
        }))
      ]
    },
    {
      title: 'Managed Application Hosting',
      items: [
        {
          id: '/guides/managed-application-hosting',
          title: 'Overview',
          href: '/guides/managed-application-hosting'
        },
        ...(hosting
          ? [
              {
                id: '/guides/managed-application-hosting:topics',
                title: 'Managed Application Hosting topics',
                children: hosting.articles.map(articleItem)
              }
            ]
          : [])
      ]
    },
    {
      title: 'Managed Kubernetes Namespaces',
      items: [
        {
          id: '/guides/managed-kubernetes-namespaces',
          title: 'Overview',
          href: '/guides/managed-kubernetes-namespaces'
        },
        ...(namespaces
          ? [
              {
                id: '/guides/managed-kubernetes-namespaces:topics',
                title: 'Managed Kubernetes Namespace topics',
                children: [
                  ...namespaces.articles.map(articleItem),
                  ...(directAccess
                    ? [
                        {
                          id: `${productHref(directAccess.category, directAccess.path)}:group`,
                          title: directAccess.name,
                          children: [
                            {
                              id: productHref(directAccess.category, directAccess.path),
                              title: 'Overview',
                              href: productHref(directAccess.category, directAccess.path)
                            },
                            ...directAccess.articles.map(articleItem)
                          ]
                        }
                      ]
                    : []),
                  ...(managedGitops
                    ? [
                        {
                          id: `${productHref(managedGitops.category, managedGitops.path)}:group`,
                          title: managedGitops.name,
                          children: [
                            {
                              id: productHref(managedGitops.category, managedGitops.path),
                              title: 'Overview',
                              href: productHref(managedGitops.category, managedGitops.path)
                            },
                            ...managedGitops.articles.map(articleItem)
                          ]
                        }
                      ]
                    : [])
                ]
              }
            ]
          : [])
      ]
    }
  ];
}

export function getGuideSearchIndex(): GuideSearchEntry[] {
  return allArticles.map((article) => ({
    title: article.title,
    description: article.description,
    href: articleHref(article),
    category: CATEGORY_LABELS[article.category],
    product: PRODUCT_LABELS[article.product] ?? article.product,
    tags: article.tags
  }));
}
