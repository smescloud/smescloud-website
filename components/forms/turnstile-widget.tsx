'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

type TurnstileApi = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window { turnstile?: TurnstileApi }
}

const TURNSTILE_SCRIPT_ID = 'cloudflare-turnstile-script';
const TURNSTILE_SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let turnstileScriptPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (turnstileScriptPromise) return turnstileScriptPromise;

  turnstileScriptPromise = new Promise<void>((resolve, reject) => {
    const existingScript = document.getElementById(TURNSTILE_SCRIPT_ID) as HTMLScriptElement | null;
    const script = existingScript ?? document.createElement('script');

    const handleLoad = () => {
      if (window.turnstile) {
        resolve();
        return;
      }
      turnstileScriptPromise = null;
      reject(new Error('Cloudflare Turnstile loaded without exposing its API.'));
    };
    const handleError = () => {
      script.remove();
      turnstileScriptPromise = null;
      reject(new Error('Cloudflare Turnstile failed to load.'));
    };

    script.addEventListener('load', handleLoad, { once: true });
    script.addEventListener('error', handleError, { once: true });

    if (!existingScript) {
      script.id = TURNSTILE_SCRIPT_ID;
      script.src = TURNSTILE_SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
  });

  return turnstileScriptPromise;
}

export type TurnstileWidgetHandle = { reset: () => void };

type Props = {
  onToken: (token: string) => void;
  onExpired: () => void;
  onError: () => void;
};

export const TurnstileWidget = forwardRef<TurnstileWidgetHandle, Props>(function TurnstileWidget(
  { onToken, onExpired, onError }, ref
) {
  const container = useRef<HTMLDivElement>(null);
  const boundary = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const callbacks = useRef({ onToken, onExpired, onError });
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [siteKey, setSiteKey] = useState<string | null>(null);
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
    if (!boundary.current || shouldLoad) return;
    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShouldLoad(true);
        observer.disconnect();
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(boundary.current);
    return () => observer.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    if (!shouldLoad || siteKey !== null) return;
    const controller = new AbortController();

    fetch('/api/turnstile-config', { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Turnstile configuration request failed.');
        const data = await response.json() as { siteKey?: unknown };
        const nextSiteKey = typeof data.siteKey === 'string' ? data.siteKey.trim() : '';
        setSiteKey(nextSiteKey);
        if (!nextSiteKey) callbacks.current.onError();
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        callbacks.current.onError();
        setSiteKey('');
        setMessage('Security verification could not load. Please try again.');
      });

    return () => controller.abort();
  }, [loadAttempt, shouldLoad, siteKey]);

  useEffect(() => {
    if (!shouldLoad || !siteKey || !container.current || widgetId.current) return;
    let cancelled = false;
    let renderedId: string | null = null;

    loadTurnstileScript()
      .then(() => {
        if (cancelled || !container.current || !window.turnstile || widgetId.current) return;
        try {
          renderedId = window.turnstile.render(container.current, {
            sitekey: siteKey,
            theme: 'auto',
            appearance: 'interaction-only',
            callback: (token: string) => { setMessage(''); callbacks.current.onToken(token); },
            'expired-callback': () => { callbacks.current.onExpired(); setMessage('Security verification expired. Please try again.'); },
            'error-callback': () => { callbacks.current.onError(); setMessage('Security verification could not load. Please try again.'); },
            'timeout-callback': () => { callbacks.current.onExpired(); setMessage('Security verification timed out. Please try again.'); }
          });
          widgetId.current = renderedId;
        } catch {
          callbacks.current.onError();
          setMessage('Security verification could not load. Please try again.');
        }
      })
      .catch(() => {
        if (cancelled) return;
        callbacks.current.onError();
        setMessage('Security verification could not load. Please try again.');
      });

    return () => {
      cancelled = true;
      callbacks.current.onExpired();
      if (renderedId) {
        window.turnstile?.remove(renderedId);
        if (widgetId.current === renderedId) widgetId.current = null;
      }
    };
  }, [loadAttempt, shouldLoad, siteKey]);

  return (
    <div
      ref={boundary}
      className="min-h-[70px] space-y-1"
      role="group"
      aria-label="Security verification"
      onFocusCapture={() => setShouldLoad(true)}
      onPointerDown={() => setShouldLoad(true)}
    >
      <div ref={container} />
      {shouldLoad && siteKey === '' && !message && <p role="alert" className="text-xs text-rose-600">Security verification is temporarily unavailable. Please try again later.</p>}
      {message && <p role="alert" className="text-xs text-rose-600">{message}</p>}
      {(message || siteKey === '') && <button type="button" onClick={() => { setMessage(''); callbacks.current.onExpired(); if (widgetId.current) window.turnstile?.reset(widgetId.current); else { setSiteKey(null); setLoadAttempt((attempt) => attempt + 1); } }} className="text-xs font-medium text-brand-600 underline underline-offset-2">Retry verification</button>}
    </div>
  );
});

/** Shared token state and reset behavior for every enquiry form. */
export function useTurnstile() {
  const [token, setToken] = useState('');
  const widgetRef = useRef<TurnstileWidgetHandle>(null);
  return {
    token,
    reset: () => { setToken(''); widgetRef.current?.reset(); },
    widget: (
      <div className="space-y-1">
        <TurnstileWidget ref={widgetRef} onToken={setToken} onExpired={() => setToken('')} onError={() => setToken('')} />
        {!token && <p className="text-xs text-slate-500">Complete security verification to submit.</p>}
      </div>
    )
  };
}
