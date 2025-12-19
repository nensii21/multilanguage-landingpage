import type { LocaleCode } from "../i18n/config";

// Region‑specific hero photography for chefs and restaurants.
// These use hosted stock photos so you do NOT need local image files.
// All URLs are on images.pexels.com, which is already whitelisted in next.config.mjs.

const heroImagesByLocale: Record<LocaleCode, string> = {
  // US / default – North American chef in modern restaurant
  "en-us":
    "https://images.pexels.com/photos/1267321/pexels-photo-1267321.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // France – French chef plating food
  "fr-fr":
    "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Thailand – Thai chef in busy restaurant kitchen
  "th-th":
    "https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // India (Hindi) – Indian chef plating food in modern restaurant
  "hi-in":
    "https://images.pexels.com/photos/1117862/pexels-photo-1117862.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // India (Malayalam) – Indian chef in restaurant kitchen
  "ml-in":
    "https://images.pexels.com/photos/1415734/pexels-photo-1415734.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // India (Marathi) – Indian chef plating food in modern restaurant
  "mr-in":
    "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // India (Gujarati) – Indian restaurant interior
  "gu-in":
    "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Philippines – Filipino chef preparing food
  "fil-ph":
    "https://images.pexels.com/photos/1552641/pexels-photo-1552641.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Japan – Japanese chef in kitchen
  "ja-jp":
    "https://images.pexels.com/photos/2092906/pexels-photo-2092906.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Spain – European chef team in restaurant kitchen
  "es-es":
    "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Germany – European chef in modern restaurant
  "de-de":
    "https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Italy – Italian chef preparing food
  "it-it":
    "https://images.pexels.com/photos/876464/pexels-photo-876464.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Norway – Nordic chef in restaurant kitchen
  "no-no":
    "https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Poland – European chef cooking
  "pl-pl":
    "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Saudi Arabia / Arabic – Middle Eastern chef with traditional dishes
  "ar-sa":
    "https://images.pexels.com/photos/6546429/pexels-photo-6546429.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Iran / Farsi – Persian chef with traditional food
  "fa-ir":
    "https://images.pexels.com/photos/3338497/pexels-photo-3338497.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Ukraine – European chef preparing dishes in restaurant kitchen
  "uk-ua":
    "https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Albania – European restaurant with chef
  "sq-al":
    "https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Indonesia – Southeast Asian chef cooking
  "id-id":
    "https://images.pexels.com/photos/1415734/pexels-photo-1415734.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Czech Republic – European chef in kitchen
  "cs-cz":
    "https://images.pexels.com/photos/3184192/pexels-photo-3184192.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Denmark – Nordic restaurant with chef
  "da-dk":
    "https://images.pexels.com/photos/239975/pexels-photo-239975.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Estonia – European restaurant kitchen with chef
  "et-ee":
    "https://images.pexels.com/photos/3184192/pexels-photo-3184192.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Finland – Nordic chef cooking
  "fi-fi":
    "https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Greece – Mediterranean chef in restaurant
  "el-gr":
    "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Lithuania – European chef in restaurant
  "lt-lt":
    "https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Portugal – European chef in warm restaurant kitchen
  "pt-pt":
    "https://images.pexels.com/photos/2664216/pexels-photo-2664216.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Romania – European chef in restaurant
  "ro-ro":
    "https://images.pexels.com/photos/239975/pexels-photo-239975.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Russia – European chef cooking
  "ru-ru":
    "https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Slovenia – European restaurant kitchen with chef
  "sl-si":
    "https://images.pexels.com/photos/3184192/pexels-photo-3184192.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Tamil (India) – Indian chef in restaurant kitchen
  "ta-in":
    "https://images.pexels.com/photos/1415734/pexels-photo-1415734.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Telugu (India) – Indian restaurant with chef
  "te-in":
    "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Turkey – Turkish chef cooking
  "tr-tr":
    "https://images.pexels.com/photos/2629786/pexels-photo-2629786.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Vietnam – Southeast Asian chef in restaurant kitchen
  "vi-vn":
    "https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg?auto=compress&cs=tinysrgb&w=1200"
,

  // Korea – chef plating Korean dishes in restaurant kitchen
  "ko-kr":
    "https://images.pexels.com/photos/2092906/pexels-photo-2092906.jpeg?auto=compress&cs=tinysrgb&w=1200",

  // Kenya / Swahili – African chef in restaurant kitchen
  "sw-ke":
    "https://images.pexels.com/photos/1415734/pexels-photo-1415734.jpeg?auto=compress&cs=tinysrgb&w=1200"
};



const defaultHeroImage = heroImagesByLocale["en-us"];

const languageFallbackImages: Record<string, string> = {
  en: heroImagesByLocale["en-us"],
  fr: heroImagesByLocale["fr-fr"],
  th: heroImagesByLocale["th-th"],
  hi: heroImagesByLocale["hi-in"],
  ml: heroImagesByLocale["ml-in"],
  mr: heroImagesByLocale["mr-in"],
  gu: heroImagesByLocale["gu-in"],
  fil: heroImagesByLocale["fil-ph"],
  ja: heroImagesByLocale["ja-jp"],
  es: heroImagesByLocale["es-es"],
  de: heroImagesByLocale["de-de"],
  it: heroImagesByLocale["it-it"],
  no: heroImagesByLocale["no-no"],
  pl: heroImagesByLocale["pl-pl"],
  ar: heroImagesByLocale["ar-sa"],
  fa: heroImagesByLocale["fa-ir"],
  uk: heroImagesByLocale["uk-ua"],
  sq: heroImagesByLocale["sq-al"],
  id: heroImagesByLocale["id-id"],
  cs: heroImagesByLocale["cs-cz"],
  da: heroImagesByLocale["da-dk"],
  et: heroImagesByLocale["et-ee"],
  fi: heroImagesByLocale["fi-fi"],
  el: heroImagesByLocale["el-gr"],
  lt: heroImagesByLocale["lt-lt"],
  pt: heroImagesByLocale["pt-pt"],
  ro: heroImagesByLocale["ro-ro"],
  ru: heroImagesByLocale["ru-ru"],
  sl: heroImagesByLocale["sl-si"],
  ta: heroImagesByLocale["ta-in"],
  te: heroImagesByLocale["te-in"],
  tr: heroImagesByLocale["tr-tr"],
  vi: heroImagesByLocale["vi-vn"],
  ko: heroImagesByLocale["ko-kr"],
  sw: heroImagesByLocale["sw-ke"]
};

export function getHeroImageUrl(opts: {
  locale: LocaleCode;
  country?: string | null;
}): string {
  const { locale } = opts;
  const normalized = locale.toLowerCase() as LocaleCode;

  // 1) Exact locale match (language + region).
  if (heroImagesByLocale[normalized]) {
    return heroImagesByLocale[normalized];
  }

  // 2) Fallback by language only (e.g. it-it → it).
  const lang = normalized.split("-")[0];
  if (languageFallbackImages[lang]) {
    return languageFallbackImages[lang];
  }

  // 3) Global default hero image.
  return defaultHeroImage;
}

// Separate imagery for the dedicated online ordering section:
// more guest‑facing, showing people dining / enjoying food.
const orderingImagesByLocale: Record<LocaleCode, string> = {
  "en-us":
    "https://images.pexels.com/photos/3184192/pexels-photo-3184192.jpeg?auto=compress&cs=tinysrgb&w=1200", // customers dining in restaurant, US style
  "fr-fr":
    "https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg?auto=compress&cs=tinysrgb&w=1200", // French restaurant dining scene
  "th-th":
    "https://images.pexels.com/photos/3338536/pexels-photo-3338536.jpeg?auto=compress&cs=tinysrgb&w=1200", // Thai restaurant dining table
  "hi-in":
    "https://images.pexels.com/photos/1833349/pexels-photo-1833349.jpeg?auto=compress&cs=tinysrgb&w=1200", // Indian restaurant group dining
  "ml-in":
    "https://images.pexels.com/photos/1833349/pexels-photo-1833349.jpeg?auto=compress&cs=tinysrgb&w=1200", // Indian restaurant group dining (Malayalam locale)
  "mr-in":
    "https://images.pexels.com/photos/1833349/pexels-photo-1833349.jpeg?auto=compress&cs=tinysrgb&w=1200", // Indian restaurant group dining (Marathi locale)
  "gu-in":
    "https://images.pexels.com/photos/1833349/pexels-photo-1833349.jpeg?auto=compress&cs=tinysrgb&w=1200", // Indian restaurant group dining (Gujarati locale)
  "fil-ph":
    "https://images.pexels.com/photos/8889403/pexels-photo-8889403.jpeg?auto=compress&cs=tinysrgb&w=1200", // Filipino restaurant group dining
  "ja-jp":
    "https://images.pexels.com/photos/2092908/pexels-photo-2092908.jpeg?auto=compress&cs=tinysrgb&w=1200", // Japanese restaurant dining group (clear)
  "es-es":
    "https://images.pexels.com/photos/3184198/pexels-photo-3184198.jpeg?auto=compress&cs=tinysrgb&w=1200", // Spanish restaurant dining / Tapas
  "de-de":
    "https://images.pexels.com/photos/5531523/pexels-photo-5531523.jpeg?auto=compress&cs=tinysrgb&w=1200", // European restaurant group dining
  "it-it":
    "https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg?auto=compress&cs=tinysrgb&w=1200", // Italian restaurant dining scene (brighter)
  "no-no":
    "https://images.pexels.com/photos/5531523/pexels-photo-5531523.jpeg?auto=compress&cs=tinysrgb&w=1200", // Nordic restaurant dining scene
  "pl-pl":
    "https://images.pexels.com/photos/5531523/pexels-photo-5531523.jpeg?auto=compress&cs=tinysrgb&w=1200", // European restaurant dining scene (Poland)
  "ar-sa":
    "https://images.pexels.com/photos/6287467/pexels-photo-6287467.jpeg?auto=compress&cs=tinysrgb&w=1200", // Middle‑Eastern restaurant family dining
  "fa-ir":
    "https://images.pexels.com/photos/3338499/pexels-photo-3338499.jpeg?auto=compress&cs=tinysrgb&w=1200", // Persian family dining scene (Iran)
  "uk-ua":
    "https://images.pexels.com/photos/5531523/pexels-photo-5531523.jpeg?auto=compress&cs=tinysrgb&w=1200", // European restaurant group dining (Ukraine)
  "sq-al":
    "https://images.pexels.com/photos/5531523/pexels-photo-5531523.jpeg?auto=compress&cs=tinysrgb&w=1200", // European restaurant dining scene
  "id-id":
    "https://images.pexels.com/photos/1833349/pexels-photo-1833349.jpeg?auto=compress&cs=tinysrgb&w=1200", // Asian restaurant group dining
  "cs-cz":
    "https://images.pexels.com/photos/5531523/pexels-photo-5531523.jpeg?auto=compress&cs=tinysrgb&w=1200", // European restaurant group dining
  "da-dk":
    "https://images.pexels.com/photos/5531523/pexels-photo-5531523.jpeg?auto=compress&cs=tinysrgb&w=1200", // Nordic restaurant dining scene
  "et-ee":
    "https://images.pexels.com/photos/5531523/pexels-photo-5531523.jpeg?auto=compress&cs=tinysrgb&w=1200", // European restaurant dining scene
  "fi-fi":
    "https://images.pexels.com/photos/5531523/pexels-photo-5531523.jpeg?auto=compress&cs=tinysrgb&w=1200", // Nordic restaurant dining scene
  "el-gr":
    "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1200", // Mediterranean restaurant dining scene (visible)
  "lt-lt":
    "https://images.pexels.com/photos/5531523/pexels-photo-5531523.jpeg?auto=compress&cs=tinysrgb&w=1200", // European restaurant dining scene
  "pt-pt":
    "https://images.pexels.com/photos/2664216/pexels-photo-2664216.jpeg?auto=compress&cs=tinysrgb&w=1200", // European restaurant dining scene (Portugal)
  "ro-ro":
    "https://images.pexels.com/photos/5531523/pexels-photo-5531523.jpeg?auto=compress&cs=tinysrgb&w=1200", // European restaurant dining scene
  "ru-ru":
    "https://images.pexels.com/photos/5531523/pexels-photo-5531523.jpeg?auto=compress&cs=tinysrgb&w=1200", // European restaurant dining scene
  "sl-si":
    "https://images.pexels.com/photos/5531523/pexels-photo-5531523.jpeg?auto=compress&cs=tinysrgb&w=1200", // European restaurant dining scene
  "ta-in":
    "https://images.pexels.com/photos/1833349/pexels-photo-1833349.jpeg?auto=compress&cs=tinysrgb&w=1200", // Indian restaurant group dining
  "te-in":
    "https://images.pexels.com/photos/1833349/pexels-photo-1833349.jpeg?auto=compress&cs=tinysrgb&w=1200", // Indian restaurant group dining
  "tr-tr":
    "https://images.pexels.com/photos/2629786/pexels-photo-2629786.jpeg?auto=compress&cs=tinysrgb&w=1200", // Middle-Eastern restaurant dining scene (clear)
  "vi-vn":
    "https://images.pexels.com/photos/3338536/pexels-photo-3338536.jpeg?auto=compress&cs=tinysrgb&w=1200", // Asian restaurant dining scene
  "ko-kr":
    "https://images.pexels.com/photos/8888885/pexels-photo-8888885.jpeg?auto=compress&cs=tinysrgb&w=1200", // Korean table with food and diners
  "sw-ke":
    "https://images.pexels.com/photos/1833349/pexels-photo-1833349.jpeg?auto=compress&cs=tinysrgb&w=1200" // African restaurant group dining
};

const defaultOrderingImage = orderingImagesByLocale["en-us"];

export function getOrderingImageUrl(opts: {
  locale: LocaleCode;
  country?: string | null;
}): string {
  const { locale } = opts;
  const normalized = locale.toLowerCase() as LocaleCode;

  if (orderingImagesByLocale[normalized]) {
    return orderingImagesByLocale[normalized];
  }

  const lang = normalized.split("-")[0];
  if (languageFallbackImages[lang]) {
    return languageFallbackImages[lang];
  }

  return defaultOrderingImage;
}



