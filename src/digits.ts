const EASTERN_DIGIT_MAP: Record<string, string> = {
  '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
  '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
  '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
  '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
};

const ARABIC_DIGIT_MAP: Record<string, string> = {
  '0': '٠', '1': '١', '2': '٢', '3': '٣', '4': '٤',
  '5': '٥', '6': '٦', '7': '٧', '8': '٨', '9': '٩',
};

/**
 * Convert Eastern Arabic-Indic and Persian digits to ASCII digits (0-9).
 */
export function toEnglishDigits(text: string): string {
  if (text === '') {
    return '';
  }

  return text.replace(/[٠-٩۰-۹]/g, (digit) => EASTERN_DIGIT_MAP[digit] ?? digit);
}

/**
 * Convert ASCII digits (0-9) to Eastern Arabic-Indic digits (٠-٩).
 */
export function toArabicDigits(text: string): string {
  if (text === '') {
    return '';
  }

  return text.replace(/[0-9]/g, (digit) => ARABIC_DIGIT_MAP[digit] ?? digit);
}
