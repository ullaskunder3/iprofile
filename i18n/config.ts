export type Locale = "en" | "zh" | "fr" | "es";

export interface LocaleConfig {
  code: Locale;
  name: string;
  nativeName: string;
  flag: string;
  dir?: "ltr" | "rtl";
}

export const defaultLocale: Locale = "en";

export const locales: Locale[] = ["en", "zh", "fr", "es"];

export const localeConfigs: Record<Locale, LocaleConfig> = {
  en: {
    code: "en",
    name: "English",
    nativeName: "English",
    flag: "🇺🇸",
    dir: "ltr",
  },
  zh: {
    code: "zh",
    name: "Chinese",
    nativeName: "简体中文",
    flag: "🇨🇳",
    dir: "ltr",
  },
  fr: {
    code: "fr",
    name: "French",
    nativeName: "Français",
    flag: "🇫🇷",
    dir: "ltr",
  },
  es: {
    code: "es",
    name: "Spanish",
    nativeName: "Español",
    flag: "🇪🇸",
    dir: "ltr",
  },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

// Region / Country to Locale mapping (ISO 3166-1 alpha-2)
const countryToLocaleMap: Record<string, Locale> = {
  // Chinese speaking regions
  CN: "zh", // China
  TW: "zh", // Taiwan
  HK: "zh", // Hong Kong
  MO: "zh", // Macau
  SG: "zh", // Singapore (significant Chinese population)

  // Spanish speaking regions
  ES: "es", // Spain
  MX: "es", // Mexico
  AR: "es", // Argentina
  CO: "es", // Colombia
  CL: "es", // Chile
  PE: "es", // Peru
  VE: "es", // Venezuela
  EC: "es", // Ecuador
  GT: "es", // Guatemala
  CU: "es", // Cuba
  BO: "es", // Bolivia
  DO: "es", // Dominican Republic
  HN: "es", // Honduras
  PY: "es", // Paraguay
  SV: "es", // El Salvador
  NI: "es", // Nicaragua
  CR: "es", // Costa Rica
  PA: "es", // Panama
  UY: "es", // Uruguay
  PR: "es", // Puerto Rico

  // French speaking regions
  FR: "fr", // France
  BE: "fr", // Belgium (common)
  CH: "fr", // Switzerland (common)
  CA: "fr", // Canada (Quebec)
  MC: "fr", // Monaco
  SN: "fr", // Senegal
  CI: "fr", // Ivory Coast
  CM: "fr", // Cameroon
  CD: "fr", // DR Congo
  MG: "fr", // Madagascar
};

/**
 * Match locale from Country Code (e.g. from x-vercel-ip-country or cf-ipcountry)
 */
export function matchLocaleFromCountry(countryCode: string | null | undefined): Locale | null {
  if (!countryCode) return null;
  const upper = countryCode.trim().toUpperCase();
  return countryToLocaleMap[upper] || null;
}

/**
 * Match locale from HTTP Accept-Language header or navigator.language
 * e.g. "zh-CN,zh;q=0.9,en;q=0.8" -> "zh"
 */
export function matchLocaleFromHeader(header: string | null | undefined): Locale | null {
  if (!header) return null;

  // Split by comma and sort by quality 'q' factor
  const parts = header
    .split(",")
    .map((item) => {
      const [langWithSub, qPart] = item.trim().split(";");
      const lang = langWithSub.split("-")[0].toLowerCase();
      let q = 1.0;
      if (qPart && qPart.trim().startsWith("q=")) {
        const parsed = parseFloat(qPart.trim().substring(2));
        if (!isNaN(parsed)) q = parsed;
      }
      return { lang, q };
    })
    .sort((a, b) => b.q - a.q);

  for (const part of parts) {
    if (isLocale(part.lang)) {
      return part.lang;
    }
  }

  return null;
}
