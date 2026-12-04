import type { EmailCheck } from './emailValidation';
import type { PhoneCheck } from './phoneLimits';

type Lang = 'fr' | 'en' | 'es';

const EMAIL: Record<Lang, { missing: string; format: string; disposable: string; typo: (s: string) => string }> = {
  fr: {
    missing: 'Veuillez saisir votre adresse e-mail.',
    format: 'Adresse e-mail invalide. Exemple : nom@clinique.fr',
    disposable: 'Les adresses e-mail temporaires ne sont pas acceptées. Merci d’utiliser votre e-mail professionnel.',
    typo: (s) => `Adresse e-mail incorrecte. Vouliez-vous dire ${s} ?`,
  },
  en: {
    missing: 'Please enter your email address.',
    format: 'Invalid email address. Example: name@clinic.com',
    disposable: 'Temporary email addresses are not accepted. Please use your professional email.',
    typo: (s) => `This email looks mistyped. Did you mean ${s}?`,
  },
  es: {
    missing: 'Introduzca su dirección de correo electrónico.',
    format: 'Correo electrónico no válido. Ejemplo: nombre@clinica.es',
    disposable: 'No se aceptan direcciones de correo temporales. Utilice su correo profesional.',
    typo: (s) => `El correo parece incorrecto. ¿Quiso decir ${s}?`,
  },
};

const PHONE: Record<Lang, { type: string; fake: string }> = {
  fr: {
    type: 'Ce type de numéro (surtaxé, messagerie…) n’est pas accepté. Indiquez un mobile ou un fixe.',
    fake: 'Ce numéro ne semble pas réel. Merci d’indiquer un numéro sur lequel nous pouvons vous joindre.',
  },
  en: {
    type: 'This type of number (premium-rate, voicemail…) is not accepted. Please enter a mobile or landline.',
    fake: 'This number does not look real. Please enter a number we can reach you on.',
  },
  es: {
    type: 'Este tipo de número (tarificación especial, buzón de voz…) no se acepta. Indique un móvil o un fijo.',
    fake: 'Este número no parece real. Indique un número en el que podamos contactarle.',
  },
};

/** Localized message for a failed email check. */
export function emailErrorMessage(check: EmailCheck, lang: Lang): string | null {
  // `in` narrows without strictNullChecks (this project compiles without strict mode).
  if (!('reason' in check)) return null;
  const m = EMAIL[lang];
  if ('suggestion' in check) return m.typo(check.suggestion);
  return m[check.reason as 'missing' | 'format' | 'disposable'];
}

/**
 * Localized message for a failed phone check. `missing` / `invalid` use the
 * caller's existing wording (passed in) so each form keeps its own copy.
 */
export function phoneErrorMessage(
  check: PhoneCheck,
  lang: Lang,
  own: { missing: string; invalid: string },
): string | null {
  if (!('reason' in check)) return null;
  if (check.reason === 'missing' || check.reason === 'invalid') return own[check.reason];
  return PHONE[lang][check.reason];
}
