import React, { useCallback, useEffect, useMemo } from 'react';
import { I18nManager } from 'react-native';
import { useSettings } from './SettingsContext';
import {
  T,
  getActiveLanguage,
  isRtl as checkRtl,
  setActiveLanguage,
  subscribeLanguage,
  type AppLanguage,
} from '../constants/i18n/index.ts';
import { I18nContext, useI18n, type I18nContextValue } from './useI18n.ts';

export { useI18n, type I18nContextValue };

function applyNativeDirection(lang: AppLanguage): void {
  try {
    I18nManager.allowRTL(true);
    I18nManager.forceRTL(lang === 'ar');
  } catch {
    // Web / test environment has no I18nManager.
  }
}

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { settings, updateSettings } = useSettings();
  const lang: AppLanguage = settings.language === 'en' ? 'en' : 'ar';

  // Sync module-level activeLanguage before children read copy proxies during render.
  setActiveLanguage(lang, false);
  applyNativeDirection(lang);

  useEffect(() => {
    setActiveLanguage(lang, false);
    applyNativeDirection(lang);
  }, [lang]);

  useEffect(() => {
    return subscribeLanguage((next) => {
      if (next !== settings.language) {
        updateSettings({ language: next });
      }
    });
  }, [settings.language, updateSettings]);

  const setLang = useCallback(
    (next: AppLanguage) => {
      const clean: AppLanguage = next === 'en' ? 'en' : 'ar';
      setActiveLanguage(clean, false);
      applyNativeDirection(clean);
      updateSettings({ language: clean });
    },
    [updateSettings],
  );

  const toggleLang = useCallback(() => {
    setLang(getActiveLanguage() === 'ar' ? 'en' : 'ar');
  }, [setLang]);

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      isRtl: checkRtl(lang),
      dir: checkRtl(lang) ? 'rtl' : 'ltr',
      setLang,
      toggleLang,
      t: (english: string, arabic?: string) => (lang === 'en' ? english : arabic ?? T(english)),
    }),
    [lang, setLang, toggleLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

/** Returns a live translator subscribed to language changes (forces component re-render on toggle). */
export function useT(): (english: string, arabic?: string) => string {
  return useI18n().t;
}
