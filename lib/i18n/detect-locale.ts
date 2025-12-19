import { fallbackLocale, normalizeLocale, isPrimaryLocale, type LocaleCode } from "./config";

export interface GeoInfo {
  country?: string | null;
}

// Map of country → preferred locale code (native language of that region).
// This enables automatic region-based language detection.
const countryToLocale: Record<string, LocaleCode> = {
  // English-speaking countries
  US: "en-us",
  GB: "en-us",
  AU: "en-us",
  CA: "en-us",
  NZ: "en-us",
  IE: "en-us",
  // Thai
  TH: "th-th",
  // French-speaking countries
  FR: "fr-fr",
  BE: "fr-fr",
  CH: "fr-fr",
  LU: "fr-fr",
  MC: "fr-fr",
  // Japanese
  JP: "ja-jp",
  // Philippines – default to Filipino
  PH: "fil-ph",
  // Hindi / India
  IN: "hi-in",
  // Iran – default to Farsi
  IR: "fa-ir",
  // Ukraine – default to Ukrainian
  UA: "uk-ua",
  // Spanish-speaking countries
  ES: "es-es",
  MX: "es-es",
  AR: "es-es",
  CO: "es-es",
  CL: "es-es",
  PE: "es-es",
  VE: "es-es",
  EC: "es-es",
  GT: "es-es",
  CU: "es-es",
  BO: "es-es",
  DO: "es-es",
  HN: "es-es",
  PY: "es-es",
  SV: "es-es",
  NI: "es-es",
  CR: "es-es",
  PA: "es-es",
  UY: "es-es",
  // Albanian
  AL: "sq-al",
  // Indonesian / Bahasa
  ID: "id-id",
  // Czech
  CZ: "cs-cz",
  // Danish
  DK: "da-dk",
  // Estonian
  EE: "et-ee",
  // Finnish
  FI: "fi-fi",
  // Greek
  GR: "el-gr",
  // Lithuanian
  LT: "lt-lt",
  // Polish-speaking
  PL: "pl-pl",
  // Portuguese‑speaking (default to Portugal)
  PT: "pt-pt",
  BR: "pt-pt", // Brazil also uses Portuguese
  // Romanian
  RO: "ro-ro",
  // Russian
  RU: "ru-ru",
  BY: "ru-ru", // Belarus
  KZ: "ru-ru", // Kazakhstan
  KG: "ru-ru", // Kyrgyzstan
  // Slovenian
  SI: "sl-si",
  // Italian-speaking
  IT: "it-it",
  SM: "it-it", // San Marino
  VA: "it-it", // Vatican
  // Norwegian
  NO: "no-no",
  // German-speaking
  DE: "de-de",
  AT: "de-de",
  LI: "de-de", // Liechtenstein
  // Turkish
  TR: "tr-tr",
  // Vietnamese
  VN: "vi-vn",
  // Korean
  KR: "ko-kr",
  // Swahili-speaking (default to Kenya)
  KE: "sw-ke",
  TZ: "sw-ke", // Tanzania also uses Swahili
  // Arabic-speaking (default to Saudi)
  SA: "ar-sa",
  AE: "ar-sa",
  KW: "ar-sa",
  QA: "ar-sa",
  BH: "ar-sa",
  OM: "ar-sa",
  YE: "ar-sa",
  JO: "ar-sa",
  LB: "ar-sa",
  SY: "ar-sa",
  IQ: "ar-sa",
  EG: "ar-sa",
  LY: "ar-sa",
  TN: "ar-sa",
  DZ: "ar-sa",
  MA: "ar-sa",
  SD: "ar-sa"
};

// Map language codes (without region) to preferred locale codes
const languageToLocale: Record<string, LocaleCode> = {
  en: "en-us",
  th: "th-th",
  fr: "fr-fr",
  hi: "hi-in",
  ml: "ml-in",
  mr: "mr-in",
  fa: "fa-ir",
  uk: "uk-ua",
  gu: "gu-in",
  fil: "fil-ph",
  ja: "ja-jp",
  es: "es-es",
  de: "de-de",
  it: "it-it",
  no: "no-no",
  pl: "pl-pl",
  sq: "sq-al",
  id: "id-id",
  cs: "cs-cz",
  da: "da-dk",
  et: "et-ee",
  fi: "fi-fi",
  el: "el-gr",
  lt: "lt-lt",
  pt: "pt-pt",
  ro: "ro-ro",
  ru: "ru-ru",
  sl: "sl-si",
  ta: "ta-in",
  te: "te-in",
  tr: "tr-tr",
  vi: "vi-vn",
  ar: "ar-sa",
  ko: "ko-kr",
  sw: "sw-ke"
};

function parseAcceptLanguage(header: string | null): LocaleCode | null {
  if (!header) return null;
  const parts = header.split(",");

  for (const part of parts) {
    const [langRange] = part.trim().split(";");
    
    // First try to normalize as-is (handles "en-US", "fr-FR", etc.)
    const normalized = normalizeLocale(langRange);
    if (normalized && isPrimaryLocale(normalized)) {
      return normalized;
    }
    
    // Extract just the language code (e.g., "en" from "en-US" or "en")
    const langMatch = langRange.toLowerCase().match(/^([a-z]{2,3})(?:[-_]([a-z]{2}))?/);
    if (langMatch) {
      const [, langCode] = langMatch;
      // Map language code to preferred locale
      if (languageToLocale[langCode]) {
        return languageToLocale[langCode];
      }
    }
  }

  return null;
}

export function detectPreferredLocale(params: {
  headers: Headers;
  geo?: GeoInfo;
}): LocaleCode {
  const { headers, geo } = params;

  // Priority 1: Country-based detection (region detection)
  // This is the primary method - detect user's country and use native language
  const countryHeader =
    headers.get("x-vercel-ip-country") ||
    headers.get("x-country-code") ||
    headers.get("cf-ipcountry") ||
    headers.get("x-geoip-country");
  
  const country = (geo?.country || countryHeader || "").toUpperCase().trim();

  if (country && countryToLocale[country]) {
    // Automatically return the native language for this region
    return countryToLocale[country];
  }

  // Priority 2: Browser language (Accept-Language header)
  // Fallback if country detection fails
  const acceptLanguage = headers.get("accept-language");
  const fromHeader = parseAcceptLanguage(acceptLanguage);
  if (fromHeader) return fromHeader;

  // Priority 3: Fallback to English (US)
  return fallbackLocale;
}


