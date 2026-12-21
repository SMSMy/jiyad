import type { LooseCopy } from './index.ts';
import type { BrowserPrefs, PopupPolicy } from '../../utils/prefs/browser.ts';
import type { CustomEngine, SearchEngine } from '../../utils/browserUrl.ts';

import type { bookmarkCopy as EN_bookmarkCopy } from '../bookmarkCopy.ts';
import type {
  browserSettingsCopy as EN_browserSettingsCopy,
  HubSection,
} from '../browserSettingsCopy.ts';
import type { clipboardCopy as EN_clipboardCopy } from '../clipboardCopy.ts';
import type {
  debridSettingsCopy as EN_debridSettingsCopy,
  debridSheetCopy as EN_debridSheetCopy,
} from '../debridSettingsCopy.ts';
import type { debridAddCopy as EN_debridAddCopy } from '../debridAddCopy.ts';
import type { filterListsCopy as EN_filterListsCopy } from '../filterListsCopy.ts';
import type { videoSitesCopy as EN_selfUpdateVideoSitesCopy } from '../selfUpdateCopy.ts';
const EN_UPI_ID = 'SMSMy';
import type { aboutExtrasCopy as EN_aboutExtrasCopy } from '../aboutCopy.ts';
import type { HIGHLIGHTS as EN_HIGHLIGHTS } from '../highlights.ts';

/** 4982 -> "4,982". Written out because Intl isn't something every phone's JS engine ships. */
function groupDigits(n: number): string {
  return String(Math.max(0, Math.floor(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// ---------------------------------------------------------------------------------------------
// bookmarkCopy.ts
// ---------------------------------------------------------------------------------------------
export const bookmarkCopy: LooseCopy<typeof EN_bookmarkCopy> = {
  section: 'الإشارات المرجعية',
  sectionLabel: 'الإشارات المرجعية',
  frequent: 'المواقع المتكررة',
  frequentLabel: 'المواقع المتكررة',
  recent: 'الأحدث',
  recentLabel: 'الصفحات الأخيرة',
  seeAll: 'عرض الكل',
  seeAllLabel: 'عرض كل السجل',
  seeAllBookmarksLabel: 'عرض جميع الإشارات المرجعية',
  screenTitle: 'الإشارات المرجعية',
  menuRow: 'الإشارات المرجعية',
  searchPlaceholder: 'البحث في الإشارات المرجعية',
  searchLabel: 'البحث في الإشارات المرجعية',
  noResults: { title: 'لا توجد نتائج مطابقة', body: 'جرّب كلمة أخرى أو جزءاً من عنوان.' },
  moreLabel: (title: string | number) => `خيارات ${title}`,
  empty: { title: 'لا توجد إشارات مرجعية بعد', body: 'افتح صفحة، ثم اختر "إضافة إلى الإشارات المرجعية" من قائمة الصفحة.' },
  savedIndicator: 'مُضاف إلى الإشارات المرجعية',
  tileHint: 'يفتح الصفحة. اضغط مطولاً للمزيد.',
  menu: { openNewTab: 'فتح في تبويب جديد', moveToTop: 'النقل إلى الأعلى', rename: 'إعادة التسمية', remove: 'إزالة الإشارة المرجعية' },
  sheet: {
    addTitle: 'إضافة إشارة مرجعية',
    editTitle: 'تعديل الإشارة المرجعية',
    nameLabel: 'الاسم',
    addressLabel: 'العنوان',
    save: 'حفظ',
    cancel: 'إلغاء',
  },
  toggle: { add: 'إضافة إشارة مرجعية', remove: 'إزالة الإشارة المرجعية', addSubtitle: 'يُبقي هذه الصفحة في صفحة البداية.', removeSubtitle: 'محفوظة في صفحة البداية.' },
  menuButtonLabel: 'خيارات الإشارة المرجعية',
  transfer: {
    importRow: 'استيراد الإشارات المرجعية',
    importSubtitle: 'من ملف HTML أو ملف ZIP من Safari.',
    exportRow: 'تصدير الإشارات المرجعية',
    exportSubtitle: 'حفظها في ملف HTML.',
    importLabel: 'استيراد الإشارات المرجعية',
  },
  /** One line after an import or export. Plain counts, no jargon. */
  importResult: {
    notBookmarks: 'هذا ليس ملف إشارات مرجعية. صدّر الإشارات المرجعية بصيغة HTML من متصفحك الآخر.',
    empty: 'لا توجد إشارات مرجعية في هذا الملف.',
    unreadable: 'تعذّر على جياد قراءة هذا الملف.',
    tooBig: 'هذا الملف كبير جداً ليكون ملف إشارات مرجعية.',
    zipNoEntry: 'لا يوجد ملف إشارات مرجعية داخل هذا الـ ZIP. صدّر الإشارات المرجعية بصيغة HTML من متصفحك الآخر.',
    zipUnreadable: 'تعذّر على جياد فتح هذا الـ ZIP.',
    importing: 'جارٍ استيراد الإشارات المرجعية…',
    undoGone: 'تمت إزالة تلك الإشارات المرجعية بالفعل.',
    pickAnother: 'اختر ملفاً آخر',
    full: (cap: number) => `الإشارات المرجعية ممتلئة. يحفظ جياد حتى ${groupDigits(cap)}.`,
    allThere: (n: number) => (n === 1 ? 'كانت تلك الإشارة المرجعية موجودة بالفعل.' : `كانت جميع الإشارات المرجعية (${groupDigits(n)}) موجودة بالفعل.`),
    fileTooLong: (limit: number) => ` لم يُقرأ إلا أول ${groupDigits(limit)} رابطاً في الملف.`,
    added: (added: number, duplicates: number, overCap: number, cap: number, fileLimit: number = 0) => {
      const head = `تمت إضافة ${groupDigits(added)} ${added === 1 ? 'إشارة مرجعية' : 'إشارات مرجعية'}.`;
      const dup = duplicates > 0 ? ` ${duplicates === 1 ? 'كانت واحدة' : `${groupDigits(duplicates)}`} موجودة بالفعل.` : '';
      const rest = overCap > 0 ? ` لم يتسع الباقي: يحفظ جياد حتى ${groupDigits(cap)}.` : '';
      return head + dup + rest + (fileLimit > 0 ? bookmarkCopy.importResult.fileTooLong(fileLimit) : '');
    },
  },
  exportResult: {
    saved: (count: number) => `تم حفظ ${groupDigits(count)} ${count === 1 ? 'إشارة مرجعية' : 'إشارات مرجعية'}.`,
    folder: 'تعذّر حفظ الملف. اختر المجلد مرة أخرى.',
    downloadRoot: 'لا يسمح Android للتطبيقات بالحفظ مباشرة داخل مجلد التنزيلات (Download). اختر مجلداً داخله أو أنشئ واحداً، مثل Download/Jiyad.',
    picker: 'تعذّر على جياد فتح أداة اختيار المجلد.',
    pickFolder: 'اختر المجلد مرة أخرى',
  },
  notices: {
    added: 'تمت إضافة الإشارة المرجعية.',
    exists: 'موجودة بالفعل في إشاراتك المرجعية.',
    full: 'الإشارات المرجعية ممتلئة. أزل واحدة أولاً.',
    invalid: 'يمكن إضافة صفحات الويب فقط إلى الإشارات المرجعية.',
    removed: (title: string) => `تمت إزالة ${title}.`,
    undo: 'تراجع',
  },
};

// ---------------------------------------------------------------------------------------------
// browserSettingsCopy.ts
// ---------------------------------------------------------------------------------------------
export const searchEngineNames: Record<SearchEngine, string> = {
  duckduckgo: 'دك دك جو',
  google: 'جوجل',
  bing: 'بينغ',
  brave: 'بريف',
};

/** The name shown for the selected engine: a preset's, or the saved name of a custom one. */
export function engineName(id: string, customs: readonly CustomEngine[]): string {
  // No runtime import of utils/browserUrl here: the settings checks load this file on its own.
  const custom = customs.find((c) => `custom:${c.id}` === id);
  if (custom) return custom.name;
  return searchEngineNames[id as SearchEngine] ?? searchEngineNames.duckduckgo;
}

const popupShort: Record<PopupPolicy, string> = { ask: 'اسأل', block: 'حظر', allow: 'سماح' };

export const browserSettingsCopy: LooseCopy<typeof EN_browserSettingsCopy> = {
  hubTitle: 'المتصفح',
  sections: {
    general: 'عام',
    startPage: 'صفحة البداية',
    privacy: 'الخصوصية وبيانات المواقع',
    blocking: 'الإعلانات والنوافذ المنبثقة',
    blocklists: 'قوائم التصفية',
    extras: 'الملفات المكتشفة والأمان',
  },
  /** Hub group headers, then the section headers on each screen. */
  groups: { browsing: 'التصفح', privacySafety: 'الخصوصية والأمان', pages: 'صفحاتك', more: 'المزيد' },
  headers: {
    searchEngine: 'محرك البحث',
    textSize: 'حجم النص',
    pages: 'الصفحات',
    ads: 'الإعلانات',
    popups: 'النوافذ المنبثقة وإعادة التوجيه',
    history: 'السجل',
    cookies: 'ملفات تعريف الارتباط (الكوكيز) وبيانات المواقع',
    blankTab: 'في التبويب الفارغ',
    foundFiles: 'الملفات المكتشفة',
    security: 'الأمان',
    blockList: 'قائمة الحظر',
    listAddresses: 'عناوين القوائم',
    otherApps: 'الروابط من التطبيقات الأخرى',
  },
  /** One line under each pop-up choice. */
  popupLines: {
    ask: 'تعرض بطاقة سؤالاً قبل فتح أي نافذة منبثقة.',
    block: 'لا تُفتح النوافذ المنبثقة أبداً.',
    allow: 'تُفتح النوافذ المنبثقة في تبويب جديد.',
  },
  textPreview: 'الثعلب البني السريع يقفز فوق الكلب الكسول.',
  privacy: {
    blockCookies: 'حظر الكوكيز من المواقع الأخرى',
    blockCookiesSubtitle: 'يمنع المواقع الأخرى من تتبّعك بين الصفحات.',
    gpc: 'اطلب من المواقع عدم بيع بياناتي أو مشاركتها',
    gpcSubtitle: 'يُبلّغ كل موقع تزوره. بعض المواقع تراه فقط في الصفحات التي تفتحها بنفسك.',
  },
  advanced: {
    httpsFirst: 'استخدام https عند الإمكان',
    httpsFirstSubtitle: 'يفتح النسخة الآمنة للموقع أولاً، ويعود إلى http إذا فشلت.',
  },
  general: {
    desktopSite: 'موقع الكمبيوتر افتراضياً',
    desktopSiteSubtitle: 'يطلب من المواقع نسخة الكمبيوتر افتراضياً.',
    engineCaption: 'يُستخدم عند كتابة كلمات بدلاً من عنوان.',
    openLinks: 'فتح الروابط من التطبيقات الأخرى',
    openLinksSubtitle: 'يُظهر خيار جياد عند الضغط على "فتح باستخدام" لرابط.',
    openLinksCaption: 'تُفتح صفحات الويب في متصفح جياد. أما روابط الملفات والفيديو فتفتح بطاقة تنزيل.',
    openLinksDefaultNote: 'جياد هو متصفحك الافتراضي.',
    openLinksOffNotice: 'لم يعد جياد متصفحك الافتراضي.',
    openLinksFailed: 'تعذّر تغيير هذا. حاول مرة أخرى.',
    addEngine: 'إضافة محرك بحث',
    addEngineSubtitle: 'استخدم موقعاً مثل SearXNG أو Kagi.',
    editEngine: 'تعديل محرك البحث',
    nameField: 'الاسم',
    namePlaceholder: 'SearXNG',
    addressField: 'عنوان البحث',
    addressHelper: 'استخدم %s حيث توضع كلمات البحث، مثل https://example.com/search?q=%s',
    save: 'حفظ',
    full: (max: number) => `يمكنك إضافة حتى ${max} محركات بحث. أزل واحداً لإضافة آخر.`,
    editLabel: (name: string) => `تعديل ${name}`,
    deleteLabel: (name: string) => `حذف ${name}`,
    deleted: (name: string) => `تمت إزالة ${name}.`,
    deletedFallback: (name: string) => `تمت إزالة ${name}. سيتم البحث باستخدام دك دك جو الآن.`,
    undo: 'تراجع',
  },
  startPage: {
    showFrequent: 'إظهار المواقع المتكررة الزيارة',
    showFrequentSubtitle: 'المواقع التي تفتحها أكثر، من سجلك.',
    showBookmarks: 'إظهار الإشارات المرجعية',
    showBookmarksSubtitle: 'صفحاتك المحفوظة، معروضة كمربعات.',
    caption: 'تظهر الصفحات الأخيرة أسفل صفحة البداية عند حفظ السجل.',
    allHidden: { title: 'صفحة البداية فارغة', body: 'أعد تفعيل قسم ما من إعدادات "صفحة البداية" في إعدادات المتصفح.' },
  },
  blocking: {
    adBlock: 'حظر الإعلانات',
    adBlockSubtitle: 'يحظر الإعلانات وأدوات التتبع في الصفحات التي تفتحها.',
    blocklists: 'قوائم التصفية',
    blocklistsSubtitle: 'قوائم الإعلانات وأدوات التتبع التي يحظرها جياد.',
    /** "7 lists on, updated 3 h ago". */
    listsSummary: (n: number, when: string | null) => `${n} ${n === 1 ? 'قائمة مفعّلة' : 'قوائم مفعّلة'}${when ? `، آخر تحديث ${when}` : ''}`,
    offSummary: 'متوقف لأن حظر الإعلانات متوقف',
    adSites: 'المواقع المسموح بها',
    adSitesCaption: 'مواقع تم إيقاف الحظر فيها. أزل موقعاً لحظره مرة أخرى.',
    sitesCount: (n: number) => (n === 0 ? 'لا شيء' : n === 1 ? 'موقع واحد' : `${n} مواقع`),
    hint: 'أوقف الحظر لموقع واحد من قائمة ⋮ في الصفحة.',
    offHint: 'تُحمّل الصفحات بالإعلانات وأدوات التتبع.',
    siteRules: 'المواقع ذات إعدادات خاصة',
  },
  siteRules: {
    add: 'إضافة موقع',
    addHint: 'أدخل عنوان موقع لضبط خيارات النوافذ المنبثقة وإعادة التوجيه.',
    invalidSite: 'أدخل عنوان موقع.',
    empty: { title: 'لم تُضف مواقع', body: 'تظهر هنا المواقع ذات إعدادات خاصة للنوافذ المنبثقة أو إعادة التوجيه.' },
    popups: 'النوافذ المنبثقة',
    useDefault: 'استخدام الافتراضي للمتصفح',
    useDefaultHint: 'يستخدم اختيار النوافذ المنبثقة في إعدادات المتصفح.',
    popupAllowed: 'النوافذ المنبثقة مسموحة',
    popupBlocked: 'النوافذ المنبثقة محظورة',
    redirectsBlocked: 'إعادة التوجيه محظورة',
    reset: 'إعادة ضبط إعدادات الموقع',
    allowRedirect: 'السماح دائماً',
    redirectScope: (from: string, to: string) => `من ${from} إلى ${to}`,
    destinations: 'وجهات إعادة التوجيه المسموح بها',
    addDestination: 'إضافة وجهة',
    addDestinationHint: (host: string) => `السماح لـ ${host} بإرسالك إلى هذا العنوان.`,
    addSubmit: 'إضافة',
    remove: 'إزالة',
    destinationPlaceholder: 'example.com',
    from: (host: string) => `من ${host}`,
    removeDestination: (from: string, to: string) => `إزالة إعادة التوجيه من ${from} إلى ${to}`,
    sameDestination: 'أدخل عنواناً على موقع مختلف.',
    duplicateDestination: 'إعادة التوجيه هذه مسموح بها بالفعل.',
  },
  blocklists: {
    unavailable: 'قوائم التصفية غير متاحة في هذا الإصدار.',
  },
  media: {
    hideSmall: 'إخفاء الملفات الصغيرة في "البحث عن الفيديو"',
    hideSmallSubtitle: 'الفيديو والصوت أقل من 1 MB، والصور أقل من 50 KB.',
    namePage: 'تسمية الملفات المكتشفة باسم الصفحة',
    namePageSubtitle: 'عندما لا يعني اسم الملف نفسه شيئاً.',
    filesButton: 'إظهار زر الملفات',
    filesButtonSubtitle: 'يطفو فوق صفحات الويب. اضغط مطولاً واسحب لتحريكه. خيار الملفات موجود أيضاً في قائمة ⋮ بالصفحة.',
  },
  sites: {
    search: 'البحث في المواقع',
    noMatch: 'لا توجد مواقع مطابقة',
    noMatchBody: 'جرّب جزءاً آخر من العنوان.',
    popupEmpty: { title: 'لا توجد مواقع مسموح بها', body: 'تظهر هنا المواقع التي سمحت لها بفتح النوافذ المنبثقة.' },
    blockInstead: 'حظر بدلاً منها',
  },
  popupCard: {
    block: 'حظر',
    allowOnce: 'السماح مرة واحدة',
    alwaysAllowShort: 'السماح دائماً',
    alwaysAllow: (host: string) => `السماح دائماً على ${host}`,
    /** The 5 s notice after Block. */
    blockedOn: (host: string) => `تم حظر النوافذ المنبثقة على ${host}`,
    undo: 'تراجع',
  },
  /** The site's pop-up choice in the ⋮ page menu. */
  popupSite: {
    ask: 'اسأل',
    allow: 'سماح',
    block: 'حظر',
    hint: { ask: 'يسأل في كل مرة', allow: 'مسموح دائماً هنا', block: 'محظور دائماً هنا' },
  },
  blockedPopups: {
    title: 'النوافذ المنبثقة المحظورة',
    row: 'النوافذ المنبثقة المحظورة',
    none: 'لا شيء',
    empty: { title: 'لم يُحظر شيء بعد', body: 'تظهر هنا النوافذ المنبثقة التي تحظرها، مع المواقع التي جاءت منها.' },
    countLine: (n: number, last: string) => (last ? `${n} محظورة · آخرها ${last}` : `${n} محظورة`),
    alwaysBlocked: 'محظورة دائماً',
    /** What a blocked link was: a new window, a redirect, or another app. */
    kinds: { window: 'نافذة منبثقة', redirect: 'إعادة توجيه', app: 'فتح تطبيق آخر' } as Record<string, string>,
    siteTitle: 'الروابط المحظورة',
    siteEmpty: { title: 'لا توجد روابط محظورة', body: 'لا توجد نوافذ منبثقة محظورة محفوظة لهذا الموقع.' },
    copyHint: 'اضغط أو اضغط مطولاً على رابط لنسخه.',
    copied: 'تم نسخ الرابط.',
    unblock: 'إلغاء الحظر',
    unblockBody: 'لم يعد هذا الموقع محظوراً دائماً. ستسألك نوافذه المنبثقة مرة أخرى.',
    allowInstead: 'السماح بدلاً من ذلك',
    allowInsteadBody: 'سيُسمح للنوافذ المنبثقة من هذا الموقع بالفتح.',
    clearLog: 'مسح السجل',
    clearLogBody: 'يزيل الروابط المحظورة المحفوظة لهذا الموقع. أما الحظر نفسه فيبقى.',
  },
};

/** The live one-line summaries the hub shows under each section. */
export function hubSummaries(p: BrowserPrefs): Record<HubSection, string> {
  const start = [p.showFrequentSites && 'المواقع المتكررة', p.showBookmarksOnStart && 'الإشارات المرجعية'].filter(Boolean);
  return {
    general: `${engineName(p.searchEngine, p.customEngines)} · النص ${p.browserTextZoom}% · ${p.darkPages ? 'الصفحات الداكنة مفعّلة' : 'الصفحات الداكنة متوقفة'}`,
    startPage: start.length ? start.join(' · ') : 'لا شيء معروض',
    privacy: `${p.privateBrowsing ? 'التصفح الخاص مفعّل' : 'التصفح الخاص متوقف'} · ${p.privateBrowsing || !p.saveHistory ? 'السجل غير محفوظ' : 'السجل محفوظ'}`,
    blocking: `${p.adBlock ? 'الإعلانات محظورة' : 'الإعلانات مسموحة'} · النوافذ المنبثقة: ${popupShort[p.popupPolicy]}`,
    more: `${p.hideSmallFiles ? 'إخفاء الملفات الصغيرة' : 'إظهار الملفات الصغيرة'} · ${p.httpsFirst ? 'Https عند الإمكان' : 'العناوين كما كُتبت'}`,
  };
}

// ---------------------------------------------------------------------------------------------
// clipboardCopy.ts
// ---------------------------------------------------------------------------------------------
export const clipboardCopy: LooseCopy<typeof EN_clipboardCopy> = {
  title: 'هل تريد تنزيل الرابط المنسوخ؟',
  download: 'تنزيل',
  downloadSpoken: 'تنزيل الرابط المنسوخ',
  notNow: 'ليس الآن',
  torrentFallback: 'تورنت من الحافظة',
  settingTitle: 'السؤال عن الروابط المنسوخة',
  settingSubtitle: 'يقرأ جياد الحافظة عند فتحه. يُظهر Android 12+ تنبيهاً.',
};

const MAGNET = /^magnet:/i;
const TORRENT_LINK = /\.torrent(\?|#|$)/i;

/** What to show under the title: a magnet's name, a link's file name, or its host. Never an info-hash. */
export function clipboardLabel(link: string): string {
  const t = link.trim();
  if (MAGNET.test(t)) {
    const m = /[?&]dn=([^&]+)/i.exec(t);
    if (m) {
      try {
        const name = decodeURIComponent(m[1].replace(/\+/g, ' ')).trim();
        if (name) return name;
      } catch {
        // fall through
      }
    }
    return clipboardCopy.torrentFallback;
  }
  try {
    const u = new URL(t);
    const last = u.pathname.split('/').filter(Boolean).pop() ?? '';
    let file = '';
    try {
      file = decodeURIComponent(last);
    } catch {
      file = last;
    }
    if (/\.[A-Za-z0-9]{1,8}$/.test(file)) return file;
    return u.host.replace(/^www\./, '');
  } catch {
    return clipboardCopy.torrentFallback;
  }
}

// ---------------------------------------------------------------------------------------------
// debridSettingsCopy.ts & debridAddCopy.ts
// ---------------------------------------------------------------------------------------------
export const debridSettingsCopy: LooseCopy<typeof EN_debridSettingsCopy> = {
  rowTitle: 'خدمات Debrid',
  pageTitle: 'خدمات Debrid',
  hubOff: 'متوقف',
  hubSignIn: 'أعد تسجيل الدخول',
  intro:
    'خدمة مدفوعة تنزّل التورنت نيابة عنك، ثم ترسل الملفات عبر رابط سريع. اختيارية.',
  servicesHeader: 'الخدمات',
  notConnected: 'غير متصل',
  signedOut: 'تم تسجيل الخروج · أعد تسجيل الدخول',
  connectedAs: (name: string | null, plan: string | null) => ['متصل', name ? `باسم ${name}` : null].filter(Boolean).join(' ') + (plan ? ` · ${plan}` : ''),
  planFree: 'الخطة المجانية',
  planTrial: 'تجريبية',
  planPremium: 'مميزة',
  premiumUntil: (date: string) => `الخطة المميزة حتى ${date}`,
  addingHeader: 'إضافة التورنت',
  useDebridTitle: 'استخدام Debrid',
  useDebridSubtitle: 'إظهار خياري "مباشر" أو "Debrid" عند إضافة تورنت.',
  defaultTitle: 'الافتراضي للتورنتات الجديدة',
  defaultCaption: 'يبدأ خيار "إضافة تورنت" على هذا الاختيار. يمكنك تغييره في كل مرة.',
  defaultPrivacy: 'مع Debrid، لا يُبحث عن رابط الماغنيت عبر الأقران.',
  /** The two segments of the one-line choice (Add torrent and this page) and the words under it. */
  directLabel: 'مباشر',
  debridLabel: (service: string) => `ديبريد · ${service}`,
  directCaption: 'من الأشخاص الذين يشاركونه',
  debridCaption: (service: string) => `يجلبها ${service}، ثم تُحفظ على هاتفك`,
  /** The fallback button and the "If the service doesn't have it" option. */
  downloadDirectly: 'التنزيل مباشرة',
  notCachedTitle: 'إذا لم تكن الخدمة تملكه',
  notCachedCaption: 'الجلب يستخدم أحد تنزيلات حسابك النشطة.',
  notCachedAsk: 'اسأل',
  notCachedFetch: 'اجلبه هناك',
  notCachedMaglev: 'تنزيل مباشر',
  removeDoneTitle: 'إزالة من الخدمة بعد التنزيل',
  removeDoneSubtitle: 'يحرّر مساحة حسابك بمجرد وصول الملفات إلى هاتفك.',
  seesNote: 'ترى الخدمة كل تورنت ترسله إليها وعنوان IP الخاص بك. أما الأقران فيرون الخدمة لا أنت.',
  bannerTitle: (service: string) => `قامت ${service} بتسجيل خروجك`,
  bannerBody: 'أعد تسجيل الدخول لمواصلة عمليات النقل.',
  bannerAction: 'أعد تسجيل الدخول',
  /** Under the Services card. Every service is Experimental. */
  experimentalNote: 'تجريبية. تحتاج كل خدمة إلى خطة مدفوعة وقد لا تعمل مع كل الحسابات.',
  /** Under a TorBox row on its Free plan. The account stays connected. */
  torboxFreeNote: 'TorBox المجانية لا تعمل في التطبيقات. أما الخطة المدفوعة فتعمل.',
};

/** One account sheet. `code` is "code" for TorBox and Real-Debrid, "PIN" for AllDebrid; Offcloud has only a pasted key. */
export const debridSheetCopy: LooseCopy<typeof EN_debridSheetCopy> = {
  connectTitle: (service: string) => `ربط ${service}`,
  connectBody: (service: string) => `سجّل الدخول في موقع ${service}، أو ألصق مفتاح API خاصتك.`,
  /** For a service with no sign-in on its website (Offcloud). */
  connectBodyKeyOnly: (service: string) => `ألصق مفتاح API الخاص بـ ${service}.`,
  experimental: (service: string) =>
    `تجريبية: تحتاج إلى خطة ${service} مدفوعة وقد لا تعمل مع كل الحسابات. أخبرنا بالنتيجة على GitHub.`,
  signInButton: (service: string) => `تسجيل الدخول عبر ${service}`,
  pasteKeyButton: 'لصق مفتاح API',
  signedOutBody: (service: string) => `قامت ${service} بتسجيل خروجك. أعد تسجيل الدخول لمواصلة عمليات النقل.`,
  openBody: (service: string, word: string) => `افتح ${service} وأدخل ${word}.`,
  codeWord: { torbox: 'الرمز', alldebrid: 'PIN', realdebrid: 'الرمز', offcloud: 'الرمز' },
  openButton: (service: string) => `فتح ${service}`,
  copyButton: (word: string) => `نسخ ${word}`,
  copied: (word: string) => (word === 'PIN' ? 'تم نسخ رمز PIN.' : 'تم نسخ الرمز.'),
  copyFailed: 'تعذّر النسخ. حدّد النص وانسخه.',
  openFailed: (service: string) => `تعذّر فتح ${service}. انسخ الرمز وافتحه بنفسك.`,
  footer: (minutes: number) => `يعمل الرمز لمدة ${minutes} دقيقة.`,
  footerPin: 'يعمل رمز PIN لمدة 10 دقائق.',
  expired: (word: string) => `انتهت صلاحية ${word}.`,
  newCode: (word: string) => `احصل على ${word} جديد`,
  denied: (service: string) => `تم إلغاء تسجيل الدخول على ${service}.`,
  tryAgain: 'حاول مرة أخرى',
  noNetwork: (service: string) => `تعذّر الوصول إلى ${service}. تحقق من اتصالك.`,
  waiting: 'في انتظار موافقتك…',
  keyLabel: 'مفتاح API',
  keyHelp: {
    torbox: 'تجده في TorBox ضمن الإعدادات، مفتاح API.',
    alldebrid: 'تجده في alldebrid.com/apikeys.',
    realdebrid: 'تجِد رمز API الخاص بك في real-debrid.com/apitoken.',
    offcloud: 'تجده في Offcloud ضمن الحساب، مفتاح API.',
  },
  connect: 'ربط',
  keyRefused: (service: string) => `لم تقبل ${service} هذا المفتاح.`,
  back: 'رجوع',
  connected: (service: string) => `تم الاتصال بـ ${service}.`,
  linesName: (name: string) => `متصل باسم ${name}`,
  linesPlan: (plan: string) => `الخطة: ${plan}`,
  disconnect: 'قطع الاتصال',
  disconnectTitle: (service: string) => `قطع الاتصال عن ${service}؟`,
  disconnectBody: (service: string) => `ينسى جياد مفتاحك. تبقى التورنتات الموجودة بالفعل على ${service} في حسابك عليها.`,
  disconnectJobs: (n: number, service: string) =>
    `${n === 1 ? 'سيتوقف تنزيل واحد يستخدم' : `ستتوقف ${n} تنزيلات تستخدم`} ${service}. تبقى ملفاتها غير المكتملة في تنزيلاتك ولا يُحذف شيء.`,
  cancel: 'إلغاء',
  disconnected: (service: string) => `تم قطع الاتصال عن ${service}.`,
  stopped: (n: number, service: string) => `تم إيقاف ${n === 1 ? 'تنزيل واحد' : `${n} تنزيلات`} على ${service}.`,
  disconnectFailed: 'تعذّر قطع الاتصال. حاول مرة أخرى.',
};

export const debridAddCopy: LooseCopy<typeof EN_debridAddCopy> = {
  directLabel: debridSettingsCopy.directLabel,
  debridLabel: debridSettingsCopy.debridLabel,
  /** The caption under the one-line choice: it follows what is picked. */
  directCaption: debridSettingsCopy.directCaption,
  debridCaption: debridSettingsCopy.debridCaption,
  choiceLabel: 'التنزيل باستخدام',
  serviceSheetTitle: 'خدمة Debrid',
  chooseService: 'اختر خدمة',
  checking: (service: string) => `جارٍ الفحص على ${service}`,
  ready: (service: string) => `جاهز على ${service}`,
  checkFailed: (service: string) => `تعذّر الفحص على ${service}`,
  willCheck: (service: string) => `ستتحقق ${service} مما إذا كان لديها هذا.`,
  notThereTitle: (service: string) => `${service} لا يملك هذا بعد`,
  notThereBody: (service: string) =>
    `يمكن لـ ${service} جلبه لك، لكن ذلك يستخدم أحد تنزيلاتك النشطة هناك. أو نزّله مباشرة من الأشخاص الذين يشاركونه.`,
  fetchIt: (service: string) => `اجلبه على ${service}`,
  sendTo: (service: string) => `إرسال إلى ${service}`,
  /** The preview's main button once the service has the files. */
  startDownload: (size: string) => `بدء التنزيل · ${size}`,
  download: 'تنزيل',
  sent: (service: string) => `أُرسل إلى ${service}.`,
  useMaglev: (service: string) => `${service} لا يملك هذا. جارٍ التنزيل مباشرة.`,
  sizeUnknown: (service: string) => `الحجم غير معروف حتى يصل إلى ${service}`,
  fileOnly: (service: string) => `لا تستطيع ${service} استقبال ملف .torrent بعد. نزّله مباشرة بدلاً من ذلك.`,
  sendFailed: (service: string) => `تعذّر إرسال هذا إلى ${service}.`,
  alreadyThere: 'هذا التورنت موجود بالفعل في التنزيلات.',
  /** The saved default service is signed out: Add torrent waits instead of reading the magnet from peers. */
  signInAgainTitle: (service: string) => `تحتاج ${service} إلى تسجيل دخولك مرة أخرى`,
  /** The accounts could not be read, so Maglev can't tell whether the default service works. */
  unreadableTitle: (service: string) => `تعذّر تحميل حسابك في ${service}`,
  blockedBody: (service: string) => `التورنتات مضبوطة للتنزيل عبر ${service}. سجّل الدخول لمواصلة استخدامه، أو نزّل هذا مباشرة.`,
  signIn: 'تسجيل الدخول',
  downloadDirectly: debridSettingsCopy.downloadDirectly,
};

// ---------------------------------------------------------------------------------------------
// filterListsCopy.ts
// ---------------------------------------------------------------------------------------------
export const filterListsCopy: LooseCopy<typeof EN_filterListsCopy> = {
  sections: { ads: 'الإعلانات', privacy: 'الخصوصية', security: 'الأمان', fixes: 'الإصلاحات', hosts: 'قوائم Hosts' },
  lists: {
    easylist: { name: 'EasyList', line: 'الإعلانات في معظم مواقع الويب.' },
    'ubo-filters': { name: 'فلاتر uBlock Origin', line: 'المزيد من الإعلانات والنوافذ المنبثقة التي تفوت EasyList.' },
    easyprivacy: { name: 'EasyPrivacy', line: 'أدوات التتبع التي تلاحقك من موقع إلى آخر.' },
    'ubo-privacy': { name: 'خصوصية uBlock Origin', line: 'المزيد من أدوات التتبع والتتبّع المضافة إلى الروابط.' },
    'ubo-badware': { name: 'ملفات uBlock Origin الضارة', line: 'المواقع المعروفة بالاحتيال والبرمجيات الضارة.' },
    'ubo-unbreak': { name: 'إصلاحات uBlock Origin', line: 'يسمح بمرور ما تحتاجه المواقع لتعمل.' },
    'ubo-quick-fixes': { name: 'إصلاحات uBlock Origin السريعة', line: 'إصلاحات للمواقع التي تعطّلها القوائم الأخرى، غالباً في اليوم نفسه.' },
    'anti-adblock': { name: 'قائمة إزالة تحذيرات مانع الإعلانات (Adblock Warning Removal List)', line: 'يخفي تحذيرات "أوقف مانع الإعلانات" لتسمح لك المواقع بالقراءة.' },
    'maglev-fixes': { name: 'إصلاحات جياد', line: 'نوافذ تسجيل الدخول المنبثقة ولافتات "افتح في التطبيق" التي تفوت القوائم الأخرى.' },
    'hagezi-pro': { name: 'HaGeZi Pro: أدوات التتبع والقياس', line: 'خوادم التتبع والقياس والإعلانات التي تلتقطها مانعات DNS.' },
    stevenblack: { name: 'قوائم StevenBlack hosts', line: 'قائمة كبيرة من عناوين الإعلانات والبرمجيات الضارة.' },
  } as Record<string, { name: string; line: string }>,
  /** The groups of uBlock Origin's catalog, in its order after Maglev's own lists. */
  groups: {
    builtIn: 'مدمج',
    ads: 'الإعلانات',
    privacy: 'الخصوصية',
    malware: 'البرمجيات الضارة',
    annoyances: 'الإزعاجات',
    multipurpose: 'متعددة الأغراض',
    regions: 'المناطق',
  },
  /** Regions: a closed row with the count; the codes under a list are its countries. */
  regions: {
    count: (n: number) => `${n} ${n === 1 ? 'قائمة' : 'قوائم'}`,
    on: (n: number) => `${n} مفعّلة`,
    show: 'عرض',
    hide: 'إخفاء',
    codes: (codes: string[]) => codes.join(' · '),
  },
  /** An address added before 1.4, shown under Hosts by its host name. */
  customLine: 'عنوان قائمة أضفته أنت.',
  notOnPhone: 'ليس على هاتفك حتى تفعّله.',
  /** The line under the title. */
  status: {
    ready: (n: number, auto: boolean) =>
      `${n} ${n === 1 ? 'قائمة مفعّلة' : 'قوائم مفعّلة'}.${auto ? ' تُحدَّث يومياً عبر Wi-Fi.' : ''}`,
    applying: 'جارٍ تطبيق التغييرات',
    applyingBody: 'أي صفحة تفتحها الآن تنتظر حتى يكتمل.',
    updating: (n: number) => `جارٍ فحص ${n} ${n === 1 ? 'قائمة' : 'قوائم'} بحثاً عن إصدارات جديدة`,
    updatingBody: 'يستمر الحظر في العمل أثناء ذلك.',
    starting: 'جارٍ تجهيز القوائم.',
    /** No engine yet on a 2 GB phone: it comes into memory only with the browser. */
    loadsWithBrowser: 'تُحمَّل القوائم عند أول فتح للمتصفح، لتوفير الذاكرة.',
    /** A phone with no working WebView: there is no browser to block for. */
    noBrowser: 'لا يستطيع المتصفح الفتح على هذا الهاتف، لذا القوائم غير مستخدمة.',
  },
  /** A row's last line. */
  row: {
    updated: (when: string) => `آخر تحديث ${when}`,
    downloading: 'جارٍ التنزيل…',
    rules: (n: number) => `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} ${Math.round(n) === 1 ? 'قاعدة' : 'قاعدة'}`,
    couldntUpdate: 'تعذّر التحديث',
    waiting: 'ليس على هاتفك بعد. اضغط "التحديث الآن" للحصول عليه.',
    /** A first download that didn't work: the switch went back off (you tapped it) or stays on and tries again. */
    couldntDownload: 'تعذّر تنزيل هذه القائمة. تحقق من اتصالك وحاول مرة أخرى.',
    couldntDownloadRetry: 'تعذّر تنزيل هذه القائمة بعد. سيعيد جياد المحاولة مع التحديث القادم.',
    unusable: 'تعذّر استخدام الملف الذي أُرسل. فعّلها للمحاولة مرة أخرى.',
    unusableRetry: 'تعذّر استخدام الملف الذي أُرسل. سيعيد جياد المحاولة مع التحديث القادم.',
    /** Downloaded, but your phone couldn't load it with the other lists on; the switch went back off. */
    couldntLoad: 'تعذّر على هاتفك تحميل هذه القائمة. فعّلها للمحاولة مرة أخرى.',
  },
  updateNow: 'التحديث الآن',
  /** Under the button while a list that is on is waiting for its first download. */
  updateNowHint: 'تُنزَّل القوائم المنتظرة أيضاً.',
  updating: 'جارٍ التحديث',
  /** Update now's result line. Not stored; the "Updated" times are the answer when a list went live. */
  upToDate: 'محدّثة',
  refused: (names: string) => `لم يُستخدم الإصدار الجديد من ${names}. لا يزال الحظر يستخدم النسخة الموجودة على هاتفك.`,
  failedTitle: (n: number) => `تعذّر تحديث ${n} ${n === 1 ? 'قائمة' : 'قوائم'}`,
  failedBody: (hosts: string) => `لم يستجب ${hosts}. لا يزال الحظر يستخدم النسخ الموجودة على هاتفك.`,
  failedBodyNoHost: 'لم يستجب مضيف قائمة ما. لا يزال الحظر يستخدم النسخ الموجودة على هاتفك.',
  tryAgain: 'حاول مرة أخرى',
  /** A rebuild after a switch failed or ran out of time: the switch went back. */
  couldntApply: (names: string) => `تعذّر تطبيق هذا التغيير على ${names}.`,
  addList: 'إضافة عنوان قائمة',
  addListSubtitle: 'رابط لملف hosts.',
  addListInvalid: 'استخدم عنواناً يبدأ بـ https.',
  remove: (name: string) => `إزالة ${name}`,
  credit: 'تأتي القوائم من المشاريع التي تصنعها: easylist.to وuBlock Origin وStevenBlack على GitHub.',
  /** Lists from uBlock Origin's catalog are not part of Maglev. */
  downloadedNote: 'القائمة التي تفعّلها تُنزَّل إلى هاتفك من مؤلفيها. أما قائمة القوائم فتأتي من uBlock Origin بإصدار عمره يوم أو أكثر.',
};

/** The names of uBlock Origin's catalog lists (`ubo:<id>`), in Arabic display names. */
export const catalogNames = new Map<string, string>([
  ['ubo:ublock-experimental', 'فلاتر uBlock – تجريبية'],
  ['ubo:adguard-generic', 'AdGuard – الإعلانات'],
  ['ubo:adguard-mobile', 'AdGuard – إعلانات الهاتف'],
  ['ubo:adguard-spyware-url', 'AdGuard/uBO – حماية التتبع في الروابط'],
  ['ubo:block-lan', 'حظر الاختراق الخارجي إلى الشبكة المحلية'],
  ['ubo:urlhaus-1', 'قائمة حظر الروابط الضارة عبر الإنترنت'],
  ['ubo:curben-phishing', 'قائمة حظر التصيّد'],
  ['ubo:adguard-cookies', 'AdGuard – إشعارات الكوكيز'],
  ['ubo:ublock-cookies-easylist', 'فلاتر uBlock – إشعارات الكوكيز'],
  ['ubo:fanboy-cookiemonster', 'EasyList – إشعارات الكوكيز'],
  ['ubo:adguard-social', 'AdGuard – أدوات التواصل الاجتماعي'],
  ['ubo:fanboy-social', 'EasyList – أدوات التواصل الاجتماعي'],
  ['ubo:fanboy-thirdparty_social', 'Fanboy – ضد فيسبوك'],
  ['ubo:adguard-popup-overlays', 'AdGuard – النوافذ المنبثقة المتراكبة'],
  ['ubo:adguard-mobile-app-banners', 'AdGuard – لافتات فتح تطبيقات الهاتف'],
  ['ubo:adguard-other-annoyances', 'AdGuard – إزعاجات أخرى'],
  ['ubo:adguard-widgets', 'AdGuard – الأدوات المصغّرة'],
  ['ubo:easylist-annoyances', 'EasyList – إزعاجات أخرى'],
  ['ubo:easylist-chat', 'EasyList – أدوات الدردشة'],
  ['ubo:fanboy-ai-suggestions', 'EasyList – أدوات الذكاء الاصطناعي'],
  ['ubo:easylist-newsletters', 'EasyList – إشعارات النشرات البريدية'],
  ['ubo:easylist-notifications', 'EasyList – الإشعارات'],
  ['ubo:ublock-annoyances', 'فلاتر uBlock – الإزعاجات'],
  ['ubo:dpollock-0', 'ملف hosts الخاص بـ Dan Pollock'],
  ['ubo:plowe-0', 'قائمة خوادم إعلانات Peter Lowe'],
  ['ubo:alb-0', 'قائمة حظر الإعلانات لألبانيا'],
  ['ubo:ara-0', 'قائمة AR للإعلانات العربية'],
  ['ubo:bgr-0', 'قائمة حظر الإعلانات البلغارية'],
  ['ubo:chn-0', 'AdGuard الصينية'],
  ['ubo:cze-0', 'EasyList التشيكية والسلوفاكية'],
  ['ubo:deu-0', 'EasyList ألمانيا'],
  ['ubo:est-0', 'فلتر إستونيا'],
  ['ubo:fin-0', 'قائمة حظر الإعلانات لفنلندا'],
  ['ubo:fra-0', 'AdGuard الفرنسية'],
  ['ubo:grc-0', 'فلتر الإعلانات اليوناني'],
  ['ubo:hrv-0', 'فلاتر الصربية والكرواتية'],
  ['ubo:hun-0', 'فلتر المجر'],
  ['ubo:idn-0', 'ABPindo للإعلانات الإندونيسية والماليزية'],
  ['ubo:ind-0', 'IndianList للإعلانات الهندية'],
  ['ubo:irn-0', 'قائمة حظر الإعلانات الفارسية'],
  ['ubo:isl-0', 'قائمة حظر الإعلانات الآيسلندية'],
  ['ubo:isr-0', 'EasyList العبرية'],
  ['ubo:ita-0', 'EasyList إيطاليا'],
  ['ubo:jpn-1', 'AdGuard اليابانية'],
  ['ubo:kor-1', 'قائمة حظر الإعلانات الكورية'],
  ['ubo:ltu-0', 'EasyList ليتوانيا'],
  ['ubo:lva-0', 'قائمة لاتفيا'],
  ['ubo:mkd-0', 'فلاتر الإعلانات المقدونية'],
  ['ubo:nor-0', 'فلاتر الشمال (النرويجية والدنماركية والآيسلندية)'],
  ['ubo:pol-0', 'الفلاتر البولندية الرسمية لـ uBlock Origin'],
  ['ubo:pol-3', 'قائمة تحذيرات CERT.PL البولندية'],
  ['ubo:rou-1', 'قائمة حظر الإعلانات الرومانية (الخفيفة)'],
  ['ubo:rus-0', 'RU AdList للإعلانات الروسية'],
  ['ubo:rus-1', 'RU AdList – أدوات العدّ'],
  ['ubo:spa-0', 'EasyList الإسبانية'],
  ['ubo:spa-1', 'AdGuard الإسبانية والبرتغالية'],
  ['ubo:svn-0', 'قائمة سلوفينيا'],
  ['ubo:swe-1', 'فلتر Frellwit السويدي'],
  ['ubo:tha-0', 'EasyList تايلاند'],
  ['ubo:tur-0', 'AdGuard التركية'],
  ['ubo:ukr-0', 'AdGuard الأوكرانية'],
  ['ubo:vie-1', 'قائمة ABPVN الفيتنامية'],
]);

/** The plain name of a list id, for rows, notices and the blocked page. */
export function filterListName(id: string, url?: string | null): string {
  const known = filterListsCopy.lists[id];
  if (known) return known.name;
  const fromCatalog = catalogNames.get(id);
  if (fromCatalog) return fromCatalog.replace(/^(?:[a-z]{2,3}\s+)*[a-z]{2,3}:\s*/, '');
  if (url) {
    const m = /^https:\/\/([^/?#]+)/i.exec(url);
    if (m) return m[1];
  }
  return 'قائمة أضفتها أنت';
}

// ---------------------------------------------------------------------------------------------
// selfUpdateCopy.ts
// ---------------------------------------------------------------------------------------------
export const videoSitesCopy: LooseCopy<typeof EN_selfUpdateVideoSitesCopy> = {
  /** "Version 2026.11.23 · checked 2 h ago". */
  readerLine: (version: string | null, checked: string | null) =>
    `الإصدار ${version ?? 'المدمج'} · ${checked ? `آخر فحص ${checked}` : 'لم يُفحص بعد'}`,
  /** Under the reader line while the copy that came with the app still runs. */
  builtIn: 'لا يزال الإصدار الذي جاء مع التطبيق، وهو إصدار ترفضه المواقع. يُحدَّث عبر Wi-Fi، أو اضغط "فحص الآن".',
  results: {
    blocked: 'إعدادات شبكتك تحظر هذا التنزيل الآن.',
    rolledBack: 'لم يعمل أحدث إصدار على هذا الهاتف، لذا احتفظ جياد بالإصدار الذي يعمل. اضغط "فحص الآن" للمحاولة مرة أخرى.',
    /** Under the rolled-back line: which kind of failure it was. The run's own text stays in the debug log. */
    rolledBackError: 'توقف بسبب خطأ.',
    rolledBackTimeout: 'استغرق وقتاً طويلاً.',
    failed: (why: string | null) => (why ? `لم يكتمل آخر فحص: ${why}` : 'لم يكتمل آخر فحص. سيعيد جياد المحاولة لاحقاً.'),
  },
  notices: {
    updated: (version: string | null) => `تم تحديث قارئ الفيديو إلى ${version ?? 'أحدث إصدار'}`,
    current: (version: string | null) => `قارئ الفيديو محدّث${version ? ` (${version})` : ''}`,
    rolledBack: 'لم يعمل أحدث قارئ فيديو على هذا الهاتف، لذا احتفظ جياد بالإصدار الذي يعمل.',
    blocked: 'إعدادات شبكتك تحظر هذا التنزيل الآن.',
    failed: 'تعذّر تحديث قارئ الفيديو. تحقق من اتصالك.',
  },
  /** The add screen, after a read failed on the copy that came with the app. */
  add: {
    updateNow: 'التحديث الآن',
    updateFailed: 'تعذّر تحديث دعم الفيديو. تحقق من اتصالك وحاول مرة أخرى.',
  },
};

// ---------------------------------------------------------------------------------------------
// aboutCopy.ts
// ---------------------------------------------------------------------------------------------
export const aboutExtrasCopy: LooseCopy<typeof EN_aboutExtrasCopy> = {
  tagline: 'ينزّل أي رابط تقريباً: فيديوهات وملفات وروابط ماغنيت وتورنت.',
  licence: { title: 'ترخيص مفتوح المصدر', value: 'GPL-3.0', hint: 'يفتح صفحة الترخيص' },
  website: { title: 'الموقع الإلكتروني', hint: 'يفتح موقع جياد في متصفحك' },
  privacy: { title: 'سياسة الخصوصية', hint: 'يفتح سياسة الخصوصية في متصفحك' },
  reddit: { title: 'مجتمع جياد', subtitle: 'أدوات ودعم جياد', hint: 'يفتح مجتمع جياد على GitHub' },
  sections: { help: 'المساعدة', community: 'المجتمع', legal: 'قانوني' },
  help: {
    title: 'المساعدة والأدلة',
    subtitle: 'دليل الاستخدام وكل الإعدادات ورسائل الخطأ',
    hint: 'يفتح وثائق جياد في متصفحك',
  },
  releaseNotes: 'ملاحظات الإصدار',
  openFailed: 'تعذّر فتح هذا الرابط. حاول مرة أخرى من المتصفح.',
  releaseNotesFor: (version: string) => `ملاحظات الإصدار ${version}`,
  licences: {
    title: 'التراخيص',
    intro: 'جياد برنامج حر بموجب ترخيص GNU General Public License v3.0.',
    read: 'قراءة الترخيص',
    readHint: 'يفتح نص الترخيص على GitHub',
    builtWith: 'مبني باستخدام',
    rowHint: 'يفتح صفحة المشروع',
  },
  debugLog: {
    title: 'تصدير سجل التشخيص',
    subtitle: 'لتقارير الأعطال',
    dialogTitle: 'مشاركة سجل التشخيص؟',
    dialogBody: 'قد يتضمن السجل أسماء الملفات وعناوين المواقع. أرسله فقط إلى شخص تثق به.',
    share: 'مشاركة',
    cancel: 'إلغاء',
    failed: 'تعذّر إنشاء سجل التشخيص.',
  },
  notes: {
    title: 'ما الجديد',
    noneTitle: 'لا توجد ملاحظات إصدار',
    none: 'لا توجد ملاحظات لهذا الإصدار.',
  },
  support: {
    // The row on the About list.
    row: { title: 'دعم جياد', subtitle: 'ساعد في إبقائه مجانياً وبلا إعلانات', hint: 'يعرض طرق دعم جياد' },
    sheetTitle: 'دعم جياد',
    intro:
      'جياد مجاني ومفتوح المصدر، بلا إعلانات وبلا نسخة مدفوعة. يساهم الدعم في تمويل الوقت المخصص لإصلاح الأخطاء والتجربة على هواتف حقيقية وبناء ما يطلبه المستخدمون.',
    sponsors: {
      title: 'GitHub Sponsors',
      subtitle: 'شهري أو لمرة واحدة',
      hint: 'يفتح GitHub Sponsors',
      linkCopied: 'تعذّر فتح الرابط. تم نسخ الرابط.',
      linkFailed: (url: string) => `تعذّر فتح الرابط. ${url}`,
    },
    kofi: {
      title: 'Ko-fi',
      subtitle: 'إكراميات لمرة واحدة',
      hint: 'يفتح Ko-fi',
      linkCopied: 'تعذّر فتح الرابط. تم نسخ الرابط.',
      linkFailed: (url: string) => `تعذّر فتح الرابط. ${url}`,
    },
    upi: {
      title: 'UPI',
      subtitle: 'امسح الرمز أو انسخ المعرّف',
      hint: 'يعرض رمز ومعرّف UPI',
      back: 'رجوع',
      backHint: 'يعود إلى خيارات الدعم',
      copied: 'تم نسخ المعرّف',
      copyFailed: `معرّف UPI: ${EN_UPI_ID}`,
      qrLabel: `رمز QR الخاص بـ UPI للمعرّف ${EN_UPI_ID}`,
      copy: 'نسخ المعرّف',
      note: 'امسح هذا الرمز أو انسخ المعرّف في تطبيق الدفع.',
    },
    ticket: {
      top: 'مجاني · بلا إعلانات · مفتوح المصدر',
      title: 'هل تستمتع بجياد؟ ادعمه',
      body: 'عبر GitHub Sponsors أو Ko-fi أو UPI. كل مساهمة تُبقيه مستمراً.',
      stub: 'إكرامية',
      label: 'هل تستمتع بجياد؟ ادعمه',
      hint: 'يعرض خيارات الدعم',
    },
  },
  carousel: {
    region: 'العروض الترويجية، عنصران',
    slide: (n: number, total: number, name: string) => `${n} من ${total}: ${name}`,
    starName: 'امنح جياد نجمة على GitHub',
    supportName: 'دعم جياد',
    show: (n: number, total: number, name: string) => `التذكرة ${n} من ${total}: ${name}`,
  },
};

// ---------------------------------------------------------------------------------------------
// highlights.ts
// ---------------------------------------------------------------------------------------------
export const HIGHLIGHTS: LooseCopy<typeof EN_HIGHLIGHTS> = {
  '0.30': {
    title: 'الترجمات',
    body: 'ابحث واحفظ الترجمات للفيديوهات التي نزّلتها، من مصادر مجانية. دون الحاجة إلى حساب.',
    icon: 'subtitles',
    tryRoute: '/settings/subtitles',
    tryLabel: 'إعداد الترجمات',
  },
  '1.0': {
    title: 'نزّل أي رابط تقريباً',
    body: 'شارك أو ألصق رابطاً من YouTube أو X أو Instagram واختر الجودة. الملفات وروابط الماغنيت والتورنت تعمل كما في السابق.',
    icon: 'link',
    tryRoute: '/add-torrent',
    tryLabel: 'جرّب رابطاً',
    note: 'روابط الفيديو جديدة وقد يفشل بعض المواقع. إذا حدث ذلك، أخبرنا عبر "الإبلاغ عن خطأ" في الإعدادات ← حول.',
  },
  '1.3': {
    title: 'تحديث كبير',
    body: 'تطوّرت تنزيلات الفيديو كثيراً، وجاء معها الكثير أيضاً:',
    icon: 'play',
    tryRoute: '/add-torrent',
    tryLabel: 'جرّب رابطاً',
    points: [
      'شارك فيديو ونزّله دون مغادرة تطبيقك',
      'احفظ الصوت بأفضل جودة أو Opus أو M4A أو MP3',
      'نزّل قوائم التشغيل والفيديوهات من أي موقع تقريباً',
      'سجّل الدخول للفيديوهات التي تحتاج إلى حسابك',
      'امنح تنزيلاً متعثراً رابطاً جديداً',
      'رتّب التنزيلات الجديدة في مجلدات حسب النوع',
    ],
    note: 'إضافة إلى تحسينات وإصلاحات أصغر كثيرة. اقرأ ملاحظات الإصدار لرؤية كل شيء.',
    notesLabel: 'شاهد كل ما هو جديد',
  },
  '1.4': {
    title: 'مانع إعلانات جديد، وخدمة Debrid',
    body: 'متصفح جياد يحظر الإعلانات مثل أفضل المانعات، ويمكن تنزيل التورنت عبر TorBox:',
    icon: 'shield',
    tryRoute: '/settings/browser-blocklists',
    tryLabel: 'عرض قوائم التصفية',
    experimental: true,
    points: [
      'مبني على محرك الحظر الخاص بـ Brave، مع قوائم uBlock Origin',
      'يخفي مربعات الإعلانات المتبقية ويُصلح المواقع التي تحارب مانعات الإعلانات',
      'نزّل التورنت عبر TorBox، وهي خدمة Debrid',
      'صور لكل فيديو في قائمة التشغيل',
      'المزيد من النصائح في الإعدادات ← النصائح',
    ],
    note: 'خدمة Debrid تجريبية وتحتاج إلى خطة مدفوعة مع الخدمة. لا يمكن استخدام حسابات TorBox المجانية من التطبيقات. فعّلها من الإعدادات ← خدمات Debrid.',
    notesLabel: 'شاهد كل ما هو جديد',
  },
  '1.5': {
    title: 'وضع التعزيز: Wi-Fi وبيانات الهاتف معاً',
    body: 'يمكن لتنزيلات الروابط والفيديو استخدام الاتصالين في آنٍ واحد لتكتمل أسرع. ويمكنك تحديد حد يومي أو شهري لبيانات الهاتف.',
    icon: 'bandwidth',
    tryRoute: '/settings/speed',
    tryLabel: 'تفعيل وضع التعزيز',
    note: 'والمزيد أيضاً. راجع ملاحظات الإصدار لمعرفة كل ما هو جديد.',
    notesLabel: 'شاهد كل ما هو جديد',
  },
};
