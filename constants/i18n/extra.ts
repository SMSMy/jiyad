/**
 * Bilingual wrappers for Maglev's secondary copy modules (tips, bookmarks, browser settings,
 * clipboard, debrid, filter lists, about, highlights). Keeps upstream constants/*Copy.ts untouched
 * (English tests pass) while screens/app code switch language live through these proxies.
 */
import * as EN_tips from '../tipsCopy.ts';
import * as EN_bookmark from '../bookmarkCopy.ts';
import * as EN_browserSettings from '../browserSettingsCopy.ts';
import * as EN_clipboard from '../clipboardCopy.ts';
import * as EN_debridAdd from '../debridAddCopy.ts';
import * as EN_debridSettings from '../debridSettingsCopy.ts';
import * as EN_filterLists from '../filterListsCopy.ts';
import * as EN_about from '../aboutCopy.ts';
import * as EN_highlights from '../highlights.ts';
import {
  brandValue,
  getActiveLanguage,
  makeBilingualCopy,
  type LooseCopy,
} from './index.ts';
import * as AR from './ar-extra1.ts';
import { TIP_TOPICS as AR_TIP_TOPICS, TIPS as AR_TIPS, tipsCopy as AR_tipsCopy } from './ar-tips.ts';

export type { TipTopicId, TipTopic, TipAction, Tip } from '../tipsCopy.ts';
export type { HubSection } from '../browserSettingsCopy.ts';
export type { ClipboardRoute } from '../clipboardCopy.ts';
export type { Highlight } from '../highlights.ts';

export { LICENCE_URL, SPONSORS_URL, KOFI_URL, REDDIT_URL, UPI_ID } from '../aboutCopy.ts';
export { clipboardRoute, clipboardUsesCard } from '../clipboardCopy.ts';

function makeBilingualArray<T extends readonly unknown[]>(en: T, ar: LooseCopy<T>): T {
  return new Proxy(en, {
    get(target, prop) {
      const src = (getActiveLanguage() === 'ar' ? ar : brandValue(target)) as object;
      return Reflect.get(src, prop, src);
    },
    has(target, prop) {
      const src = (getActiveLanguage() === 'ar' ? ar : target) as object;
      return Reflect.has(src, prop);
    },
    ownKeys(target) {
      const src = (getActiveLanguage() === 'ar' ? ar : target) as object;
      return Reflect.ownKeys(src);
    },
    getOwnPropertyDescriptor(target, prop) {
      const src = (getActiveLanguage() === 'ar' ? ar : target) as object;
      return Reflect.getOwnPropertyDescriptor(src, prop);
    },
  }) as T;
}

export const tipsCopy: typeof EN_tips.tipsCopy = makeBilingualCopy(
  EN_tips.tipsCopy as object,
  AR_tipsCopy as any,
) as typeof EN_tips.tipsCopy;
export const TIP_TOPICS: typeof EN_tips.TIP_TOPICS = makeBilingualArray(EN_tips.TIP_TOPICS, AR_TIP_TOPICS as any) as typeof EN_tips.TIP_TOPICS;
export const TIPS: typeof EN_tips.TIPS = makeBilingualArray(EN_tips.TIPS, AR_TIPS as any) as typeof EN_tips.TIPS;

export const bookmarkCopy: typeof EN_bookmark.bookmarkCopy = makeBilingualCopy(
  EN_bookmark.bookmarkCopy as object,
  AR.bookmarkCopy as any,
) as typeof EN_bookmark.bookmarkCopy;

export const searchEngineNames: typeof EN_browserSettings.searchEngineNames = makeBilingualCopy(
  EN_browserSettings.searchEngineNames as object,
  AR.searchEngineNames as any,
) as typeof EN_browserSettings.searchEngineNames;
export function engineName(...args: Parameters<typeof EN_browserSettings.engineName>): ReturnType<typeof EN_browserSettings.engineName> {
  const res = getActiveLanguage() === 'en' ? EN_browserSettings.engineName(...args) : AR.engineName(...args);
  return brandValue(res);
}
export const browserSettingsCopy: typeof EN_browserSettings.browserSettingsCopy = makeBilingualCopy(
  EN_browserSettings.browserSettingsCopy as object,
  AR.browserSettingsCopy as any,
) as typeof EN_browserSettings.browserSettingsCopy;
export function hubSummaries(...args: Parameters<typeof EN_browserSettings.hubSummaries>): ReturnType<typeof EN_browserSettings.hubSummaries> {
  const res = getActiveLanguage() === 'en' ? EN_browserSettings.hubSummaries(...args) : AR.hubSummaries(...args);
  return brandValue(res);
}

export const clipboardCopy: typeof EN_clipboard.clipboardCopy = makeBilingualCopy(
  EN_clipboard.clipboardCopy as object,
  AR.clipboardCopy as any,
) as typeof EN_clipboard.clipboardCopy;
export function clipboardLabel(...args: Parameters<typeof EN_clipboard.clipboardLabel>): ReturnType<typeof EN_clipboard.clipboardLabel> {
  const res = getActiveLanguage() === 'en' ? EN_clipboard.clipboardLabel(...args) : AR.clipboardLabel(...args);
  return brandValue(res);
}

export const debridAddCopy: typeof EN_debridAdd.debridAddCopy = makeBilingualCopy(
  EN_debridAdd.debridAddCopy as object,
  AR.debridAddCopy as any,
) as typeof EN_debridAdd.debridAddCopy;

export const debridSettingsCopy: typeof EN_debridSettings.debridSettingsCopy = makeBilingualCopy(
  EN_debridSettings.debridSettingsCopy as object,
  AR.debridSettingsCopy as any,
) as typeof EN_debridSettings.debridSettingsCopy;
export const debridSheetCopy: typeof EN_debridSettings.debridSheetCopy = makeBilingualCopy(
  EN_debridSettings.debridSheetCopy as object,
  AR.debridSheetCopy as any,
) as typeof EN_debridSettings.debridSheetCopy;

export const filterListsCopy: typeof EN_filterLists.filterListsCopy = makeBilingualCopy(
  EN_filterLists.filterListsCopy as object,
  AR.filterListsCopy as any,
) as typeof EN_filterLists.filterListsCopy;
export const catalogNames: Map<string, string> = AR.catalogNames;
export function filterListName(...args: Parameters<typeof EN_filterLists.filterListName>): ReturnType<typeof EN_filterLists.filterListName> {
  const res = getActiveLanguage() === 'en' ? EN_filterLists.filterListName(...args) : AR.filterListName(...args);
  return brandValue(res);
}

export const aboutExtrasCopy: typeof EN_about.aboutExtrasCopy = makeBilingualCopy(
  EN_about.aboutExtrasCopy as object,
  AR.aboutExtrasCopy as any,
) as typeof EN_about.aboutExtrasCopy;

export const HIGHLIGHTS: typeof EN_highlights.HIGHLIGHTS = makeBilingualCopy(
  EN_highlights.HIGHLIGHTS as object,
  AR.HIGHLIGHTS as any,
) as typeof EN_highlights.HIGHLIGHTS;
