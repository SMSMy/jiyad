import { createContext, useContext } from 'react';
import {
  T,
  getActiveLanguage,
  isRtl as checkRtl,
  setActiveLanguage,
  type AppLanguage,
} from '../constants/i18n/index.ts';

export interface I18nContextValue {
  lang: AppLanguage;
  isRtl: boolean;
  dir: 'rtl' | 'ltr';
  setLang: (lang: AppLanguage) => void;
  toggleLang: () => void;
  t: (english: string, arabic?: string) => string;
}

export const I18nContext = createContext<I18nContextValue | null>(null);

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (ctx) return ctx;
  // Safe fallback outside provider (tests, ErrorScreen, or isolated components).
  const lang = getActiveLanguage();
  return {
    lang,
    isRtl: checkRtl(lang),
    dir: checkRtl(lang) ? 'rtl' : 'ltr',
    setLang: (next: AppLanguage) => setActiveLanguage(next),
    toggleLang: () => setActiveLanguage(getActiveLanguage() === 'ar' ? 'en' : 'ar'),
    t: (english: string, arabic?: string) => (lang === 'en' ? english : arabic ?? T(english)),
  };
}
