import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DocsLayout } from '../../../components/guides/docs-layout';
import { GuideArticleLayout } from '../../../components/guides/guide-article-layout';
import { GuideBreadcrumbs } from '../../../components/guides/guide-breadcrumbs';
import {
  CATEGORY_LABELS,
  allArticles,
  articleHref,
  findArticle,
  getProductsByCategory,
  guideProducts,
  type GuideArticle,
  type GuideProduct
} from '../../../content/guides';
import { siteConfig } from '../../../config/site';

type GuidePageProps = {
  params: Promise<{
    segments: string[];
  }>;
};

const categoryDescriptions: Record<GuideArticle['category'], string> = {
  'managed-business-applications': 'Choose your application to follow its setup and operating guides.',
  'managed-application-hosting': 'Follow the customer journey for preparing, deploying and operating your hosted application.',
  'managed-kubernetes-namespaces': 'Choose the operating model that matches how your team works with its namespace.'
};

function productHref(product: GuideProduct): string {
  return product.path ? `/guides/${product.category}/${product.path}` : `/guides/${product.category}`;
}

function categoryMetadata(category: GuideArticle['category']): Metadata {
  return {
    title: `${CATEGORY_LABELS[category]} | SMEsCloud Guides`,
    description: categoryDescriptions[category],
    alternates: {
      canonical: `${siteConfig.url}/guides/${category}`
    }
  };
}

function articleMetadata(article: GuideArticle): Metadata {
  const href = articleHref(article);
  return {
    title: `${article.title} | SMEsCloud Guides`,
    description: article.description,
    alternates: {
      canonical: `${siteConfig.url}${href}`
    }
  };
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { segments } = await params;
  const article = findArticle(segments);
  if (article) return articleMetadata(article);

  const [category, productPath] = segments;
  if (category in CATEGORY_LABELS && !productPath) {
    return categoryMetadata(category as GuideArticle['category']);
  }

  const product = guideProducts.find((item) => item.category === category && item.path === productPath);
  if (product) {
    return {
      title: `${product.name} | SMEsCloud Guides`,
      description: product.tagline,
      alternates: {
        canonical: `${siteConfig.url}${productHref(product)}`
      }
    };
  }

  return {
    title: 'Guide not found | SMEsCloud'
  };
}

export function generateStaticParams() {
  const articleParams = allArticles.map((article) => ({
    segments: articleHref(article).replace('/guides/', '').split('/')
  }));

  const categoryParams = Object.keys(CATEGORY_LABELS).map((category) => ({ segments: [category] }));
  const productParams = guideProducts
    .filter((product) => product.path)
    .map((product) => ({ segments: [product.category, product.path] }));

  return [...categoryParams, ...productParams, ...articleParams];
}

function JourneyList({ groups }: { groups: { title: string; articles: GuideArticle[] }[] }) {
  return (
    <div className="mt-8 space-y-8">
      {groups.map((group) => (
        <section key={group.title}>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">{group.title}</h2>
          <ol className="mt-3 grid gap-2">
            {group.articles.map((article, index) => (
              <li key={`${article.product}-${article.slug}`}>
                <Link
                  href={articleHref(article)}
                  prefetch={false}
                  className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 rounded-lg border border-slate-200 bg-white p-4 transition hover:border-brand-200 hover:bg-brand-50/30"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-slate-950">{article.title}</span>
                    <span className="mt-1 line-clamp-2 block text-sm leading-6 text-slate-600">{article.description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

function BusinessApplicationsLanding() {
  const products = getProductsByCategory('managed-business-applications');

  return (
    <LandingShell
      crumbs={[{ label: 'Guides', href: '/guides' }, { label: 'Managed Business Applications' }]}
      title="Managed Business Applications"
      description="Choose your application to follow its setup and operating guides."
    >
      <div className="mt-8 grid gap-3">
        {products.map((product) => (
          <Link key={product.key} href={productHref(product)} prefetch={false} className="rounded-lg border border-slate-200 bg-white p-5 transition hover:border-brand-200 hover:bg-brand-50/30">
            <span className="block text-base font-semibold text-slate-950">{product.name}</span>
            <span className="mt-1 block text-sm leading-6 text-slate-600">{product.tagline}</span>
            <span className="mt-3 block text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">{product.articles.length} guides</span>
            <span className="mt-2 block text-sm font-semibold text-brand-700">Start with Getting Started &rarr;</span>
          </Link>
        ))}
      </div>
    </LandingShell>
  );
}

function BusinessProductLanding({ product }: { product: GuideProduct }) {
  const groups = [
    { title: 'Start here', articles: product.articles.slice(0, 3) },
    { title: 'Configure', articles: product.articles.slice(3, product.key === 'twenty-crm' ? 6 : 9) },
    { title: 'Operate', articles: product.articles.slice(product.key === 'twenty-crm' ? 6 : 9) }
  ];

  return (
    <LandingShell
      crumbs={[
        { label: 'Guides', href: '/guides' },
        { label: 'Managed Business Applications', href: '/guides/managed-business-applications' },
        { label: product.name }
      ]}
      title={product.name}
      description="Follow these guides in order during onboarding, then return to individual topics whenever you need them."
    >
      <JourneyList groups={groups} />
    </LandingShell>
  );
}

function HostingLanding() {
  const product = guideProducts.find((item) => item.key === 'mah');
  if (!product) notFound();

  const groups = [
    { title: 'Start', articles: product.articles.slice(0, 3) },
    { title: 'Prepare', articles: product.articles.slice(3, 12) },
    { title: 'Deploy', articles: product.articles.slice(12, 17) },
    { title: 'Operate', articles: product.articles.slice(17) }
  ];

  return (
    <LandingShell
      crumbs={[{ label: 'Guides', href: '/guides' }, { label: 'Managed Application Hosting' }]}
      title="Managed Application Hosting"
      description="Follow the customer journey for preparing, deploying and operating your hosted application."
    >
      <JourneyList groups={groups} />
    </LandingShell>
  );
}

function NamespacesLanding() {
  const directAccess = guideProducts.find((item) => item.key === 'direct-access');
  const managedGitops = guideProducts.find((item) => item.key === 'managed-gitops');

  return (
    <LandingShell
      crumbs={[{ label: 'Guides', href: '/guides' }, { label: 'Managed Kubernetes Namespaces' }]}
      title="Managed Kubernetes Namespaces"
      description="There are two operating models. Choose the path that matches your service so you do not read procedures that do not apply."
    >
      <div className="mt-8 grid gap-3 md:grid-cols-2">
        {directAccess ? (
          <Link href={productHref(directAccess)} prefetch={false} className="rounded-lg border border-slate-200 bg-white p-5 transition hover:border-brand-200 hover:bg-brand-50/30">
            <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">Direct Kubernetes Access</span>
            <span className="mt-2 block text-sm leading-6 text-slate-600">For customers managing workloads directly with kubectl.</span>
            <span className="mt-4 block text-sm font-semibold text-brand-700">Start Direct Access Guides &rarr;</span>
          </Link>
        ) : null}
        {managedGitops ? (
          <Link href={productHref(managedGitops)} prefetch={false} className="rounded-lg border border-slate-200 bg-white p-5 transition hover:border-brand-200 hover:bg-brand-50/30">
            <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">Managed GitOps</span>
            <span className="mt-2 block text-sm leading-6 text-slate-600">For customers deploying approved Kubernetes manifests through Git and ArgoCD.</span>
            <span className="mt-4 block text-sm font-semibold text-brand-700">Start Managed GitOps Guides &rarr;</span>
          </Link>
        ) : null}
      </div>
    </LandingShell>
  );
}

function ProductTrackLanding({ product }: { product: GuideProduct }) {
  return (
    <LandingShell
      crumbs={[
        { label: 'Guides', href: '/guides' },
        { label: CATEGORY_LABELS[product.category], href: `/guides/${product.category}` },
        { label: product.name }
      ]}
      title={product.name}
      description={product.tagline}
    >
      <JourneyList groups={[{ title: 'Guides', articles: product.articles }]} />
    </LandingShell>
  );
}

function LandingShell({
  crumbs,
  title,
  description,
  children
}: {
  crumbs: { label: string; href?: string }[];
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-[880px]">
      <GuideBreadcrumbs items={crumbs} />
      <header className="mt-6 border-b border-slate-200 pb-8">
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">{description}</p>
      </header>
      {children}
    </div>
  );
}

export default async function GuideRoutePage({ params }: GuidePageProps) {
  const { segments } = await params;
  const article = findArticle(segments);
  if (article) {
    return (
      <DocsLayout>
        <GuideArticleLayout article={article} />
      </DocsLayout>
    );
  }

  const [category, productPath] = segments;

  if (category === 'managed-business-applications' && !productPath) {
    return (
      <DocsLayout>
        <BusinessApplicationsLanding />
      </DocsLayout>
    );
  }

  if (category === 'managed-application-hosting' && !productPath) {
    return (
      <DocsLayout>
        <HostingLanding />
      </DocsLayout>
    );
  }

  if (category === 'managed-kubernetes-namespaces' && !productPath) {
    return (
      <DocsLayout>
        <NamespacesLanding />
      </DocsLayout>
    );
  }

  const product = guideProducts.find((item) => item.category === category && item.path === productPath);
  if (product && product.category === 'managed-business-applications') {
    return (
      <DocsLayout>
        <BusinessProductLanding product={product} />
      </DocsLayout>
    );
  }

  if (product && product.category === 'managed-kubernetes-namespaces') {
    return (
      <DocsLayout>
        <ProductTrackLanding product={product} />
      </DocsLayout>
    );
  }

  notFound();
}
