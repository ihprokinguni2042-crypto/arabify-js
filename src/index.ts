export { normalizeArabic, removeTashkeel, removeTatweel } from './normalize.js';
export type { NormalizeArabicOptions } from './normalize.js';

export { toArabicDigits, toEnglishDigits } from './digits.js';

export { isArabicText, isValidArabPhone, normalizeArabPhone } from './validation.js';
export type { ArabCountryCode, ArabicTextOptions } from './validation.js';

export { arabicSlugify } from './slugify.js';
export type { ArabicSlugifyOptions } from './slugify.js';

export { matchesArabic } from './search.js';
