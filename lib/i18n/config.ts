export type LocaleCode = string; // BCP-47 style, e.g. "en-us", "th-th"

export interface LocaleDefinition {
  code: LocaleCode;
  label: string;
  englishName: string;
  countryHint?: string; // e.g. "US", "TH"
  isPrimary?: boolean;
}

// Core locales we explicitly optimize for SEO and UI.
export const primaryLocales: LocaleDefinition[] = [
  {
    code: "en-us",
    label: "English (US)",
    englishName: "English (United States)",
    countryHint: "US",
    isPrimary: true
  },
  {
    code: "th-th",
    label: "ไทย",
    englishName: "Thai (Thailand)",
    countryHint: "TH",
    isPrimary: true
  },
  {
    code: "fr-fr",
    label: "Français",
    englishName: "French (France)",
    countryHint: "FR",
    isPrimary: true
  },
  {
    code: "hi-in",
    label: "हिन्दी",
    englishName: "Hindi (India)",
    countryHint: "IN",
    isPrimary: true
  },
  {
    code: "ml-in",
    label: "മലയാളം",
    englishName: "Malayalam (India)",
    countryHint: "IN",
    isPrimary: true
  },
  {
    code: "mr-in",
    label: "मराठी",
    englishName: "Marathi (India)",
    countryHint: "IN",
    isPrimary: true
  },
  {
    code: "gu-in",
    label: "ગુજરાતી",
    englishName: "Gujarati (India)",
    countryHint: "IN",
    isPrimary: true
  },
  {
    code: "fil-ph",
    label: "Filipino",
    englishName: "Filipino (Philippines)",
    countryHint: "PH",
    isPrimary: true
  },
  {
    code: "ja-jp",
    label: "日本語",
    englishName: "Japanese (Japan)",
    countryHint: "JP",
    isPrimary: true
  },
  {
    code: "es-es",
    label: "Español",
    englishName: "Spanish (Spain/Latin America)",
    countryHint: "ES",
    isPrimary: true
  },
  {
    code: "de-de",
    label: "Deutsch",
    englishName: "German (Germany)",
    countryHint: "DE",
    isPrimary: true
  },
  {
    code: "it-it",
    label: "Italiano",
    englishName: "Italian (Italy)",
    countryHint: "IT",
    isPrimary: true
  },
  {
    code: "no-no",
    label: "Norsk",
    englishName: "Norwegian (Norway)",
    countryHint: "NO",
    isPrimary: true
  },
  {
    code: "pl-pl",
    label: "Polski",
    englishName: "Polish (Poland)",
    countryHint: "PL",
    isPrimary: true
  },
  {
    code: "sq-al",
    label: "Shqip",
    englishName: "Albanian (Albania)",
    countryHint: "AL",
    isPrimary: true
  },
  {
    code: "id-id",
    label: "Bahasa Indonesia",
    englishName: "Indonesian (Indonesia)",
    countryHint: "ID",
    isPrimary: true
  },
  {
    code: "cs-cz",
    label: "Čeština",
    englishName: "Czech (Czechia)",
    countryHint: "CZ",
    isPrimary: true
  },
  {
    code: "da-dk",
    label: "Dansk",
    englishName: "Danish (Denmark)",
    countryHint: "DK",
    isPrimary: true
  },
  {
    code: "et-ee",
    label: "Eesti",
    englishName: "Estonian (Estonia)",
    countryHint: "EE",
    isPrimary: true
  },
  {
    code: "fi-fi",
    label: "Suomi",
    englishName: "Finnish (Finland)",
    countryHint: "FI",
    isPrimary: true
  },
  {
    code: "el-gr",
    label: "Ελληνικά",
    englishName: "Greek (Greece)",
    countryHint: "GR",
    isPrimary: true
  },
  {
    code: "lt-lt",
    label: "Lietuvių",
    englishName: "Lithuanian (Lithuania)",
    countryHint: "LT",
    isPrimary: true
  },
  {
    code: "pt-pt",
    label: "Português",
    englishName: "Portuguese (Portugal)",
    countryHint: "PT",
    isPrimary: true
  },
  {
    code: "ro-ro",
    label: "Română",
    englishName: "Romanian (Romania)",
    countryHint: "RO",
    isPrimary: true
  },
  {
    code: "ru-ru",
    label: "Русский",
    englishName: "Russian (Russia)",
    countryHint: "RU",
    isPrimary: true
  },
  {
    code: "sl-si",
    label: "Slovenščina",
    englishName: "Slovenian (Slovenia)",
    countryHint: "SI",
    isPrimary: true
  },
  {
    code: "ta-in",
    label: "தமிழ்",
    englishName: "Tamil (India)",
    countryHint: "IN",
    isPrimary: true
  },
  {
    code: "te-in",
    label: "తెలుగు",
    englishName: "Telugu (India)",
    countryHint: "IN",
    isPrimary: true
  },
  {
    code: "tr-tr",
    label: "Türkçe",
    englishName: "Turkish (Türkiye)",
    countryHint: "TR",
    isPrimary: true
  },
  {
    code: "vi-vn",
    label: "Tiếng Việt",
    englishName: "Vietnamese (Vietnam)",
    countryHint: "VN",
    isPrimary: true
  },
  {
    code: "ar-sa",
    label: "العربية",
    englishName: "Arabic (Saudi Arabia)",
    countryHint: "SA",
    isPrimary: true
  },
  {
    code: "fa-ir",
    label: "فارسی",
    englishName: "Farsi (Iran)",
    countryHint: "IR",
    isPrimary: true
  },
  {
    code: "uk-ua",
    label: "Українська",
    englishName: "Ukrainian (Ukraine)",
    countryHint: "UA",
    isPrimary: true
  },
  {
    code: "ko-kr",
    label: "한국어",
    englishName: "Korean (South Korea)",
    countryHint: "KR",
    isPrimary: true
  },
  {
    code: "sw-ke",
    label: "Kiswahili",
    englishName: "Swahili (Kenya)",
    countryHint: "KE",
    isPrimary: true
  }
];

export const fallbackLocale: LocaleCode = "en-us";

export function normalizeLocale(raw: string | null | undefined): LocaleCode | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Only treat typical language tags as locales (e.g. en, en-US, fr-FR).
  const languageLike = /^[A-Za-z]{2,3}([_-][A-Za-z]{2})?$/;
  if (!languageLike.test(trimmed)) {
    return null;
  }

  const lower = trimmed.toLowerCase();

  // Convert e.g. "en-US" → "en-us"
  if (lower.includes("_")) {
    const [lang, region] = lower.split("_");
    return `${lang}-${region}` as LocaleCode;
  }
  if (lower.includes("-")) {
    const [lang, region] = lower.split("-");
    if (region) return `${lang}-${region}` as LocaleCode;
  }

  // Only language, no region → duplicate language as region (en → en-en)
  return `${lower}-${lower}` as LocaleCode;
}

export function getPrimaryLocales(): LocaleDefinition[] {
  return primaryLocales;
}

export function isPrimaryLocale(locale: LocaleCode): boolean {
  return primaryLocales.some((l) => l.code === locale);
}


