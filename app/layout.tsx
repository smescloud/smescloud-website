import type { Metadata } from 'next';
import './globals.css';
import { siteConfig } from '../config/site';
import { SiteHeader } from '../components/layout/site-header';
import { SiteFooter } from '../components/layout/site-footer';
import { CookieNotice } from '../components/layout/cookie-notice';

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
  icons: {
    icon: [{ url: '/brand/favicon-64.png', type: 'image/png', sizes: '64x64' }],
    apple: [{ url: '/brand/apple-touch-icon-180.png', type: 'image/png', sizes: '180x180' }]
  },
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <a className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:left-4 focus:top-4 focus:px-3 focus:py-2 focus:text-white focus:bg-brand-600" href="#content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
        <CookieNotice />
      </body>
    </html>
  );
}
