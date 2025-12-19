import type { LocaleCode } from "./config";

export interface FullLocaleInfo {
  code: LocaleCode;
  languageEnglishName: string;
  languageNativeName: string;
  defaultCountryEnglishName: string;
  defaultCountryNativeName: string;
}

// Central place that lists every first‑class locale we currently
// support with country‑specific content.
//
// If you add a new fully localised market (e.g. it-it for Italy),
// add it here as well as creating a messages.<locale>.ts file.
export const allLocales: FullLocaleInfo[] = [
  {
    code: "en-us",
    languageEnglishName: "English",
    languageNativeName: "English",
    defaultCountryEnglishName: "United States",
    defaultCountryNativeName: "United States"
  },
  {
    code: "th-th",
    languageEnglishName: "Thai",
    languageNativeName: "ไทย",
    defaultCountryEnglishName: "Thailand",
    defaultCountryNativeName: "ประเทศไทย"
  },
  {
    code: "fr-fr",
    languageEnglishName: "French",
    languageNativeName: "Français",
    defaultCountryEnglishName: "France",
    defaultCountryNativeName: "France"
  },
  {
    code: "es-es",
    languageEnglishName: "Spanish",
    languageNativeName: "Español",
    defaultCountryEnglishName: "Spain",
    defaultCountryNativeName: "España"
  },
  {
    code: "de-de",
    languageEnglishName: "German",
    languageNativeName: "Deutsch",
    defaultCountryEnglishName: "Germany",
    defaultCountryNativeName: "Deutschland"
  },
  {
    code: "it-it",
    languageEnglishName: "Italian",
    languageNativeName: "Italiano",
    defaultCountryEnglishName: "Italy",
    defaultCountryNativeName: "Italia"
  },
  {
    code: "no-no",
    languageEnglishName: "Norwegian",
    languageNativeName: "Norsk",
    defaultCountryEnglishName: "Norway",
    defaultCountryNativeName: "Norge"
  },
  {
    code: "pl-pl",
    languageEnglishName: "Polish",
    languageNativeName: "Polski",
    defaultCountryEnglishName: "Poland",
    defaultCountryNativeName: "Polska"
  },
  {
    code: "sq-al",
    languageEnglishName: "Albanian",
    languageNativeName: "Shqip",
    defaultCountryEnglishName: "Albania",
    defaultCountryNativeName: "Shqipëria"
  },
  {
    code: "id-id",
    languageEnglishName: "Indonesian",
    languageNativeName: "Bahasa Indonesia",
    defaultCountryEnglishName: "Indonesia",
    defaultCountryNativeName: "Indonesia"
  },
  {
    code: "cs-cz",
    languageEnglishName: "Czech",
    languageNativeName: "Čeština",
    defaultCountryEnglishName: "Czech Republic",
    defaultCountryNativeName: "Česko"
  },
  {
    code: "da-dk",
    languageEnglishName: "Danish",
    languageNativeName: "Dansk",
    defaultCountryEnglishName: "Denmark",
    defaultCountryNativeName: "Danmark"
  },
  {
    code: "et-ee",
    languageEnglishName: "Estonian",
    languageNativeName: "Eesti",
    defaultCountryEnglishName: "Estonia",
    defaultCountryNativeName: "Eesti"
  },
  {
    code: "fi-fi",
    languageEnglishName: "Finnish",
    languageNativeName: "Suomi",
    defaultCountryEnglishName: "Finland",
    defaultCountryNativeName: "Suomi"
  },
  {
    code: "el-gr",
    languageEnglishName: "Greek",
    languageNativeName: "Ελληνικά",
    defaultCountryEnglishName: "Greece",
    defaultCountryNativeName: "Ελλάδα"
  },
  {
    code: "lt-lt",
    languageEnglishName: "Lithuanian",
    languageNativeName: "Lietuvių",
    defaultCountryEnglishName: "Lithuania",
    defaultCountryNativeName: "Lietuva"
  },
  {
    code: "pt-pt",
    languageEnglishName: "Portuguese",
    languageNativeName: "Português",
    defaultCountryEnglishName: "Portugal",
    defaultCountryNativeName: "Portugal"
  },
  {
    code: "ro-ro",
    languageEnglishName: "Romanian",
    languageNativeName: "Română",
    defaultCountryEnglishName: "Romania",
    defaultCountryNativeName: "România"
  },
  {
    code: "ru-ru",
    languageEnglishName: "Russian",
    languageNativeName: "Русский",
    defaultCountryEnglishName: "Russia",
    defaultCountryNativeName: "Россия"
  },
  {
    code: "sl-si",
    languageEnglishName: "Slovenian",
    languageNativeName: "Slovenščina",
    defaultCountryEnglishName: "Slovenia",
    defaultCountryNativeName: "Slovenija"
  },
  {
    code: "ta-in",
    languageEnglishName: "Tamil",
    languageNativeName: "தமிழ்",
    defaultCountryEnglishName: "India",
    defaultCountryNativeName: "இந்தியா"
  },
  {
    code: "te-in",
    languageEnglishName: "Telugu",
    languageNativeName: "తెలుగు",
    defaultCountryEnglishName: "India",
    defaultCountryNativeName: "భారతదేశం"
  },
  {
    code: "tr-tr",
    languageEnglishName: "Turkish",
    languageNativeName: "Türkçe",
    defaultCountryEnglishName: "Turkey",
    defaultCountryNativeName: "Türkiye"
  },
  {
    code: "vi-vn",
    languageEnglishName: "Vietnamese",
    languageNativeName: "Tiếng Việt",
    defaultCountryEnglishName: "Vietnam",
    defaultCountryNativeName: "Việt Nam"
  },
  {
    code: "ja-jp",
    languageEnglishName: "Japanese",
    languageNativeName: "日本語",
    defaultCountryEnglishName: "Japan",
    defaultCountryNativeName: "日本"
  },
  {
    code: "ar-sa",
    languageEnglishName: "Arabic",
    languageNativeName: "العربية",
    defaultCountryEnglishName: "Saudi Arabia",
    defaultCountryNativeName: "المملكة العربية السعودية"
  },
  {
    code: "fa-ir",
    languageEnglishName: "Farsi",
    languageNativeName: "فارسی",
    defaultCountryEnglishName: "Iran",
    defaultCountryNativeName: "ایران"
  },
  {
    code: "uk-ua",
    languageEnglishName: "Ukrainian",
    languageNativeName: "Українська",
    defaultCountryEnglishName: "Ukraine",
    defaultCountryNativeName: "Україна"
  },
  {
    code: "hi-in",
    languageEnglishName: "Hindi",
    languageNativeName: "हिन्दी",
    defaultCountryEnglishName: "India",
    defaultCountryNativeName: "भारत"
  },
  {
    code: "ml-in",
    languageEnglishName: "Malayalam",
    languageNativeName: "മലയാളം",
    defaultCountryEnglishName: "India",
    defaultCountryNativeName: "ഇന്ത്യ"
  },
  {
    code: "mr-in",
    languageEnglishName: "Marathi",
    languageNativeName: "मराठी",
    defaultCountryEnglishName: "India",
    defaultCountryNativeName: "भारत"
  },
  {
    code: "gu-in",
    languageEnglishName: "Gujarati",
    languageNativeName: "ગુજરાતી",
    defaultCountryEnglishName: "India",
    defaultCountryNativeName: "ભારત"
  },
  {
    code: "fil-ph",
    languageEnglishName: "Filipino",
    languageNativeName: "Filipino",
    defaultCountryEnglishName: "Philippines",
    defaultCountryNativeName: "Pilipinas"
  },
  {
    code: "ko-kr",
    languageEnglishName: "Korean",
    languageNativeName: "한국어",
    defaultCountryEnglishName: "South Korea",
    defaultCountryNativeName: "대한민국"
  },
  {
    code: "sw-ke",
    languageEnglishName: "Swahili",
    languageNativeName: "Kiswahili",
    defaultCountryEnglishName: "Kenya",
    defaultCountryNativeName: "Kenya"
  }
];


