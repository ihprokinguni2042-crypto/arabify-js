export interface NormalizeArabicOptions {
  removeTashkeel?: boolean;
  removeTatweel?: boolean;
  normalizeAlef?: boolean;
  normalizeTaaMarbuta?: boolean;
  normalizeAlefMaksura?: boolean;
  collapseWhitespace?: boolean;
}

const TASHKEEL_REGEX = /[\u0610-\u061A\u064B-\u065F\u0670]/g;
const TATWEEL_REGEX = /\u0640/g;
const ALEF_REGEX = /[أإآٱ]/g;

/**
 * Remove Arabic diacritics (tashkeel).
 */
export function removeTashkeel(text: string): string {
  return text.replace(TASHKEEL_REGEX, '');
}

/**
 * Remove tatweel / kashida elongation characters.
 */
export function removeTatweel(text: string): string {
  return text.replace(TATWEEL_REGEX, '');
}

/**
 * Normalize Arabic text for reliable comparison, search, and indexing.
 */
export function normalizeArabic(
  text: string,
  options: NormalizeArabicOptions = {},
): string {
  if (text === '') {
    return '';
  }

  const {
    removeTashkeel: stripTashkeel = true,
    removeTatweel: stripTatweel = true,
    normalizeAlef = true,
    normalizeTaaMarbuta = true,
    normalizeAlefMaksura = true,
    collapseWhitespace = true,
  } = options;

  let result = text;

  if (stripTashkeel) {
    result = removeTashkeel(result);
  }

  if (stripTatweel) {
    result = removeTatweel(result);
  }

  if (normalizeAlef) {
    result = result.replace(ALEF_REGEX, 'ا');
  }

  if (normalizeTaaMarbuta) {
    result = result.replace(/ة/g, 'ه');
  }

  if (normalizeAlefMaksura) {
    result = result.replace(/ى/g, 'ي');
  }

  if (collapseWhitespace) {
    result = result.replace(/\s+/g, ' ').trim();
  }

  return result;
}
