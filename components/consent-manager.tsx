'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from '@/components/icons';
import { Link } from '@/components/link';
import { useT } from '@/components/i18n';
import {
  CONSENT_MAX_AGE_MS,
  CONSENT_STORAGE_KEY,
  CONSENT_VERSION,
  type ConsentRecord,
} from '@/lib/consent';

const OPEN_CONSENT_EVENT = 'bk:open-consent';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __bkConsent?: {
      update: (marketing: boolean) => void;
      loadGtm: () => void;
    };
  }
}

function readConsent(): ConsentRecord | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as Partial<ConsentRecord>;
    const valid = saved.version === CONSENT_VERSION
      && typeof saved.marketing === 'boolean'
      && typeof saved.updatedAt === 'number'
      && Date.now() - saved.updatedAt <= CONSENT_MAX_AGE_MS;
    if (!valid) localStorage.removeItem(CONSENT_STORAGE_KEY);
    return valid ? saved as ConsentRecord : null;
  } catch {
    return null;
  }
}

function clearGoogleAdsStorage() {
  const cookieNames = document.cookie
    .split(';')
    .map((part) => part.split('=')[0]?.trim())
    .filter((name): name is string => Boolean(name) && (name.startsWith('_gcl_') || name === '_gcl_au'));
  const host = location.hostname.replace(/^www\./, '');
  const domains = ['', location.hostname, host, `.${host}`];
  for (const name of cookieNames) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${domain ? `; Domain=${domain}` : ''}`;
    }
  }

  for (const storage of [localStorage, sessionStorage]) {
    for (let i = storage.length - 1; i >= 0; i -= 1) {
      const key = storage.key(i);
      if (key?.startsWith('_gcl_')) storage.removeItem(key);
    }
  }
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}

export function ConsentSettingsButton({ className, children }: { className?: string; children?: ReactNode }) {
  const t = useT();
  return (
    <button className={className} type="button" onClick={openConsentSettings}>
      {children ?? t('consent.settings')}
    </button>
  );
}

export function ConsentManager() {
  const t = useT();
  const panel = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [hasChoice, setHasChoice] = useState(false);

  useEffect(() => {
    // Read browser-only storage after hydration so the server and first client render stay identical.
    queueMicrotask(() => {
      const saved = readConsent();
      if (saved) {
        setMarketing(saved.marketing);
        setHasChoice(true);
      } else {
        setOpen(true);
      }
    });

    const showSettings = () => {
      const current = readConsent();
      setMarketing(current?.marketing ?? false);
      setHasChoice(Boolean(current));
      setDetails(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, showSettings);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, showSettings);
  }, []);

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => panel.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open, details]);

  function save(nextMarketing: boolean) {
    const gtmIsLoaded = Boolean(document.querySelector('script[data-bk-gtm]'));
    const record: ConsentRecord = {
      version: CONSENT_VERSION,
      marketing: nextMarketing,
      updatedAt: Date.now(),
    };
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Consent still applies to this page even when private browsing blocks persistence.
    }

    window.__bkConsent?.update(nextMarketing);
    if (!nextMarketing) clearGoogleAdsStorage();
    setMarketing(nextMarketing);
    setHasChoice(true);
    setOpen(false);
    setDetails(false);

    // A loaded third-party script cannot be unloaded. Reload after withdrawal so the denied state
    // takes effect before any Google code can run again.
    if (!nextMarketing && gtmIsLoaded) location.reload();
  }

  if (!open) return null;

  return (
    <section className="consent" role="dialog" aria-modal="false" aria-labelledby="consent-title">
      <div className="consent__scrim" aria-hidden="true" />
      <article ref={panel} className="consent__panel" tabIndex={-1}>
        {hasChoice && (
          <button className="consent__close" type="button" aria-label={t('a11y.close')} onClick={() => setOpen(false)}>
            <Icon name="close" />
          </button>
        )}
        <p className="consent__eyebrow">{t('consent.eyebrow')}</p>
        <h2 className="consent__title" id="consent-title">{t('consent.title')}</h2>
        <p className="consent__intro">{t('consent.intro')}</p>

        {details && (
          <div className="consent__categories">
            <div className="consent-category">
              <div>
                <h3>{t('consent.necessary')}</h3>
                <p>{t('consent.necessaryText')}</p>
              </div>
              <span className="consent-category__fixed">{t('consent.always')}</span>
            </div>
            <label className="consent-category consent-category--toggle">
              <span>
                <strong>{t('consent.marketing')}</strong>
                <small>{t('consent.marketingText')}</small>
              </span>
              <input type="checkbox" checked={marketing} onChange={(event) => setMarketing(event.target.checked)} />
              <span className="consent-switch" aria-hidden="true" />
            </label>
          </div>
        )}

        <Link className="consent__privacy" href="/datenschutz">{t('consent.privacy')}</Link>

        <div className="consent__actions">
          {details ? (
            <>
              <button className="consent-action consent-action--secondary" type="button" onClick={() => save(false)}>{t('consent.necessaryOnly')}</button>
              <button className="consent-action consent-action--primary" type="button" onClick={() => save(marketing)}>{t('consent.save')}</button>
            </>
          ) : (
            <>
              <button className="consent-action consent-action--secondary" type="button" onClick={() => save(false)}>{t('consent.necessaryOnly')}</button>
              <button className="consent-action consent-action--tertiary" type="button" onClick={() => setDetails(true)}>{t('consent.customize')}</button>
              <button className="consent-action consent-action--primary" type="button" onClick={() => save(true)}>{t('consent.acceptAll')}</button>
            </>
          )}
        </div>
      </article>
    </section>
  );
}
