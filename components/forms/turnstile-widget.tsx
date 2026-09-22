'use client';

import Script from 'next/script';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

type TurnstileApi = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window { turnstile?: TurnstileApi }
}

export type TurnstileWidgetHandle = { reset: () => void };

type Props = {
  siteKey: string;
  onToken: (token: string) => void;
  onExpired: () => void;
  onError: () => void;
};

export const TurnstileWidget = forwardRef<TurnstileWidgetHandle, Props>(function TurnstileWidget(
  { siteKey, onToken, onExpired, onError }, ref
) {
  const container = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const callbacks = useRef({ onToken, onExpired, onError });
  const [scriptReady, setScriptReady] = useState(false);
  const [message, setMessage] = useState('');
  callbacks.current = { onToken, onExpired, onError };

  useImperativeHandle(ref, () => ({
    reset() {
      callbacks.current.onExpired();
      setMessage('');
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
    }
  }), []);

  useEffect(() => {
    if (!scriptReady || !siteKey || !container.current || !window.turnstile) return;
    let id: string;
    try {
      id = window.turnstile.render(container.current, {
        sitekey: siteKey,
        theme: 'auto',
        appearance: 'interaction-only',
        callback: (token: string) => { setMessage(''); callbacks.current.onToken(token); },
        'expired-callback': () => { callbacks.current.onExpired(); setMessage('Security verification expired. Please try again.'); },
        'error-callback': () => { callbacks.current.onError(); setMessage('Security verification could not load. Please try again.'); },
        'timeout-callback': () => { callbacks.current.onExpired(); setMessage('Security verification timed out. Please try again.'); }
      });
    } catch {
      callbacks.current.onError();
      setMessage('Security verification could not load. Please reload and try again.');
      return;
    }
    widgetId.current = id;
    return () => {
      callbacks.current.onExpired();
      window.turnstile?.remove(id);
      widgetId.current = null;
    };
  }, [scriptReady, siteKey]);

  return (
    <div className="space-y-1" aria-label="Security verification">
      {siteKey && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => setScriptReady(true)} onError={() => { callbacks.current.onError(); setMessage('Security verification could not load. Please try again.'); }} />}
      <div ref={container} />
      {!siteKey && <p role="alert" className="text-xs text-rose-600">Security verification is temporarily unavailable. Please try again later.</p>}
      {message && <p role="alert" className="text-xs text-rose-600">{message}</p>}
      {message && widgetId.current && <button type="button" onClick={() => { setMessage(''); callbacks.current.onExpired(); window.turnstile?.reset(widgetId.current!); }} className="text-xs font-medium text-brand-600 underline underline-offset-2">Retry verification</button>}
    </div>
  );
});

/** Shared token state and reset behavior for every enquiry form. */
export function useTurnstile(siteKey: string) {
  const [token, setToken] = useState('');
  const widgetRef = useRef<TurnstileWidgetHandle>(null);
  return {
    token,
    reset: () => { setToken(''); widgetRef.current?.reset(); },
    widget: (
      <div className="space-y-1">
        <TurnstileWidget ref={widgetRef} siteKey={siteKey} onToken={setToken} onExpired={() => setToken('')} onError={() => setToken('')} />
        {!token && siteKey && <p className="text-xs text-slate-500">Complete security verification to submit.</p>}
      </div>
    )
  };
}
