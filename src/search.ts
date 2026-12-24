import { normalizeArabic } from './normalize.js';

/**
 * Check whether an Arabic text matches a search query after Arabic normalization.
 */
export function matchesArabic(text: string, query: string): boolean {
  const normalizedQuery = normalizeArabic(query);
  if (normalizedQuery === '') {
    return true;
  }

  const normalizedText = normalizeArabic(text);
  return normalizedText.includes(normalizedQuery);
}
