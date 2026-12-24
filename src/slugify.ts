import { toEnglishDigits } from './digits.js';
import { removeTashkeel, removeTatweel } from './normalize.js';

export interface ArabicSlugifyOptions {
  separator?: string;
  transliterate?: boolean;
}

const TRANSLITERATION_MAP: Record<string, string> = {
  ا: 'a', أ: 'a', إ: 'a', آ: 'a', ٱ: 'a',
  ب: 'b', ت: 't', ث: 'th', ج: 'j', ح: 'h',
  خ: 'kh', د: 'd', ذ: 'dh', ر: 'r', ز: 'z',
  س: 's', ش: 'sh', ص: 's', ض: 'd', ط: 't',
  ظ: 'z', ع: 'a', غ: 'gh', ف: 'f', ق: 'q',
  ك: 'k', ل: 'l', م: 'm', ن: 'n', ه: 'h',
  ة: 'h', و: 'w', ؤ: 'w', ي: 'y', ى: 'y',
  ئ: 'y', ء: 'a',
};

/**
 * Generate a clean SEO-friendly slug from Arabic or mixed Arabic/English titles.
 */
export function arabicSlugify(
  text: string,
  options: ArabicSlugifyOptions = {},
): string {
  const { separator = '-', transliterate = false } = options;

  let processed = toEnglishDigits(removeTatweel(removeTashkeel(text))).toLowerCase();

  if (transliterate) {
    processed = Array.from(processed)
      .map((char) => TRANSLITERATION_MAP[char] ?? char)
      .join('');
    processed = processed.replace(/[^a-z0-9\s-]/g, '');
  } else {
    processed = processed.replace(/[^\p{Script=Arabic}a-z0-9\s-]/gu, '');
  }

  const escapedSeparator = separator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  return processed
    .trim()
    .replace(/[\s_-]+/g, separator)
    .replace(new RegExp(`^${escapedSeparator}+|${escapedSeparator}+$`, 'g'), '');
}
