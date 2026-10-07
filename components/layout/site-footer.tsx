import Image from 'next/image';
import Link from 'next/link';
import { footerLinks } from '../../config/navigation';
import { CookieSettingsButton } from './cookie-settings-button';

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-700">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:px-8">
        <div className="space-y-4">
          <div className="flex items-center text-slate-900">
            <Image
              src="/brand/smescloud-logo-256.webp"
              alt="SMEsCloud logo"
              width={82}
              height={82}
              className="h-[82px] w-[82px] shrink-0 object-contain"
              style={{ marginRight: '-2px' }}
            />
            <span className="text-[30px] font-semibold leading-none text-slate-900">SMEsCloud</span>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-600">
            Predictable application infrastructure, managed operations and clear service boundaries for smaller teams.
          </p>
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} SMEsCloud. All rights reserved.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Solutions</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {footerLinks.solutions.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false} className="transition hover:text-brand-600">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Resources</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {footerLinks.resources.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false} className="transition hover:text-brand-600">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Company</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {footerLinks.company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false} className="transition hover:text-brand-600">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Legal</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {footerLinks.legal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false} className="transition hover:text-brand-600">
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
