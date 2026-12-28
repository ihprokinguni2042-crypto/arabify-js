import { toEnglishDigits } from './digits.js';

export type ArabCountryCode = 'EG' | 'SA' | 'AE' | 'KW' | 'QA' | 'BH' | 'OM' | 'JO';

export interface ArabicTextOptions {
  allowNumbers?: boolean;
  allowPunctuation?: boolean;
}

const PHONE_PATTERNS: Record<ArabCountryCode, RegExp> = {
  EG: /^(?:\+20|0)?1[0125]\d{8}$/,
  SA: /^(?:\+966|0)?5\d{8}$/,
  AE: /^(?:\+971|0)?5[024568]\d{7}$/,
  KW: /^(?:\+965)?[569]\d{7}$/,
  QA: /^(?:\+974)?[3567]\d{7}$/,
  BH: /^(?:\+973)?[36]\d{7}$/,
  OM: /^(?:\+968)?[79]\d{7}$/,
  JO: /^(?:\+962|0)?7[789]\d{7}$/,
};

const ALL_COUNTRIES = Object.keys(PHONE_PATTERNS) as ArabCountryCode[];

/**
 * Check whether a string contains Arabic text only (with optional digits and punctuation).
 */
export function isArabicText(value: string, options: ArabicTextOptions = {}): boolean {
  if (typeof value !== 'string' || value.trim() === '') {
    return false;
  }

  const { allowNumbers = false, allowPunctuation = false } = options;

  let allowed = '\\p{Script=Arabic}\\s';
  if (allowNumbers) {
    allowed += '0-9\\u0660-\\u0669\\u06F0-\\u06F9';
  }
  if (allowPunctuation) {
    allowed += '.,!?:;\'"()\\-–—،؛؟';
  }

  const pattern = new RegExp(`^[${allowed}]+$`, 'u');
  return pattern.test(value);
}

/**
 * Clean a phone number string into ASCII digits with an optional leading +.
 */
export function normalizeArabPhone(phone: string): string {
  let cleaned = toEnglishDigits(phone.trim()).replace(/[\s\-().]+/g, '');
  if (cleaned.startsWith('00')) {
    cleaned = `+${cleaned.slice(2)}`;
  }
  return cleaned;
}

/**
 * Validate mobile phone numbers for Egypt and major GCC/Levant markets.
 */
export function isValidArabPhone(
  phone: string,
  countries: readonly ArabCountryCode[] = ALL_COUNTRIES,
): boolean {
  if (typeof phone !== 'string' || phone.trim() === '') {
    return false;
  }

  const normalized = normalizeArabPhone(phone);

  return countries.some((code) => {
    // Own-property check only: PHONE_PATTERNS["constructor"] would
    // otherwise resolve to the inherited Object constructor (no .test).
    const pattern = Object.hasOwn(PHONE_PATTERNS, code)
      ? PHONE_PATTERNS[code]
      : undefined;
    return pattern !== undefined && pattern.test(normalized);
  });
}
