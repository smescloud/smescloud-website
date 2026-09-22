'use client';

import { OPEN_COOKIE_SETTINGS_EVENT } from './cookie-notice';

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
      className="text-left transition hover:text-brand-600"
    >
      Cookie settings
    </button>
  );
}
