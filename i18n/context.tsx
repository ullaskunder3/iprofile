"use client";

/**
 * i18n client context — used ONLY by components that:
 *  1. Display the language switcher (LanguageSwitcher.tsx)
 *  2. Need to re-render when the user switches locale live (Sidebar.tsx)
 *
 * Everything else (page.tsx, Hero, Header, Footer…) should be Server Components
 * that call getDictionaries() / createTranslator() at request time — no context needed.
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useTransition,
  useRef,
} from "react";
import { useRouter } from "next/navigation";
import {
  Locale,
  locales,
  defaultLocale,
  localeConfigs,
  LocaleConfig,
  isLocale,
  matchLocaleFromHeader,
} from "./config";
import type { TranslationDict, Namespace } from "./server";

// ── Types ─────────────────────────────────────────────────────────────────────

/** Full merged dictionary: { common: {...}, home: {...}, … } */
type FullDict = Partial<Record<Namespace, TranslationDict>>;

interface I18nContextValue {
  locale: Locale;
  locales: Locale[];
  localeConfig: LocaleConfig;
  setLocale: (next: Locale) => Promise<void>;
  /** Dot-path translation: "common.nav.home", "home.hero.titleLine1" etc. */
  t: (path: string, params?: Record<string, string | number>) => string;
  isPending: boolean;
}

const I18nContext = createContext<I18nContextValue | null>(null);

// ── Client-side loaders (code-split, non-blocking) ────────────────────────────

type NsLoader = () => Promise<TranslationDict>;
const clientLoaders: Record<Locale, Record<Namespace, NsLoader>> = {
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

const ALL_NAMESPACES: Namespace[] = ["common", "home", "pin-tube", "kiroku"];

async function loadAllNamespaces(locale: Locale): Promise<FullDict> {
  const map = clientLoaders[locale] ?? clientLoaders[defaultLocale];
  const entries = await Promise.all(
    ALL_NAMESPACES.map(async (ns) => [ns, await map[ns]()] as const)
  );
  return Object.fromEntries(entries) as FullDict;
}

// ── Cookie helpers ────────────────────────────────────────────────────────────

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(new RegExp("(?:^|;\\s*)" + name + "=([^;]*)"));
  return m ? decodeURIComponent(m[1]) : null;
}

function setCookie(name: string, value: string, days = 365) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${days * 86400}; SameSite=Lax`;
}

// ── Translation helper ────────────────────────────────────────────────────────

function resolveKey(dict: FullDict, path: string): string | undefined {
  // Path format: "namespace.section.key"  e.g. "common.nav.home"
  const parts = path.split(".");
  let cur: unknown = dict;
  for (const part of parts) {
    if (cur && typeof cur === "object" && part in (cur as Record<string, unknown>)) {
      cur = (cur as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return typeof cur === "string" ? cur : undefined;
}

// ── Provider ──────────────────────────────────────────────────────────────────

interface I18nProviderProps {
  /** Locale resolved on the server (from cookie/geo/header). */
  initialLocale: Locale;
  /**
   * Dictionary loaded on the server and streamed to the client.
   * Shape: { common: {...}, home: {...} }
   */
  initialDict: FullDict;
  children: React.ReactNode;
}

export function I18nProvider({ initialLocale, initialDict, children }: I18nProviderProps) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [dict, setDict] = useState<FullDict>(initialDict);
  const [isPending, startTransition] = useTransition();

  // In-memory cache per locale so re-switching is instant
  const cache = useRef<Partial<Record<Locale, FullDict>>>({
    [initialLocale]: initialDict,
  });

  const setLocale = useCallback(async (next: Locale) => {
    if (!isLocale(next) || next === locale) return;
    setCookie("NEXT_LOCALE", next);

    try {
      if (!cache.current[next]) {
        cache.current[next] = await loadAllNamespaces(next);
      }
      const nextDict = cache.current[next]!;
      startTransition(() => {
        setLocaleState(next);
        setDict(nextDict);
        if (typeof document !== "undefined") {
          document.documentElement.lang = next;
        }
      });
      router.refresh();
    } catch (err) {
      console.error("[i18n] Failed to load locale:", next, err);
    }
  }, [locale, router]);

  // Client-side auto-detect: only fires if cookie is missing (e.g. CDN cache bypass)
  useEffect(() => {
    if (getCookie("NEXT_LOCALE")) return;
    const langs = navigator.languages ? navigator.languages.join(",") : navigator.language;
    const detected = matchLocaleFromHeader(langs);
    if (detected && detected !== initialLocale) {
      setLocale(detected);
    } else {
      setCookie("NEXT_LOCALE", initialLocale);
    }
  }, [initialLocale, setLocale]);

  const t = useCallback((path: string, params?: Record<string, string | number>): string => {
    let text = resolveKey(dict, path);
    // Fallback to English if key is missing in active locale (undefined)
    if (text === undefined) {
      const enDict = cache.current["en"] ?? initialDict;
      text = resolveKey(enDict, path);
    }
    if (text === undefined) return path;
    if (!params) return text;
    return text.replace(/\{(\w+)\}/g, (_, k) =>
      params[k] !== undefined ? String(params[k]) : `{${k}}`
    );
  }, [dict, initialDict]);

  return (
    <I18nContext.Provider
      value={{
        locale,
        locales,
        localeConfig: localeConfigs[locale] ?? localeConfigs[defaultLocale],
        setLocale,
        t,
        isPending,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
