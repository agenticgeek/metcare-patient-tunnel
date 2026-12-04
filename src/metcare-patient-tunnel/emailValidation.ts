/**
 * Strict email check shared by every form. Stronger than `type="email"` (which
 * accepts "a@b"): requires a real-looking domain with a TLD, rejects malformed
 * dots, throwaway inboxes and the most common domain typos.
 */

export type EmailCheck =
  | { ok: true; email: string }
  | { ok: false; reason: 'missing' | 'format' | 'disposable' }
  | { ok: false; reason: 'typo'; suggestion: string };

const MAX_EMAIL = 254;
const MAX_LOCAL = 64;

// Dot-atom local part: no leading, trailing or consecutive dots.
const LOCAL_RE = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
// One DNS label: letters/digits/hyphens, no hyphen at either end, max 63 chars.
const LABEL_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
// Top-level domain: letters only (or punycode), at least 2 chars.
const TLD_RE = /^(?:[a-z]{2,24}|xn--[a-z0-9-]{2,59})$/;

/** Throwaway / temporary inbox providers. */
const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com', 'yopmail.com', 'yopmail.fr', 'yopmail.net', 'guerrillamail.com',
  'guerrillamail.net', 'guerrillamail.org', 'guerrillamailblock.com', 'sharklasers.com',
  'grr.la', '10minutemail.com', '10minutemail.net', 'tempmail.com', 'temp-mail.org',
  'temp-mail.io', 'tempmail.net', 'tempmailo.com', 'tempr.email', 'trashmail.com',
  'trashmail.de', 'getnada.com', 'nada.email', 'maildrop.cc', 'dispostable.com',
  'throwawaymail.com', 'fakeinbox.com', 'mailnesia.com', 'mintemail.com',
  'emailondeck.com', 'moakt.com', 'mohmal.com', 'spamgourmet.com', 'mailcatch.com',
  'jetable.org', 'crazymailing.com', 'mytemp.email', 'burnermail.io', 'mail-temp.com',
  'emailfake.com', 'fakemail.net', 'discard.email', 'inboxkitten.com', 'mailpoof.com',
  'example.com', 'example.org', 'example.net', 'test.com',
]);

/** Common misspellings of big providers → the intended domain. */
const DOMAIN_TYPOS: Record<string, string> = {
  'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmaill.com': 'gmail.com',
  'gamil.com': 'gmail.com', 'gnail.com': 'gmail.com', 'gmail.co': 'gmail.com',
  'gmail.cm': 'gmail.com', 'gmail.om': 'gmail.com', 'gmal.com': 'gmail.com',
  'gmil.com': 'gmail.com', 'gmail.fr': 'gmail.com',
  'hotmial.com': 'hotmail.com', 'hotmal.com': 'hotmail.com', 'hotmai.com': 'hotmail.com',
  'hotmail.co': 'hotmail.com', 'hotmil.com': 'hotmail.com', 'homail.com': 'hotmail.com',
  'hotmial.fr': 'hotmail.fr', 'hotmal.fr': 'hotmail.fr', 'hotmai.fr': 'hotmail.fr',
  'outlok.com': 'outlook.com', 'outloo.com': 'outlook.com', 'outlook.co': 'outlook.com',
  'outlok.fr': 'outlook.fr',
  'yahooo.com': 'yahoo.com', 'yaho.com': 'yahoo.com', 'yahoo.co': 'yahoo.com',
  'yahooo.fr': 'yahoo.fr', 'yaho.fr': 'yahoo.fr',
  'iclod.com': 'icloud.com', 'icoud.com': 'icloud.com', 'icloud.co': 'icloud.com',
  'wanado.fr': 'wanadoo.fr', 'wanadoo.com': 'wanadoo.fr', 'orange.com': 'orange.fr',
  'laposte.fr': 'laposte.net', 'live.co': 'live.com',
};

/** Mistyped ".com" endings (".con", ".cmo"…). */
const TLD_TYPOS: Record<string, string> = {
  con: 'com', cmo: 'com', ocm: 'com', comm: 'com', vom: 'com', xom: 'com', cpm: 'com',
  cim: 'com', clm: 'com', frr: 'fr', ft: 'fr', nte: 'net', ner: 'net', nett: 'net',
};

export function validateEmail(raw: string | undefined | null): EmailCheck {
  const value = (raw ?? '').trim();
  if (!value) return { ok: false, reason: 'missing' };
  if (value.length > MAX_EMAIL || /\s/.test(value)) return { ok: false, reason: 'format' };

  const at = value.lastIndexOf('@');
  if (at <= 0 || value.indexOf('@') !== at) return { ok: false, reason: 'format' };

  const local = value.slice(0, at);
  const domain = value.slice(at + 1).toLowerCase();
  if (local.length > MAX_LOCAL || !LOCAL_RE.test(local)) return { ok: false, reason: 'format' };

  const labels = domain.split('.');
  if (labels.length < 2 || !labels.every((l) => LABEL_RE.test(l))) return { ok: false, reason: 'format' };
  const tld = labels[labels.length - 1];
  if (!TLD_RE.test(tld)) return { ok: false, reason: 'format' };

  const typo = DOMAIN_TYPOS[domain];
  if (typo) return { ok: false, reason: 'typo', suggestion: `${local}@${typo}` };
  const tldFix = TLD_TYPOS[tld];
  if (tldFix) {
    return { ok: false, reason: 'typo', suggestion: `${local}@${[...labels.slice(0, -1), tldFix].join('.')}` };
  }

  // Block the provider itself and any of its subdomains.
  for (let i = 0; i < labels.length - 1; i++) {
    if (DISPOSABLE_DOMAINS.has(labels.slice(i).join('.'))) return { ok: false, reason: 'disposable' };
  }

  return { ok: true, email: `${local}@${domain}` };
}

export const isValidEmail = (raw: string | undefined | null) => validateEmail(raw).ok;
