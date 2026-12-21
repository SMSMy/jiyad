/**
 * Jiyad i18n core (Arabic-first with instant English toggle).
 *
 * Pure TypeScript, no React Native imports, so Node scripts and tests can load it directly.
 * Default active language is 'ar' in the app and 'en' in plain Node test environments unless set with
 * setActiveLanguage() explicitly. Screens and components re-render via I18nContext (context/I18nContext.tsx).
 */

export type AppLanguage = 'ar' | 'en';

declare const require: ((id: string) => any) | undefined;

function initialLanguage(): AppLanguage {
  // React Native sets navigator.product === 'ReactNative'; plain Node tests do not.
  if (typeof globalThis !== 'undefined' && (globalThis as { navigator?: { product?: string } }).navigator?.product === 'ReactNative') {
    return 'ar';
  }
  return 'en';
}

let activeLanguage: AppLanguage = initialLanguage();
const listeners = new Set<(lang: AppLanguage) => void>();

export function getActiveLanguage(): AppLanguage {
  return activeLanguage;
}

export function setActiveLanguage(lang: AppLanguage, persist = true): void {
  const next: AppLanguage = lang === 'en' ? 'en' : 'ar';
  if (activeLanguage === next) return;
  activeLanguage = next;
  if (persist && typeof require === 'function') {
    try {
      // Keep MaglevSettingsStore in sync when running in the app.
      const mod = require('../modules/maglev-engine/src/MaglevSettingsStore.ts') as { settingsStore?: { updateSettings: (p: { language: AppLanguage }) => unknown } };
      mod?.settingsStore?.updateSettings({ language: next });
    } catch {
      // Node tests or store unavailable.
    }
  }
  listeners.forEach((fn) => {
    try {
      fn(next);
    } catch {
      // Never let a listener break a language switch.
    }
  });
}

export function subscribeLanguage(fn: (lang: AppLanguage) => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function isRtl(lang: AppLanguage = activeLanguage): boolean {
  return lang === 'ar';
}

export function direction(lang: AppLanguage = activeLanguage): 'rtl' | 'ltr' {
  return isRtl(lang) ? 'rtl' : 'ltr';
}

import { UI_AR } from './uiStringsAr.ts';

/** Inline UI string dictionary (English source -> Arabic translation). */
let uiArabicMap: Record<string, string> = { ...UI_AR };

export function registerUiTranslations(map: Record<string, string>): void {
  uiArabicMap = { ...uiArabicMap, ...map };
}

export function lookupUiArabic(english: string): string | undefined {
  return uiArabicMap[english];
}

export function uiStringCount(): number {
  return Object.keys(uiArabicMap).length;
}

/**
 * Rebrands upstream Maglev copy to Jiyad at display time (Arabic copy already uses جياد).
 * Keeps upstream constants/copy.ts untouched for clean merges and English copy tests.
 */
export function applyBrand(text: string): string {
  if (!text || text.indexOf('Maglev') < 0 && text.indexOf('MAGLEV') < 0) return text;
  return text.replace(/\bMaglev\b/g, 'Jiyad').replace(/\bMAGLEV\b/g, 'JIYAD');
}

/**
 * Translate an inline UI string. In Arabic mode uses the curated Arabic dictionary (or explicit `ar`),
 * falling back to English if untranslated so a future upstream string never crashes the app.
 * In English mode always returns the English string unchanged (with Jiyad brand applied).
 */
export function T(english: string, arabic?: string): string {
  if (activeLanguage === 'en') return applyBrand(english);
  return arabic ?? uiArabicMap[english] ?? applyBrand(english);
}

/** Translate an inline UI string explicitly for a given language (useful inside pure functions & tests). */
export function translateFor(lang: AppLanguage, english: string, arabic?: string): string {
  if (lang === 'en') return applyBrand(english);
  return arabic ?? uiArabicMap[english] ?? applyBrand(english);
}

/**
 * Widens literal string/boolean/number types from upstream `as const` objects so Arabic translations
 * type-check against the exact upstream keys and function signatures without needing literal English values.
 */
export type LooseCopy<T> = T extends (...args: infer A) => infer R
  ? (...args: A) => LooseCopy<R>
  : T extends string
    ? string
    : T extends number
      ? number
      : T extends boolean
        ? boolean
        : T extends readonly (infer U)[]
          ? readonly LooseCopy<U>[]
          : T extends object
            ? { readonly [K in keyof T]: LooseCopy<T[K]> }
            : T;

const brandCache = new WeakMap<object, unknown>();

/** Replaces Maglev brand words inside strings/arrays/objects/functions while keeping stable references. */
export function brandValue<T>(val: T): T {
  if (typeof val === 'string') return applyBrand(val) as unknown as T;
  if (typeof val === 'function') {
    const fn = val as object;
    let wrapped = brandCache.get(fn);
    if (!wrapped) {
      wrapped = (...args: unknown[]) => brandValue((val as (...a: unknown[]) => unknown)(...args));
      brandCache.set(fn, wrapped);
    }
    return wrapped as T;
  }
  if (Array.isArray(val)) {
    let wrapped = brandCache.get(val);
    if (!wrapped) {
      wrapped = val.map((item) => brandValue(item));
      brandCache.set(val, wrapped);
    }
    return wrapped as T;
  }
  if (val && typeof val === 'object') {
    let wrapped = brandCache.get(val);
    if (!wrapped) {
      wrapped = new Proxy(val as object, {
        get(target, prop, receiver) {
          if (prop === 'toJSON') return Reflect.get(target, prop, receiver);
          return brandValue(Reflect.get(target, prop, receiver));
        },
      });
      brandCache.set(val, wrapped);
    }
    return wrapped as T;
  }
  return val;
}

/**
 * Wraps an English copy object and its matching Arabic copy object behind a live Proxy.
 * Every property access reads `getActiveLanguage()` dynamically, so all existing imports of
 * `notices`, `banners`, `empty`, etc. switch language instantly without re-importing.
 * Missing keys in the Arabic object fall back to English so future upstream additions never break.
 */
export function makeBilingualCopy<T extends object>(en: T, ar: LooseCopy<T>): T {
  const childCache = new Map<PropertyKey, unknown>();
  return new Proxy(en, {
    get(target, prop, receiver) {
      if (prop === 'toJSON') return Reflect.get(target, prop, receiver);
      const useAr = activeLanguage === 'ar';
      const source = (useAr ? ar : target) as Record<PropertyKey, unknown>;
      const fallback = target as Record<PropertyKey, unknown>;
      if (prop in source && source[prop] !== undefined) {
        const val = source[prop];
        if (val && typeof val === 'object' && !Array.isArray(val)) {
          const enChild = fallback[prop];
          if (enChild && typeof enChild === 'object' && !Array.isArray(enChild)) {
            let child = childCache.get(prop);
            if (!child) {
              child = makeBilingualCopy(enChild as object, val as LooseCopy<object>);
              childCache.set(prop, child);
            }
            return child;
          }
        }
        return brandValue(val);
      }
      const val = Reflect.get(target, prop, receiver);
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        return brandValue(makeBilingualCopy(val as object, val as LooseCopy<object>));
      }
      return brandValue(val);
    },
    has(target, prop) {
      const chosen = activeLanguage === 'ar' ? (ar as Record<PropertyKey, unknown>) : (target as Record<PropertyKey, unknown>);
      return prop in chosen || prop in target;
    },
    ownKeys(target) {
      // Keep upstream English key set for Object.keys / test runners while values resolve dynamically on get.
      return Reflect.ownKeys(target);
    },
    getOwnPropertyDescriptor(target, prop) {
      return Reflect.getOwnPropertyDescriptor(target, prop);
    },
  });
}
