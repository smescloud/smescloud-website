'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const PRIVACY_PREFERENCES_VERSION = 1;
const PRIVACY_PREFERENCES_STORAGE_KEY = `smescloud_privacy_preferences_v${PRIVACY_PREFERENCES_VERSION}`;
const OPEN_COOKIE_SETTINGS_EVENT = 'smescloud:open-cookie-settings';

type PrivacyPreferences = {
  version: number;
  dismissedAt: string;
  categories: {
    necessary: true;
    analytics: boolean;
    marketing: boolean;
  };
};

function createDefaultPreferences(): PrivacyPreferences {
  return {
    version: PRIVACY_PREFERENCES_VERSION,
    dismissedAt: new Date().toISOString(),
    categories: {
      necessary: true,
      analytics: false,
      marketing: false
    }
  };
}

function hasStoredCurrentPreferences() {
  try {
    const stored = window.localStorage.getItem(PRIVACY_PREFERENCES_STORAGE_KEY);
    if (!stored) return false;

    const preferences = JSON.parse(stored) as Partial<PrivacyPreferences>;
    return preferences.version === PRIVACY_PREFERENCES_VERSION && preferences.categories?.necessary === true;
  } catch {
    return false;
  }
}

function storePreferences() {
  window.localStorage.setItem(PRIVACY_PREFERENCES_STORAGE_KEY, JSON.stringify(createDefaultPreferences()));
}

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(!hasStoredCurrentPreferences());

    const openSettings = () => setVisible(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    storePreferences();
    setVisible(false);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-4 py-4 shadow-[0_-12px_40px_rgba(15,23,42,0.12)] backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-slate-900">Privacy notice</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            We use necessary browser storage to operate this website and remember privacy preferences. We do not currently use advertising cookies.
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Necessary storage is always on. Analytics and marketing categories are reserved for future use and are currently disabled.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={dismiss}
            className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            Got it
          </button>
          <Link
            href="/legal/cookies"
            prefetch={false}
            className="rounded-full border border-slate-200 px-5 py-2 text-center text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            Cookie Policy
          </Link>
        </div>
      </div>
    </div>
  );
}

export { OPEN_COOKIE_SETTINGS_EVENT };
