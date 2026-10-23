import { Locale, defaultLocale, isLocale } from "./config";

// ── Types ─────────────────────────────────────────────────────────────────────

/** A flat/nested string-keyed object loaded from a JSON locale file. */
export type TranslationDict = Record<string, unknown>;

/** Available translation namespaces, one JSON file per namespace per locale. */
export type Namespace = "common" | "home" | "pin-tube" | "kiroku";

// ── Loaders ───────────────────────────────────────────────────────────────────
// Dynamic imports let Next.js code-split each bundle; only the requested
// locale + namespace is fetched — nothing else is blocking.

type NsLoaderMap = Record<Namespace, () => Promise<TranslationDict>>;
type LocaleLoaderMap = Record<Locale, NsLoaderMap>;

const loaders: LocaleLoaderMap = {
  en: {
    common:     () => import("./locales/en/common.json").then((m) => m.default as TranslationDict),
    home:       () => import("./locales/en/home.json").then((m) => m.default as TranslationDict),
    "pin-tube": () => import("./locales/en/pin-tube.json").then((m) => m.default as TranslationDict),
    kiroku:     () => import("./locales/en/kiroku.json").then((m) => m.default as TranslationDict),
  },
  zh: {
    common:     () => import("./locales/zh/common.json").then((m) => m.default as TranslationDict),
    home:       () => import("./locales/zh/home.json").then((m) => m.default as TranslationDict),
    "pin-tube": () => import("./locales/zh/pin-tube.json").then((m) => m.default as TranslationDict),
    kiroku:     () => import("./locales/zh/kiroku.json").then((m) => m.default as TranslationDict),
  },
  fr: {
    common:     () => import("./locales/fr/common.json").then((m) => m.default as TranslationDict),
    home:       () => import("./locales/fr/home.json").then((m) => m.default as TranslationDict),
    "pin-tube": () => import("./locales/fr/pin-tube.json").then((m) => m.default as TranslationDict),
    kiroku:     () => import("./locales/fr/kiroku.json").then((m) => m.default as TranslationDict),
  },
  es: {
    common:     () => import("./locales/es/common.json").then((m) => m.default as TranslationDict),
    home:       () => import("./locales/es/home.json").then((m) => m.default as TranslationDict),
    "pin-tube": () => import("./locales/es/pin-tube.json").then((m) => m.default as TranslationDict),
    kiroku:     () => import("./locales/es/kiroku.json").then((m) => m.default as TranslationDict),
  },
};

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * Load one namespace for a locale (server-side, non-blocking).
 * Falls back to the same namespace in `defaultLocale` if the locale is unknown.
 *
 * @example
 *   const common = await getDictionary("zh", "common");
 *   const home   = await getDictionary(locale, "home");
 */
export async function getDictionary(
  locale: Locale,
  namespace: Namespace
): Promise<TranslationDict> {
  const localeMap = loaders[locale] ?? loaders[defaultLocale];
  return localeMap[namespace]();
}

/**
 * Convenience helper: load multiple namespaces in parallel.
 * Returns a merged object so server components can do a single `await`.
 *
 * @example
 *   const t = await getDictionaries(locale, ["common", "home"]);
 *   t("hero.titleLine1")  // works across both namespaces
 */
export async function getDictionaries(
  locale: Locale,
  namespaces: Namespace[]
): Promise<TranslationDict> {
  const results = await Promise.all(
    namespaces.map((ns) => getDictionary(locale, ns))
  );
  // Merge all namespaces into one flat object keyed by namespace name
  return Object.fromEntries(
    namespaces.map((ns, i) => [ns, results[i]])
  ) as TranslationDict;
}

/**
 * Build a simple `t(dotPath)` helper from a merged dictionary.
 * Walks dot-separated paths like `t("hero.titleLine1")`.
 * Falls back to the key string if the value is missing.
 */
export function createTranslator(dict: TranslationDict) {
  return function t(
    path: string,
    params?: Record<string, string | number>
  ): string {
    const parts = path.split(".");
    let cur: unknown = dict;
    for (const part of parts) {
      if (cur && typeof cur === "object" && part in (cur as Record<string, unknown>)) {
        cur = (cur as Record<string, unknown>)[part];
      } else {
        return path; // missing key → return path as fallback
      }
    }
    if (typeof cur !== "string") return path;
    if (!params) return cur;
    return cur.replace(/\{(\w+)\}/g, (_, k) =>
      params[k] !== undefined ? String(params[k]) : `{${k}}`
    );
  };
}

/**
 * Resolves a raw string to a supported `Locale`, defaulting to `defaultLocale`.
 */
export function resolveLocale(candidate?: string | null): Locale {
  return isLocale(candidate) ? candidate : defaultLocale;
}
