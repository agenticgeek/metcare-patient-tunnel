import { useEffect } from 'react';
import { useLanguage } from './i18n';

/**
 * The Recovery tunnel no longer has its own form or booking calendar: every
 * request goes through METCARE® CONNECT (one platform, one automated campaign).
 * Every CTA sends the visitor there, in her language, tagged with the CTA she clicked.
 */
export const METCONNECT_URL = 'https://metconnect.metcare.fr';

export function metconnectUrl(lang: string, cta: string) {
  const q = new URLSearchParams({
    utm_source: 'recovery-metcare',
    utm_medium: 'referral',
    utm_campaign: 'patient-tunnel',
    utm_content: cta,
  });
  return `${METCONNECT_URL}/${lang === 'en' || lang === 'es' ? lang : 'fr'}?${q}`;
}

/** Old tunnel steps (/demande, /profil): their form and calendar now live on METCARE® CONNECT. */
export function MetconnectRedirect({ cta }: { cta: string }) {
  const { lang } = useLanguage();
  useEffect(() => {
    window.location.replace(metconnectUrl(lang, cta));
  }, [lang, cta]);
  return null;
}
