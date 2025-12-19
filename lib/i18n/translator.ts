import "server-only";
import { enUsMessages } from "./messages.en-us";
import { frFrMessages } from "./messages.fr-fr";
import { thThMessages } from "./messages.th-th";
import { jaJpMessages } from "./messages.ja-jp";
import { esEsMessages } from "./messages.es-es";
import { deDeMessages } from "./messages.de-de";
import { arSaMessages } from "./messages.ar-sa";
import { faIrMessages } from "./messages.fa-ir";
import { ukUaMessages } from "./messages.uk-ua";
import { hiInMessages } from "./messages.hi-in";
import { mlInMessages } from "./messages.ml-in";
import { mrInMessages } from "./messages.mr-in";
import { guInMessages } from "./messages.gu-in";
import { filPhMessages } from "./messages.fil-ph";
import { itItMessages } from "./messages.it-it";
import { noNoMessages } from "./messages.no-no";
import { plPlMessages } from "./messages.pl-pl";
import { sqAlMessages } from "./messages.sq-al";
import { idIdMessages } from "./messages.id-id";
import { csCzMessages } from "./messages.cs-cz";
import { daDkMessages } from "./messages.da-dk";
import { etEeMessages } from "./messages.et-ee";
import { fiFiMessages } from "./messages.fi-fi";
import { elGrMessages } from "./messages.el-gr";
import { ltLtMessages } from "./messages.lt-lt";
import { ptPtMessages } from "./messages.pt-pt";
import { roRoMessages } from "./messages.ro-ro";
import { ruRuMessages } from "./messages.ru-ru";
import { slSiMessages } from "./messages.sl-si";
import { taInMessages } from "./messages.ta-in";
import { teInMessages } from "./messages.te-in";
import { trTrMessages } from "./messages.tr-tr";
import { viVnMessages } from "./messages.vi-vn";
import { koKrMessages } from "./messages.ko-kr";
import { swKeMessages } from "./messages.sw-ke";
import type { LocaleCode } from "./config";
import type { LocaleCode } from "./config";

type AnyMessages = Record<string, any>;

const inMemoryCache = new Map<LocaleCode, AnyMessages>();

// Basic helper to flatten the nested message object into dot-keys for translation,
// then rebuild it again. This lets AI translation providers work with simple strings.
function flattenMessages(
  obj: Record<string, any>,
  prefix = ""
): Record<string, string> {
  const result: Record<string, string> = {};

  for (const [key, value] of Object.entries(obj)) {
    const nextKey = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") {
      result[nextKey] = value;
    } else if (Array.isArray(value)) {
      value.forEach((item, index) => {
        const arrKey = `${nextKey}[${index}]`;
        if (typeof item === "string") {
          result[arrKey] = item;
        } else if (typeof item === "object" && item !== null) {
          Object.assign(result, flattenMessages(item as any, arrKey));
        }
      });
    } else if (typeof value === "object" && value !== null) {
      Object.assign(result, flattenMessages(value as any, nextKey));
    }
  }

  return result;
}

// Country name replacement so that each language can talk about
// its own primary country (e.g. Thai → Thailand, French → France)
// while reusing the same base copy structure.
const countryReplacementConfig: Partial<
  Record<
    LocaleCode,
    {
      from: string[];
      to: string;
    }
  >
> = {
  "es-es": {
    from: ["Estados Unidos", "EE. UU."],
    to: "España"
  },
  "fr-fr": {
    from: ["États‑Unis", "Etats-Unis", "USA"],
    to: "France"
  },
  "de-de": {
    from: ["USA", "Vereinigten Staaten"],
    to: "Deutschland"
  },
  "th-th": {
    from: ["สหรัฐอเมริกา", "สหรัฐฯ"],
    to: "ประเทศไทย"
  },
  "ja-jp": {
    from: ["米国", "アメリカ"],
    to: "日本"
  },
  "ar-sa": {
    from: ["الولايات المتحدة الأمريكية", "الولايات المتحدة"],
    to: "المملكة العربية السعودية"
  },
  "fa-ir": {
    from: ["USA", "ایالات متحده آمریکا", "آمریکا"],
    to: "ایران"
  },
  "uk-ua": {
    from: ["USA", "США", "Сполучені Штати"],
    to: "Україна"
  },
  "hi-in": {
    from: ["USA", "यूएसए", "अमेरिका", "संयुक्त राज्य अमेरिका"],
    to: "भारत"
  },
  "ml-in": {
    from: ["USA", "യുഎസ്എ", "അമേരിക്ക", "യുണൈറ്റഡ് സ്റ്റേറ്റ്സ്"],
    to: "ഇന്ത്യ"
  },
  "mr-in": {
    from: ["USA", "युएसए", "अमेरिका", "युनायटेड स्टेट्स"],
    to: "भारत"
  },
  "gu-in": {
    from: ["USA", "યુએસએ", "અમેરિકા", "યુનાઇટેડ સ્ટેટ્સ"],
    to: "ભારત"
  },
  "fil-ph": {
    from: ["USA", "United States", "Estados Unidos"],
    to: "Pilipinas"
  },
  "it-it": {
    from: ["USA", "Stati Uniti", "Stati Uniti d'America"],
    to: "Italia"
  },
  "no-no": {
    from: ["USA", "United States", "De forente stater"],
    to: "Norge"
  },
  "pl-pl": {
    from: ["USA", "Stany Zjednoczone", "Stany Zjednoczone Ameryki"],
    to: "Polska"
  },
  "sq-al": {
    from: ["USA", "Shtetet e Bashkuara të Amerikës", "Shtetet e Bashkuara"],
    to: "Shqipëria"
  },
  "id-id": {
    from: ["USA", "Amerika Serikat", "Amerika"],
    to: "Indonesia"
  },
  "cs-cz": {
    from: ["USA", "Spojené státy", "Spojené státy americké"],
    to: "Česko"
  },
  "da-dk": {
    from: ["USA", "USA", "De Forenede Stater"],
    to: "Danmark"
  },
  "et-ee": {
    from: ["USA", "Ameerika Ühendriigid"],
    to: "Eesti"
  },
  "fi-fi": {
    from: ["USA", "Yhdysvallat"],
    to: "Suomi"
  },
  "el-gr": {
    from: ["USA", "ΗΠΑ", "Ηνωμένες Πολιτείες"],
    to: "Ελλάδα"
  },
  "lt-lt": {
    from: ["USA", "JAV", "Jungtinės Valstijos"],
    to: "Lietuva"
  },
  "pt-pt": {
    from: ["USA", "Estados Unidos", "EUA"],
    to: "Portugal"
  },
  "ro-ro": {
    from: ["USA", "SUA", "Statele Unite"],
    to: "România"
  },
  "ru-ru": {
    from: ["USA", "США", "Соединённые Штаты", "Соединенные Штаты"],
    to: "Россия"
  },
  "sl-si": {
    from: ["USA", "ZDA", "Združene države Amerike"],
    to: "Slovenija"
  },
  "ta-in": {
    from: ["USA", "அமெரிக்கா", "யூஎஸ்ஏ"],
    to: "இந்தியா"
  },
  "te-in": {
    from: ["USA", "అమెరికా", "యూఎస్‌ఏ"],
    to: "భారతదేశం"
  },
  "tr-tr": {
    from: ["USA", "Amerika Birleşik Devletleri", "ABD"],
    to: "Türkiye"
  },
  "vi-vn": {
    from: ["USA", "Mỹ", "Hoa Kỳ"],
    to: "Việt Nam"
  },
  "ko-kr": {
    from: ["USA", "미국", "United States"],
    to: "대한민국"
  },
  "sw-ke": {
    from: ["USA", "United States", "Marekani"],
    to: "Kenya"
  }
};

function applyCountryReplacements<T extends Record<string, any>>(
  locale: LocaleCode,
  messages: T
): T {
  const cfg = countryReplacementConfig[locale];
  if (!cfg) return messages;

  const flatSource = flattenMessages(messages as any);
  const replaced: Record<string, string> = {};

  for (const [key, value] of Object.entries(flatSource)) {
    let next = value;
    for (const from of cfg.from) {
      if (!from) continue;
      if (next.includes(from)) {
        next = next.split(from).join(cfg.to);
      }
    }
    replaced[key] = next;
  }

  return unflattenMessages(replaced, messages as any);
}

function unflattenMessages<T extends Record<string, any>>(
  flat: Record<string, string>,
  template: T
): T {
  // For simplicity we rebuild by walking the template and looking up flattened keys.
  function walk(templateNode: any, prefix = ""): any {
    if (typeof templateNode === "string") {
      const key = prefix;
      return flat[key] ?? templateNode;
    }
    if (Array.isArray(templateNode)) {
      return templateNode.map((item, index) =>
        walk(item, `${prefix}[${index}]`)
      );
    }
    if (typeof templateNode === "object" && templateNode !== null) {
      const out: Record<string, any> = {};
      for (const [k, v] of Object.entries(templateNode)) {
        const nextKey = prefix ? `${prefix}.${k}` : k;
        out[k] = walk(v, nextKey);
      }
      return out;
    }
    return templateNode;
  }

  return walk(templateNodeFrom(template)) as T;
}

function templateNodeFrom<T>(template: T): T {
  return template;
}

async function translateWithOpenAI(
  flatSource: Record<string, string>,
  targetLocale: LocaleCode
): Promise<Record<string, string>> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    // In development environments without an API key, just echo English.
    return flatSource;
  }

  const systemPrompt =
    "You are a professional marketing translator for a global SaaS platform for restaurants. " +
    "Translate each value to the target language while preserving professional, friendly tone and call-to-action style. " +
    "Return ONLY a valid JSON object mapping the original keys to translated values.";

  const userContent = {
    targetLocale,
    messages: flatSource
  };

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: JSON.stringify(userContent)
        }
      ],
      temperature: 0.3
    })
  });

  if (!response.ok) {
    console.error("Translation API error", await response.text());
    return flatSource;
  }

  const data = (await response.json()) as any;
  const content =
    data.choices?.[0]?.message?.content || JSON.stringify(flatSource);

  try {
    const parsed = JSON.parse(content);
    return parsed;
  } catch {
    console.warn("Failed to parse translation response, using fallback.");
    return flatSource;
  }
}

export async function translateObject<T extends Record<string, any>>(
  source: T,
  locale: LocaleCode
): Promise<T> {
  if (locale === "en-us") return source;
  const flatSource = flattenMessages(source as any);
  const translatedFlat = await translateWithOpenAI(flatSource, locale);
  const rebuilt = unflattenMessages(translatedFlat, source as any);
  return rebuilt;
}

async function generateMessagesForLocale(
  locale: LocaleCode
): Promise<AnyMessages> {
  const staticLocales: Partial<Record<LocaleCode, AnyMessages>> = {
    "en-us": enUsMessages,
    "fr-fr": frFrMessages,
    "th-th": thThMessages,
    "ja-jp": jaJpMessages,
    "es-es": esEsMessages,
    "de-de": deDeMessages,
    "ar-sa": arSaMessages,
    "fa-ir": faIrMessages,
    "uk-ua": ukUaMessages,
    "hi-in": hiInMessages,
    "ml-in": mlInMessages,
    "mr-in": mrInMessages,
    "gu-in": guInMessages,
    "fil-ph": filPhMessages,
    "it-it": itItMessages,
    "no-no": noNoMessages,
    "pl-pl": plPlMessages,
    "sq-al": sqAlMessages,
    "id-id": idIdMessages,
    "cs-cz": csCzMessages,
    "da-dk": daDkMessages,
    "et-ee": etEeMessages,
    "fi-fi": fiFiMessages,
    "el-gr": elGrMessages,
    "lt-lt": ltLtMessages,
    "pt-pt": ptPtMessages,
    "ro-ro": roRoMessages,
    "ru-ru": ruRuMessages,
    "sl-si": slSiMessages,
    "ta-in": taInMessages,
    "te-in": teInMessages,
    "tr-tr": trTrMessages,
    "vi-vn": viVnMessages,
    "ko-kr": koKrMessages,
    "sw-ke": swKeMessages
  };

  if (staticLocales[locale]) {
    return applyCountryReplacements(locale, staticLocales[locale] as AnyMessages);
  }

  // For any other locale, fall back to AI translation when available.
  const translated = await translateObject(enUsMessages as AnyMessages, locale);
  return applyCountryReplacements(locale, translated);
}

export async function getMessages(locale: LocaleCode): Promise<AnyMessages> {
  if (inMemoryCache.has(locale)) {
    // Ensure country replacements are always applied, even for
    // messages cached before we introduced this behavior.
    return applyCountryReplacements(
      locale,
      inMemoryCache.get(locale)! as AnyMessages
    );
  }
  const messages = await generateMessagesForLocale(locale);
  inMemoryCache.set(locale, messages);
  return messages;
}



