import { sizeLabel } from '../format.ts';
import type { LooseCopy } from './index.ts';
import type {
  notices as EN_notices,
  banners as EN_banners,
  SEARCH_TURN_ON_MORE as EN_SEARCH_TURN_ON_MORE,
  SEARCH_ADD_SOURCES as EN_SEARCH_ADD_SOURCES,
  offSourcesSentence as EN_offSourcesSentence,
  empty as EN_empty,
  trackerListCopy as EN_trackerListCopy,
  addTorrentFilterCopy as EN_addTorrentFilterCopy,
  addTorrentSpaceCopy as EN_addTorrentSpaceCopy,
  spaceCheckCopy as EN_spaceCheckCopy,
  addressCopy as EN_addressCopy,
  historyCopy as EN_historyCopy,
  noWebView as EN_noWebView,
  browserTabs as EN_browserTabs,
  foundTray as EN_foundTray,
  partsRow as EN_partsRow,
  saveToCard as EN_saveToCard,
  savedFoldersCopy as EN_savedFoldersCopy,
  streamSheet as EN_streamSheet,
  onboarding as EN_onboarding,
  addMenu as EN_addMenu,
  BROWSER_LINK_REFUSED as EN_BROWSER_LINK_REFUSED,
  BROWSER_FILE_REFUSED as EN_BROWSER_FILE_REFUSED,
  linkBatchCopy as EN_linkBatchCopy,
  mobileDataLine as EN_mobileDataLine,
  mobileDataCountLine as EN_mobileDataCountLine,
  keptLinkCopy as EN_keptLinkCopy,
  fontStyleCopy as EN_fontStyleCopy,
  tabsCopy as EN_tabsCopy,
  appIconCopy as EN_appIconCopy,
  errorScreenCopy as EN_errorScreenCopy,
  playCopy as EN_playCopy,
  storageCopy as EN_storageCopy,
  sortByTypeCopy as EN_sortByTypeCopy,
  backupCopy as EN_backupCopy,
  statsCopy as EN_statsCopy,
  photoCopy as EN_photoCopy,
} from '../copy.ts';

const toName = (s: string | number) => String(s);

export const notices: LooseCopy<typeof EN_notices> = {
  statsForgotten: 'تم مسح سجل الإحصائيات.',
  statsForgetFailed: 'تعذّر مسح سجل الإحصائيات. حاول مرة أخرى.',
  statsTicketFailed: 'تعذّرت مشاركة البطاقة. حاول مرة أخرى.',
  /** Used by more than one screen. */
  common: {
    retryFailed: 'تعذّرت إعادة المحاولة.',
  },
  /** Inline errors set by a screen and shown in a banner or sheet. */
  inline: {
    notTorrentFile: 'هذا ليس ملف .torrent.',
    openFileFailed: 'تعذّر فتح هذا الملف.',
    clipboardEmpty: 'الحافظة فارغة.',
    clipboardNoLink: 'ما نسخته ليس رابطاً.',
    startDownloadFailed: 'تعذّر بدء هذا التنزيل.',
    folderPickerFailed: 'تعذّر فتح أداة اختيار المجلد. حاول مرة أخرى.',
    defaultFolderFailed: 'تعذّرت إعادة تعيين مجلد التنزيل. حاول مرة أخرى.',
    folderNotDirect: 'لا يستطيع جياد الحفظ مباشرةً في هذا المجلد. اختر مجلداً آخر.',
    storageRefused: 'تم رفض الوصول إلى مساحة التخزين. ستُحفظ الملفات في مساحة تخزين التطبيق بدلاً من ذلك.',
    readFileFailed: 'تعذّرت قراءة هذا الملف. اختر ملفاً آخر.',
    removeTorrentFailed: 'تعذّرت إزالة هذا التورنت. حاول مرة أخرى.',
    shareFailed: 'تعذّرت المشاركة. حاول مرة أخرى.',
    resumeFailed: 'تعذّر استئناف التورنت.',
    streamFailed: 'تعذّر بدء البث.',
    noPlayer: 'لم يتم العثور على مشغل فيديو. ثبّت VLC أو أي مشغل آخر.',
    readInfoFailed: 'تعذّرت قراءة معلومات التورنت.',
    apiKeyFailed: 'تعذّر حفظ مفتاح API على هذا الجهاز. حاول مرة أخرى.',
  },
  /** context/EngineContext.tsx */
  engine: {
    removed: (name: string | number) => `تمت إزالة ${toName(name)}.`,
    removedMany: (count: string | number) => `تمت إزالة ${toName(count)} من التحميلات.`,
    removeFailed: (name: string | number) => `تعذّرت إزالة ${toName(name)}. حاول مرة أخرى.`,
    removeFailedMany: (count: string | number) => `تعذّرت إزالة ${toName(count)} من التحميلات. حاول مرة أخرى.`,
    /** A finished file couldn't be moved into the chosen folder (deleted, say). It stays in app storage. */
    copyFailed: 'لا يمكن الحفظ في مجلدك.',
    pauseFailed: (label: string | number) => `تعذّر إيقاف ${toName(label)} مؤقتاً. حاول مرة أخرى.`,
    resumeFailed: (label: string | number) => `تعذّر استئناف ${toName(label)}. حاول مرة أخرى.`,
    pauseAllFailed: 'تعذّر إيقاف الكل مؤقتاً. حاول مرة أخرى.',
    resumeAllFailed: 'تعذّر استئناف الكل. حاول مرة أخرى.',
    /** A resume the engine held as Storage full because the room for what is left isn't there. */
    resumeNoSpace: 'لا توجد مساحة كافية للاستئناف. حرّر بعض المساحة.',
    /** A Retry the engine held as Storage full the same way. */
    retryNoSpace: 'لا توجد مساحة كافية لإعادة المحاولة. حرّر بعض المساحة.',
    /** Held the same way, but it alone would fit: the downloads already writing on that storage take the room. */
    resumeNoSpaceOthers: 'تحتاج تنزيلات أخرى إلى هذه المساحة. أوقف إحداها مؤقتاً أو حرّر بعض المساحة.',
    downloadActionFailed: (verb: string | number) => `تعذّر تنفيذ الإجراء «${toName(verb)}». حاول مرة أخرى.`,
  },
  /** Multi-select actions on Transfers. */
  bulk: {
    someFailed: (done: string | number, failed: string | number, verb: string | number) =>
      `تم تنفيذ «${toName(verb)}» لـ${toName(done)}. تعذّر إتمام ${toName(failed)}.`,
    allFailed: (failed: string | number, verb: string | number) => `تعذّر تنفيذ «${toName(verb)}» لـ${toName(failed)}.`,
  },
  browser: {
    popup: 'تم حظر نافذة منبثقة.',
    scheme: 'تم حظر رابط يحاول فتح تطبيق آخر.',
    permission: 'تم حظر طلب الوصول إلى الكاميرا أو الميكروفون أو الموقع.',
    drm: 'هذا الفيديو محمي. لا يستطيع جياد حفظه.',
    blob: 'يشغّل هذا المشغّل الفيديو بطريقة لا يستطيع جياد حفظها.',
    /** Copying a file the page built itself (a Download or Export button). */
    fileBusy: 'جارٍ جلب الملف من الصفحة.',
    fileFailed: 'تعذّر حفظ هذا الملف من هذه الصفحة.',
    fileTooBig: 'هذا الملف كبير جداً لحفظه من الصفحة.',
    fileNoSpace: 'لا توجد مساحة كافية لحفظ هذا الملف.',
    linkCopied: 'تم نسخ الرابط.',
    linkCopyFailed: 'تعذّر نسخ الرابط.',
    addedToTransfers: 'تمت الإضافة إلى التحميلات.',
    /** The summary after a batch. `duplicate` is files already in Transfers. `queued`: the batch was added with Add to queue. */
    batchDone: (added: string | number, duplicate: string | number, failed: string | number, queued = false) => {
      const a = Number(added);
      const d = Number(duplicate);
      const f = Number(failed);
      if (a === 0 && d === 0) return `تعذّرت إضافة ${f} ${f === 1 ? 'ملف' : 'ملفات'}.`;
      return [a > 0 ? (queued ? `تمت إضافة ${a} إلى قائمة الانتظار.` : `تمت إضافة ${a}.`) : '', d > 0 ? `${d} موجود بالفعل في التحميلات.` : '', f > 0 ? `تعذّرت إضافة ${f}.` : ''].filter(Boolean).join(' ');
    },
    adsAllowed: (site: string | number) => `تم إيقاف الحظر على ${toName(site)}.`,
    adsBlocked: (site: string | number) => `تم تشغيل الحظر على ${toName(site)}.`,
    listAddressAdded: 'تمت إضافة عنوان القائمة.',
    dataCleared: 'تم مسح بيانات التصفح.',
    dataClearFailed: 'تعذّر مسح بيانات التصفح.',
    historyCleared: 'تم مسح السجل.',
    historyClearFailed: 'تعذّر مسح السجل.',
    historyRemoved: 'تمت الإزالة من السجل.',
    historyHostRemoved: (count: string | number, host: string | number) =>
      `تمت إزالة ${toName(count)} ${Number(count) === 1 ? 'صفحة' : 'صفحات'} من ${toName(host)}.`,
    historyRemoveFailed: 'تعذّرت إزالة هذه الصفحة.',
    historyRestoreFailed: 'تعذّرت استعادتها.',
    /** Filter list update errors, keyed by the native error code. Blocking always keeps the lists in use. */
    listError: {
      BLOCKED: 'تم الحظر بواسطة إعدادات الشبكة.',
      INVALID_STATE: 'خدمة الحظر مشغولة حالياً. حاول مرة أخرى بعد قليل.',
      NO_WEBVIEW: 'لا يستطيع المتصفح العمل على هذا الهاتف، لذا لا تُستخدم قوائمه.',
      OTHER: 'تعذّر تحديث القوائم. لا يزال الحظر يعمل بالنسخ المحفوظة على هاتفك.',
    },
  },
  addDownload: {
    duplicate: 'هذا الرابط موجود بالفعل في التحميلات.',
    /** Shown on Add a link above the name of the finished download that has the same link. */
    alreadyDownloaded: 'سبق أن نزّلت هذا.',
  },
  addTorrent: {
    addedWaiting: 'تمت الإضافة. يمكنك اختيار الملفات بمجرد وصول تفاصيلها.',
    addFailed: 'حدث خطأ ما. حاول مرة أخرى.',
  },
  detail: {
    keepOneFile: 'أبقِ ملفاً واحداً على الأقل.',
    skippedSome: (n: number | string) => `تم تخطي ${n} ${Number(n) === 1 ? 'ملف' : 'ملفات'}. لا يمكن تخطي الملفات المكتملة. استخدم الإزالة.`,
    finishedCantSkip: 'لا يمكن تخطي الملفات المكتملة. استخدم الإزالة لحذفها.',
    priorityFailed: 'تعذّر تغيير أولوية الملف.',
    lookingForPeers: 'جارٍ البحث عن المزيد من الأقران.',
    retryIn: (seconds: string | number) => `حاول مرة أخرى بعد ${toName(seconds)} ث.`,
    peersFailed: 'تعذّر طلب المزيد من الأقران.',
    magnetCopied: 'تم نسخ رابط الماغنيت.',
    magnetCopyFailed: 'تعذّر نسخ رابط الماغنيت.',
    magnetShareFailed: 'تعذّرت مشاركة رابط الماغنيت.',
    torrentSaveFailed: 'تعذّر حفظ ملف .torrent.',
    limitFailed: 'تعذّر تغيير حد السرعة.',
    stopWhenDoneFailed: 'تعذّر تغيير إعداد المشاركة لهذا التورنت.',
    moving: 'جارٍ نقل الملفات.',
    checking: 'جارٍ فحص الملفات.',
    openFolderFailed: 'تعذّر فتح المجلد.',
    stateFailed: 'تعذّر تغيير حالة التورنت.',
    resumedToStream: 'تم الاستئناف للبث.',
  },
  storage: {
    folderUpdated: 'تم تحديث مجلد التنزيل.',
    defaultFolderRestored: 'يتم الآن استخدام مجلد التنزيل الافتراضي.',
  },
};

export const banners: LooseCopy<typeof EN_banners> = {
  settings: {
    notificationsOff: { title: 'الإشعارات متوقفة', body: 'قد تتوقف التنزيلات في الخلفية.' },
    batteryRestricted: { title: 'قد تؤدي قيود البطارية إلى إيقاف التنزيلات' },
    legacyStorageDenied: { title: 'تم رفض الوصول إلى التخزين', body: 'ستُحفظ الملفات في مساحة تخزين التطبيق بدلاً من ذلك.' },
  },
  storage: {
    folderAccessLost: { title: 'فُقد الوصول إلى المجلد', body: 'لم يعد بإمكان جياد الكتابة في المجلد الذي اخترته.' },
    appStorageFallback: { title: 'تُحفظ الملفات في مساحة تخزين التطبيق', body: 'اختر مجلداً لحفظها حيث يمكنك رؤيتها عبر مدير الملفات.' },
  },
  browser: {
    installer: { title: 'هذا مثبّت تطبيقات', body: 'لا تنزّله إلا إذا كنت تثق بالموقع.' },
    sslRefused: { title: 'تعذّر فتح هذه الصفحة بشكل آمن', body: 'شهادة الموقع غير موثوقة، لذا أوقف جياد التحميل.' },
    localRefused: { title: 'تم حظر جهاز على شبكتك', body: 'لا يمكن للصفحات توجيهك إليه. اكتب العنوان بنفسك إذا كنت تثق به.' },
    streamProtected: { title: 'هذا الفيديو محمي' },
    streamLive: { title: 'هذا بث مباشر' },
    streamUnsupported: { title: 'لا يستطيع جياد حفظ هذا النوع من البث' },
    streamFailed: { title: 'تعذّرت قراءة هذا البث' },
  },
  addDownload: {
    notEnoughSpace: { title: 'المساحة غير كافية', body: 'حرّر بعض المساحة، ثم حاول مرة أخرى.' },
  },
  addTorrent: {
    addFailed: { title: 'تعذّرت إضافة هذا التورنت' },
  },
  feeds: {
    loadFailed: (name: string | number) => ({ title: `تعذّر تحميل ${toName(name)}` }),
  },
  transfers: {
    magnetInClipboard: { title: 'هل تريد إضافة رابط الماغنيت الذي نسخته؟' },
    torrentLinkInClipboard: { title: 'هل تريد إضافة رابط التورنت الذي نسخته؟' },
    linkInClipboard: { title: 'هل تريد إضافة الرابط الذي نسخته؟' },
  },
  detail: {
    updatesPaused: { title: 'تم إيقاف التحديثات مؤقتاً' },
    // A magnet that has found no one to ask for its file list after a couple of minutes.
    noMetadata: {
      title: 'لم يرسل أحد قائمة الملفات بعد',
      body: 'بعض القوائم لم تعد متاحة للمشاركة. قد لا تزال صفحة الموقع أو ملف .torrent تعمل.',
      openPage: 'فتح الصفحة',
      tryTorrent: 'جرّب ملف .torrent',
    },
    torrentProblem: { title: 'هناك مشكلة في هذا التورنت' },
    deleteFailed: { title: 'تعذّر الحذف' },
    removeFailed: { title: 'تعذّرت الإزالة' },
    shareFailed: { title: 'تعذّرت المشاركة' },
    actionFailed: { title: 'تعذّر تنفيذ الإجراء' },
    moveFailed: { title: 'تعذّر النقل' },
  },
  sources: {
    unsafe: { title: 'مصدر غير آمن' },
  },
};

export const SEARCH_TURN_ON_MORE: LooseCopy<typeof EN_SEARCH_TURN_ON_MORE> = 'شغّل المزيد من المصادر';

export const SEARCH_ADD_SOURCES: LooseCopy<typeof EN_SEARCH_ADD_SOURCES> = 'إضافة مصادر';

export const offSourcesSentence: LooseCopy<typeof EN_offSourcesSentence> = (k: number): string => (k === 1 ? 'مصدر واحد إضافي متوقف.' : `${k} مصادر إضافية متوقفة.`);

export const empty: LooseCopy<typeof EN_empty> = {
  settingsFeedRules: { title: 'لا توجد قواعد بعد', body: 'تختار القاعدة العناصر الجديدة المراد تنزيلها.' },
  settingsFeedRulesNoFeeds: { title: 'لا توجد خلاصات متابعة', body: 'أضف خلاصة في قسم الخلاصات أولاً، ثم أنشئ قاعدة هنا.' },
  settingsScheduleRules: { title: 'لا توجد قواعد بعد', body: 'أضف قاعدة للإيقاف المؤقت أو تحديد السرعة في أوقات معينة.' },
  settingsSourcesNoneOn: { title: 'لا توجد مصادر مفعّلة', body: 'فعّل أحد المصادر أدناه.' },
  settingsSourcesNoneCover: (category: string) => ({ title: 'لا يوجد ما يغطي هذا', body: `لا يوجد مصدر مفعّل يغطي ${category}.` }),
  statsCargo: { title: 'لم يكتمل شيء هنا', body: 'تظهر التنزيلات المكتملة ضمن هذه الفترة هنا، مصنّفة حسب مصدرها.' },
  statsSites: { title: 'لا توجد مواقع بعد', body: 'تُظهر التنزيلات من مواقع الفيديو والروابط والمتصفح أسماء مواقعها هنا. التورنتات ليس لها موقع.' },
  statsQuality: { title: 'لا توجد تنزيلات من مواقع بعد', body: 'اختر جودة عند التنزيل من موقع فيديو لتظهر هنا.' },
  statsSpeed: { title: 'لا توجد تنزيلات كافية بعد', body: 'بعد اكتمال 5 تنزيلات، سيظهر هنا أكثر أيامك وساعاتك ازدحاماً.' },
  statsBlocker: { title: 'لم يتم حظر شيء بعد', body: 'افتح صفحة في المتصفح لتظهر هنا الإعلانات والمتتبعات المحظورة.' },
  statsStreak: { title: 'لا يوجد تتابع بعد', body: 'أكمل تنزيلاً اليوم لبدء سلسلة تتابعك.' },
  statsAll: { title: 'لم يتم تنزيل شيء بعد', body: 'نزّل شيئاً ليظهر أول مبنى لك هنا.' },
  transfers: {
    none: { title: 'لا يوجد شيء قيد التنزيل', body: 'الصق رابط فيديو أو ملف أو ماغنيت أو تورنت، أو ابحث عن شيء ما.' },
    /** Under the finder tiles: the Share route, which the screen's buttons don't cover. */
    shareHint: 'في أي تطبيق آخر، اضغط على «مشاركة»، ثم اختر جياد.',
    noMatch: { title: 'لا توجد نتائج مطابقة', body: 'جرّب بحثاً مختلفاً.' },
    noneInFilter: (filter: string | number) => ({
      title: `لا توجد تحميلات في «${toName(filter).toLowerCase()}»`,
      body: 'اختر مرشحاً آخر لرؤية المزيد.',
    }),
  },
  search: {
    unavailable: { title: 'البحث غير متاح حالياً', body: 'تحقق من اتصالك بالإنترنت وحاول مرة أخرى.' },
    noSource: { title: 'لا يوجد مصدر يغطي هذا التصنيف', body: 'فعّل مصدراً يبحث في هذا التصنيف.' },
    /** Every source is off, so no category (including All) can be searched. */
    noneOn: { title: 'لا توجد مصادر مفعّلة', body: 'فعّل مصدراً من الإعدادات ← مصادر البحث.' },
    /** `canAdd`: some source is still off and can be turned on, so the body points at the Add sources button. */
    idle: (sources: number | string, canAdd = false) => ({
      title: `ابحث في ${toName(sources)} ${Number(sources) === 1 ? 'مصدر' : 'مصادر'} في آنٍ واحد`,
      body: canAdd ? 'أضف المزيد من المصادر للحصول على نتائج أوسع. اضغط على الحقل لرؤية عمليات البحث الأخيرة.' : 'اضغط على الحقل لرؤية عمليات البحث الأخيرة.',
    }),
    noAnswer: { title: 'لم يستجب أي مصدر', body: 'تحقق من اتصالك أو جرّب مصادر أخرى.' },
    /** `off`: the sources that are switched off and could have answered. */
    noResults: (query: string | number, off = 0) => ({
      title: 'لا توجد نتائج',
      body: `لا شيء يطابق "${toName(query)}". جرّب كلمات أقل أو تصنيفاً آخر.${off > 0 ? ` ${offSourcesSentence(off)}` : ''}`,
    }),
  },
  feeds: {
    none: { title: 'لا توجد خلاصات بعد', body: 'تابع خلاصة لرؤية الإصدارات الجديدة هنا.' },
    nothingNew: { title: 'لا يوجد جديد بعد', body: 'اسحب للأسفل للتحقق من وجود إصدارات جديدة.' },
  },
  addTorrent: {
    noFiles: { title: 'لا توجد ملفات مدرجة', body: 'لا يحتوي هذا التورنت على ملفات للاختيار منها.' },
    noMatchingFiles: { title: 'لا توجد ملفات مطابقة', body: 'جرّب بحثاً مختلفاً أو امسح عامل التصفية.' },
    duplicate: { title: 'موجود بالفعل في التحميلات', body: 'تمت إضافة هذا التورنت بالفعل.' },
    timedOut: { title: 'تعذّر العثور على معلومات التورنت' },
    timedOutMagnet: 'لم يرد أي قرين في الوقت المحدد. أعد المحاولة، أو أضفه على أي حال وسيواصل جياد البحث.',
    timedOutFile: 'لم يرد أي قرين في الوقت المحدد.',
    readFailed: { title: 'تعذّرت قراءة هذا التورنت' },
    /** A .torrent another app handed over could not be read (Android only shares it for a moment): the picker is the way out. */
    fileUnreadable: { title: 'تعذّرت قراءة هذا الملف', body: 'اختره مرة أخرى.' },
  },
  addDownload: {
    waitingForNetwork: { title: 'بانتظار Wi-Fi' },
    deviceOnNetwork: { title: 'جهاز على شبكتك' },
    badLink: { title: 'تعذّر استخدام هذا الرابط' },
  },
  detail: {
    notFound: { title: 'لم يتم العثور على التورنت', body: 'ربما تمت إزالته.' },
    /** The page of a link download whose id is not in the list (removed, or a stale link). */
    downloadNotFound: { title: 'لم يتم العثور على التنزيل', body: 'ربما تمت إزالته.' },
    loadFailed: { title: 'تعذّر تحميل هذا التورنت' },
    noFiles: { title: 'لا توجد ملفات بعد', body: 'تظهر معلومات الملفات بمجرد حصول التورنت على بياناته الوصفية.' },
    noMatchingFiles: { title: 'لا توجد ملفات مطابقة', body: 'جرّب بحثاً مختلفاً أو امسح عامل التصفية.' },
    peersUnavailable: (connected: string | number) => ({
      title: 'تفاصيل الأقران غير متاحة بعد',
      body: `المتصلون: ${toName(connected)}. ستُستكمل القائمة قريباً.`,
    }),
    noPeers: { title: 'لا يوجد أقران متصلون', body: 'يظهر الأقران أثناء تشغيل التورنت.' },
    noTrackers: { title: 'لا توجد متتبعات', body: 'لا يزال بالإمكان العثور على أقران دون متتبع. أضف متتبعاً للبحث عن المزيد.' },  },
  browser: {
    start: { title: 'لا يوجد شيء مفتوح بعد', body: 'اكتب عنواناً أو ابحث عن شيء ما في الأعلى.' },
    crashed: { title: 'توقفت هذه الصفحة عن العمل', body: 'أعد التحميل للمحاولة مرة أخرى.' },
    noFiles: { title: 'لم يتم العثور على ملفات بعد', body: 'شغّل فيديو أو افتح صفحة تحتوي على ملفات. يسرد جياد ما يجده هنا.' },
    noAllowedSites: { title: 'لا توجد مواقع مسموح بها', body: 'تظهر هنا المواقع التي أوقفت فيها الحظر.' },
    historyEmpty: { title: 'لا يوجد سجل بعد', body: 'تظهر الصفحات التي تفتحها في المتصفح هنا.' },
    historyOff: { title: 'السجل متوقف', body: 'فعّله في إعدادات المتصفح للاحتفاظ بالصفحات التي تفتحها.' },
    historyNoneInRange: { title: 'لا يوجد شيء هنا', body: 'لا توجد صفحات من هذه الفترة. اضغط على الزر مرة أخرى لرؤية الكل.' },
    historyNoResults: { title: 'لا توجد نتائج مطابقة', body: 'جرّب كلمة أخرى أو جزءاً من عنوان.' },
    historyFailed: { title: 'السجل غير متاح', body: 'تعذّر على جياد فتحه. حاول مرة أخرى.' },
  },
  engineError: {
    title: 'لم يبدأ محمّل التنزيلات',
  },
  /** utils/addErrorNotice.ts, app/add-torrent.tsx, app/engine-error.tsx */
  engineStopped: {
    title: 'توقف محمّل التنزيلات',
    noReason: 'تعذّر تشغيله مرة أخرى.',
  },
};

export const trackerListCopy: LooseCopy<typeof EN_trackerListCopy> = {
  count: (n: number) => (n === 1 ? 'متتبع واحد' : `${n} متتبعات`),
};

export const addTorrentFilterCopy: LooseCopy<typeof EN_addTorrentFilterCopy> = {
  placeholder: 'تصفية الملفات',
  clear: 'مسح تصفية الملفات',
  label: 'تصفية الملفات حسب الاسم',
  clearButton: 'مسح التصفية',
  match: 'نتيجة',
  matches: 'نتائج',
  selectAllMatching: 'تحديد جميع الملفات المطابقة',
  selectAll: 'تحديد جميع الملفات',
  deselectAllMatching: 'إلغاء تحديد جميع الملفات المطابقة',
  deselectAll: 'إلغاء تحديد جميع الملفات',
  /** Files tab: starts selecting with every matching file ticked, so First, Normal, Skip or Remove act on them. */
  selectThese: 'تحديد هذه',
};

export const addTorrentSpaceCopy: LooseCopy<typeof EN_addTorrentSpaceCopy> = {
  selected: (n: number, of: number) => `تم تحديد ${n} من ${of}`,
  fits: (leaves: string, afterOthers: boolean) => `تتوفر مساحة كافية. يتبقى ${leaves} حرة${afterOthers ? ' بعد انتهاء تنزيلاتك الأخرى' : ''}.`,
  tight: (leaves: string, afterOthers: boolean) => `المساحة ضيقة بالكاد. يتبقى ${leaves} حرة${afterOthers ? ' بعد انتهاء تنزيلاتك الأخرى' : ''}.`,
  over: (over: string, othersUseRest: boolean) =>
    `${over} فوق الحد المتاح. أزل تحديد بعض الملفات لتوفّر مساحة.${othersUseRest ? ' تنزيلاتك الأخرى تستهلك بقية المساحة.' : ''}`,
  picked: (size: string) => `تم اختيار ${size}`,
  roomFor: (size: string) => `مساحة كافية لـ ${size}`,
  biggestFirst: 'الأكبر أولاً',
  biggestFirstHint: 'أزل تحديد أكبر الملفات حتى تتسع المساحة للباقي',
  skipToFit: 'أزل تحديد هذا ليتسع الباقي',
  stagingMaglev: 'مساحة جياد',
  stagingTarget: 'المجلد الهدف',
  stagingFree: (size: string) => `${size} حرة`,
  stagingNote: 'تنتظر الملفات في مساحة جياد قبل نقلها، لذا تُحتسب المساحة هناك مرتين.',
  barLabel: (picked: string, room: string, over: boolean) =>
    `تم اختيار ${picked}. المساحة المتاحة ${room}.${over ? ' يتجاوز المساحة المتاحة.' : ''}`,
};

export const spaceCheckCopy: LooseCopy<typeof EN_spaceCheckCopy> = {
  checkAgain: 'تحقق مرة أخرى',
  freeUp: 'تحرير المساحة',
  /** Opens the download named in the body. */
  openHolder: 'فتحه',
  /** The download holding the most space, and the rest when there are others. */
  holder: (name: string, more: string, others: number, othersMore: string) =>
    `يحتاج ${name} إلى ${more} إضافية${others > 0 ? `، كما يحتاج ${others === 1 ? 'تنزيل آخر واحد' : `${others} تنزيلات أخرى`} إلى ${othersMore}` : ''}.`,
  /** Pausing it alone makes room: a link download the user paused holds no space. Shown only when it can be paused. */
  pauseToFit: 'أوقفه مؤقتاً لتنزيل هذا أولاً.',
};

export const addressCopy: LooseCopy<typeof EN_addressCopy> = {
  back: 'رجوع',
  clear: 'مسح',
  thisPage: 'هذه الصفحة',
  copyLink: 'نسخ الرابط',
  share: 'مشاركة',
  edit: 'تعديل العنوان',
  bookmarks: 'الإشارات المرجعية',
  recent: 'الأخيرة',
  surfaceLabel: 'اقتراحات العنوان',
  searchFor: (engine: string, text: string) => `البحث في ${engine} عن «${text}»`,
  goTo: (address: string) => `الانتقال إلى ${address}`,
  addMagnet: 'إضافة رابط الماغنيت هذا',
  copiedLink: 'الرابط الذي نسخته',
  copiedMagnet: 'رابط الماغنيت الذي نسخته',
  copiedText: 'البحث عن النص الذي نسخته',
  fill: (title: string) => `وضع ${title} في شريط العنوان`,
};

export const historyCopy: LooseCopy<typeof EN_historyCopy> = {
  title: 'السجل',
  menuRow: 'السجل',
  searchPlaceholder: 'ابحث في السجل',
  searchLabel: 'ابحث في السجل',
  clear: 'مسح السجل',
  clearLabel: 'مسح السجل',
  /** Day headers always carry the full date; Today and Yesterday keep their name in front of it. */
  todayDate: (date: string) => `اليوم · ${date}`,
  yesterdayDate: (date: string) => `أمس · ${date}`,
  /** "12 pages"; with more still to load the last day reads "100+ pages". */
  pageCount: (n: number, atLeast: boolean) => `${n}${atLeast ? '+' : ''} ${n === 1 && !atLeast ? 'صفحة' : 'صفحات'}`,
  expandHint: 'إظهار الصفحات من هذا اليوم',
  collapseHint: 'إخفاء الصفحات من هذا اليوم',
  rangesLabel: 'الانتقال إلى فترة زمنية',
  ranges: { today: 'اليوم', yesterday: 'أمس', week: 'آخر 7 أيام', month: 'هذا الشهر', older: 'أقدم' },
  rowMenuLabel: (title: string | number) => `خيارات ${title}`,
  remove: 'إزالة',
  removeHost: (host: string | number) => `إزالة الكل من ${host}`,
  loadMore: 'جارٍ تحميل المزيد',
  retry: 'إعادة المحاولة',
  suggestionsLabel: 'اقتراحات من السجل',
  bookmarkHint: 'إشارة مرجعية',
  /** The ⋮ sheet title: with a page open, and on a blank tab. */
  menuTitlePage: 'هذه الصفحة',
  menuTitleBlank: 'المتصفح',
  /** "Recent" on the new-tab page. */
  recent: { title: 'الأخيرة', label: 'الصفحات الأخيرة', seeAll: 'عرض الكل', seeAllLabel: 'عرض كل السجل' },
  settings: {
    section: 'السجل',
    private: 'التصفح الخاص',
    privateSubtitle: 'لا يُحتفظ بالسجل أو علامات التبويب. تُمسح ملفات تعريف الارتباط عند المغادرة. قد تبقى بيانات المواقع وملفات تعريف الارتباط الخاصة بطرف ثالث.',
    privateIndicator: 'التصفح الخاص مفعّل',
    keepSiteChoices: 'الاحتفاظ بخيارات النوافذ المنبثقة والإعلانات من علامات التبويب الخاصة',
    keepSiteChoicesSubtitle:
      'إيقاف: تعود المواقع التي تسمح لها أو تحظرها في علامة تبويب خاصة إلى وضعها الطبيعي عند الخروج من التصفح الخاص.',
    save: 'حفظ السجل',
    saveSubtitle: 'يحتفظ بالصفحات التي تفتحها على هذا الهاتف.',
    savePrivateNote: 'لا يُحفظ أي شيء أثناء تشغيل التصفح الخاص.',
    suggest: 'الاقتراح من السجل',
    suggestSubtitle: 'يُظهر الصفحات المطابقة أثناء كتابة عنوان.',
    suggestPrivateNote: 'مخفي أثناء تشغيل التصفح الخاص.',
    clearOnClose: 'مسح السجل عند إغلاق جياد',
    open: 'السجل',
    clear: 'مسح السجل',
  },
  sheet: {
    rangeTitle: 'مسح السجل',
    rangeSubtitle: 'يزيل الصفحات التي فتحتها في المتصفح.',
    dataTitle: 'مسح بيانات التصفح',
    dataSubtitle: 'يُخرجك من حسابات المواقع ويعيد ضبط عمليات التحقق التي اجتزتها في البحث.',
    ranges: { hour: 'آخر ساعة', today: 'اليوم', week: 'آخر 7 أيام', all: 'كل الأوقات' },
    history: 'السجل',
    cookies: 'ملفات تعريف الارتباط وبيانات المواقع',
    cache: 'ذاكرة التخزين المؤقت',
    clear: 'مسح',
    cancel: 'إلغاء',
    retry: 'إعادة المحاولة',
    clearing: 'جارٍ المسح',
  },
};

export const noWebView: LooseCopy<typeof EN_noWebView> = {
  title: 'لا يستطيع المتصفح الفتح',
  body:
    'يحتاج متصفح جياد إلى Android System WebView أو Chrome. شغّل أحدهما من إعدادات التطبيقات ثم عد إلى هنا. إذا لم يُفتح المتصفح بعد، أغلق جياد من التطبيقات الأخيرة وافتحه مجدداً. لا تزال التنزيلات والتورنتات وروابط الفيديو تعمل.',
  openSettings: 'فتح إعدادات التطبيقات',
  back: 'رجوع',
  /** A WebView part broke while no WebView was on: only a new start of Maglev brings the browser back. */
  restartBody:
    'يحتاج متصفح جياد إلى Android System WebView أو Chrome. شغّل أحدهما من إعدادات التطبيقات ثم أعد تشغيل جياد ليتمكن المتصفح من استخدامه. لا تزال التنزيلات والتورنتات وروابط الفيديو تعمل.',
  /** The same, while downloads run: Maglev restarts itself only when nothing would be cut off. */
  restartBusyBody:
    'يحتاج متصفح جياد إلى Android System WebView أو Chrome. شغّل أحدهما من إعدادات التطبيقات. بعد ذلك يجب إعادة تشغيل جياد، ولا يمكنه فعل ذلك إلا عندما لا يوجد تنزيل أو مشاركة قيد التشغيل. أوقف تنزيلاتك مؤقتاً، ثم عد إلى هنا.',
  restart: 'إعادة تشغيل جياد',
  restartFailed: 'تعذّرت إعادة تشغيل جياد. أغلق التطبيق من التطبيقات الأخيرة وافتحه مجدداً.',
  solver:
    'يتطلب هذا التحقق وجود Android System WebView أو Chrome. شغّل أحدهما ثم عد إلى هنا. إذا لم يُفتح بعد، أغلق جياد من التطبيقات الأخيرة وافتحه مجدداً.',
};

export const browserTabs: LooseCopy<typeof EN_browserTabs> = {
  tabButtonLabel: (count: number | string) => `علامات التبويب، ${count} مفتوحة`,
  /** Shown in the tab button above 99. */
  tabButtonMany: ':D',
  switcher: {
    title: 'علامات التبويب',
    newTab: 'علامة تبويب جديدة',
    menuLabel: 'خيارات علامات التبويب',
    closeAll: 'إغلاق جميع علامات التبويب',
    closeTabLabel: (title: string | number) => `إغلاق ${title}`,
    blankTitle: 'علامة تبويب جديدة',
  },
  closedTab: 'تم إغلاق علامة التبويب.',
  closedAll: 'تم إغلاق جميع علامات التبويب.',
  undo: 'تراجع',
  capNotice: 'لديك 50 علامة تبويب مفتوحة. أغلق بعضها لفتح المزيد.',
  longPress: {
    openNewTab: 'فتح في علامة تبويب جديدة',
    openBackground: 'فتح في علامة تبويب في الخلفية',
    copyLink: 'نسخ الرابط',
    downloadLink: 'تنزيل الرابط',
    shareLink: 'مشاركة الرابط',
    openImageNewTab: 'فتح الصورة في علامة تبويب جديدة',
    downloadImage: 'تنزيل الصورة',
    copyImageLink: 'نسخ رابط الصورة',
    shareImageLink: 'مشاركة رابط الصورة',
    addTorrent: 'إضافة تورنت',
  },
  openedInNewTab: 'تم الفتح في علامة تبويب جديدة.',
  switchTo: 'التبديل',
  popup: {
    windowTitle: 'تريد هذه الصفحة فتح نافذة منبثقة',
    redirectTitle: 'تريد هذه الصفحة نقلك إلى موقع آخر',
    appTitle: 'يريد هذا الرابط فتح تطبيق آخر',
    open: 'فتح',
    block: 'حظر',
    alwaysAllow: (host: string | number) => `السماح دائماً على ${host}`,
    moreBlocked: (n: number | string) => `و${n} أخرى محظورة`,
    noApp: 'لا يوجد تطبيق يمكنه فتح هذا الرابط.',
  },
  thisPage: {
    popupsRow: 'النوافذ المنبثقة',
    blockedOnPage: (n: number | string) => `تم حظر ${n} في هذه الصفحة`,
    clearSiteRow: 'مسح بيانات هذا الموقع',
    clearSiteTitle: 'مسح بيانات هذا الموقع؟',
    clearSiteBody: (host: string) => `سيتم تسجيل خروجك من ${host}.`,
    clearSiteAction: 'مسح',
    clearSiteDone: 'تم مسح بيانات هذا الموقع',
  },
  settings: {
    section: 'النوافذ المنبثقة وإعادة التوجيه',
    ask: 'اسألني',
    block: 'حظر دائماً',
    allow: 'السماح دائماً',
    allowedSites: 'المواقع المسموح لها بفتح نوافذ منبثقة',
    remove: 'إزالة',
    darkPages: 'الصفحات الداكنة',
    darkPagesSubtitle: 'تعتيم الصفحات ذات المظهر الفاتح فقط عندما يكون جياد في الوضع الداكن.',
  },
  /** Tab groups (handbook/designs/tab-groups.md). */
  groups: {
    newGroup: 'مجموعة علامات تبويب جديدة',
    editGroup: 'تعديل المجموعة',
    nameLabel: 'الاسم',
    namePlaceholder: 'اختياري',
    colourLabel: 'اللون',
    create: 'إنشاء المجموعة',
    done: 'تم',
    count: (n: number) => (n === 1 ? 'علامة تبويب واحدة' : `${n} علامات تبويب`),
    unnamed: 'مجموعة بلا اسم',
    addToGroup: 'إضافة علامة تبويب إلى المجموعة',
    newGroupRow: 'مجموعة جديدة',
    removeFromGroup: 'إزالة من المجموعة',
    closeTab: 'إغلاق علامة التبويب',
    openInGroup: 'فتح في علامة تبويب جديدة داخل المجموعة',
    newTabInGroup: 'علامة تبويب جديدة في المجموعة',
    rename: 'إعادة تسمية',
    changeColour: 'تغيير اللون',
    ungroup: 'فصل من المجموعة',
    deleteGroup: 'حذف المجموعة',
    menuLabel: 'خيارات المجموعة',
    tabMenuLabel: (title: string, at: number, of: number) => `خيارات ${title}، ${at} من ${of}`,
    moveUp: 'نقل لأعلى',
    moveDown: 'نقل لأسفل',
    deleted: (name: string) => (name ? `تم حذف ${name}.` : 'تم حذف المجموعة.'),
    added: (name: string) => (name ? `تمت الإضافة إلى ${name}.` : 'تمت الإضافة إلى المجموعة.'),
    openedInGroup: (name: string) => (name ? `تم الفتح في ${name}.` : 'تم الفتح في المجموعة.'),
    setting: 'فتح الروابط في هذه المجموعة',
    settingSubtitle: 'تنضم علامات التبويب الجديدة المفتوحة من علامة تبويب داخل مجموعة إلى تلك المجموعة.',
    settingsSection: 'علامات التبويب',
    colours: {
      blue: 'أزرق',
      purple: 'بنفسجي',
      pink: 'وردي',
      red: 'أحمر',
      orange: 'برتقالي',
      yellow: 'أصفر',
      green: 'أخضر',
      cyan: 'سماوي',
      grey: 'رمادي',
    },
    cardLabel: (name: string, n: number, colour: string) =>
      name ? `${name}، مجموعة، ${n === 1 ? 'علامة تبويب واحدة' : `${n} علامات تبويب`}، ${colour.toLowerCase()}` : `مجموعة، ${n === 1 ? 'علامة تبويب واحدة' : `${n} علامات تبويب`}، ${colour.toLowerCase()}`,
    deleteGroupLabel: (name: string) => (name ? `حذف المجموعة ${name}` : 'حذف المجموعة'),
    colourDotLabel: (colour: string) => `اللون: ${colour.toLowerCase()}. تغيير اللون`,
    titleLabel: (title: string) => `${title}. إعادة تسمية المجموعة`,
    newTabInLabel: (name: string) => (name ? `علامة تبويب جديدة في ${name}` : 'علامة تبويب جديدة في المجموعة'),
    stripGroupLabel: (name: string, n: number) => `${name ? `مجموعة ${name}` : 'مجموعة'}، ${n === 1 ? 'علامة تبويب واحدة' : `${n} علامات تبويب`}. إظهار المجموعة`,
  },
};

export const foundTray: LooseCopy<typeof EN_foundTray> = {
  title: 'الملفات',
  /** The floating Files button's screen reader hint and actions (components/browser/FilesButton.tsx). */
  buttonHint: 'يفتح قائمة الملفات الموجودة في هذه الصفحة.',
  buttonOpen: 'فتح',
  buttonMoveSide: 'النقل إلى الجهة الأخرى',
  buttonMoveUp: 'نقل لأعلى',
  buttonMoveDown: 'نقل لأسفل',
  buttonMovedVertical: (dir: 'up' | 'down') => `انتقل زر الملفات ${dir === 'up' ? 'إلى الأعلى' : 'إلى الأسفل'}`,
  /** Read out after "Move to the other side", with the side the button now sits on. */
  buttonMoved: (side: 'left' | 'right') => `انتقل زر الملفات إلى ${side === 'left' ? 'اليسار' : 'اليمين'}`,
  count: (n: string | number) => `تم العثور على ${n} في هذه الصفحة`,
  clear: 'مسح',
  clearLabel: 'مسح قائمة الملفات التي تم العثور عليها',
  remove: (name: string | number) => `إزالة ${name} من القائمة`,
  hideSmall: 'إخفاء الملفات الصغيرة',
  hidden: (n: string | number) => `${n} مخفي`,
  showHidden: (n: string | number) => `إظهار ${n} ملفاً صغيراً مخفياً`,
  hideAgain: 'إخفاء الملفات الصغيرة مجدداً',
  smallTag: 'ملف صغير',
  countWithSmall: (n: string | number, small: string | number) => `تم العثور على ${n} في هذه الصفحة · ${small} صغيرة معروضة`,
  hideNow: (n: string | number) => `إخفاء ${n} صغيرة`,
  inTransfers: 'في التحميلات',
  view: 'عرض',
  downloading: (n: string | number) => `${n} قيد التنزيل`,
  downloadingLabel: (text: string) => `${text}. فتح التحميلات`,
  select: 'تحديد',
  /** Button on the already-in-Transfers notice. */
  open: 'فتح',
  selectLabel: 'تحديد عدة ملفات',
  selectAll: 'تحديد الكل',
  selectNone: 'إلغاء تحديد الكل',
  cancelSelect: 'إلغاء',
  downloadN: (n: string | number) => `تنزيل (${n})`,
  copyLink: 'نسخ الرابط',
  selectedLabel: (n: string | number) => `تم تحديد ${n}`,
  capNote: (n: string | number) => `حتى ${n} ملف في المرة الواحدة.`,
  batchTitle: (n: string | number) => `تنزيل ${n} ملفات`,
  batchKnown: (size: string) => `${size} إجمالاً`,
  unknownSizes: (n: string | number) => (Number(n) === 1 ? 'ملف واحد بلا حجم معروف، لذا لا يُحتسب.' : `${n} ملفات بلا حجم معروف، لذا لا تُحتسب.`),
  scanAgain: 'إعادة الفحص',
  scanAgainLabel: 'تجاهل هذه القائمة وافحص الصفحة مجدداً',
  undo: 'تراجع',
  removed: (name: string | number) => `تمت إزالة ${name}.`,
  cleared: (n: string | number) => `تم مسح ${n} ملفات.`,
};

export const partsRow: LooseCopy<typeof EN_partsRow> = {
  title: 'الأجزاء',
  change: 'تغيير',
  close: 'إغلاق',
  defaultTag: 'افتراضي',
  thisFile: 'هذا الملف',
  chipDefault: (n: number) => `${n} افتراضي`,
  decided: {
    sizeUnknown: 'الحجم غير معروف',
    oneServer: 'لا يمكن تقسيم هذا الخادم بأمان',
    small: 'ملف صغير',
  },
  /** Screen reader text: the row reads as one sentence, and Change stays its own button. */
  readDefault: (n: number) => `الأجزاء، ${n}، الإعداد الافتراضي`,
  readPicked: (n: number) => `الأجزاء، ${n}، لهذا التنزيل فقط`,
  readDecided: (n: number, why: string) => `الأجزاء، ${n}، ${why}`,
};

export const saveToCard: LooseCopy<typeof EN_saveToCard> = {
  title: 'الحفظ في',
  chipDefault: 'افتراضي',
  /** The type chip while Maglev can't tell the type yet, and for a batch, where each file has its own. */
  chipByType: 'حسب النوع',
  chipMore: 'المزيد',
  noteDefault: 'مباشرةً في مجلد التنزيل',
  noteOnlyThis: 'لهذا التنزيل فقط',
  noteBatchByType: 'يذهب كل ملف إلى مجلد نوعه',
  sheetSubtitle: 'لهذا التنزيل فقط.',
  defaultFolder: 'المجلد الافتراضي',
  typeFolders: 'مجلدات النوع',
  yourFolders: 'مجلداتك',
  newFolder: 'مجلد جديد',
  newFolderHint: (root: string) => `يُنشأ داخل ${root}`,
  choosePhone: 'الاختيار من الهاتف',
  choosePhoneHint: 'يفتح أداة اختيار المجلدات في Android',
  nameTitle: 'مجلد جديد',
  nameHint: 'يتذكره جياد ضمن مجلداتك.',
  nameLabel: 'اسم المجلد',
  useFolder: 'استخدام المجلد',
  cancel: 'إلغاء',
  missingTitle: (name: string) => `لا يستطيع جياد الحفظ في ${name}`,
  missingBody: 'تم نقل المجلد أو حذفه، أو أُزيل الوصول إليه.',
  /** A folder picked just now that was never saved: it did not stop working, it never worked. */
  neverWorkedBody: 'اختر مجلداً آخر.',
  pickAgain: 'الاختيار مرة أخرى',
  /** Spoken for the radio group of chips. */
  groupLabel: 'اختر مكان الحفظ',
};

export const savedFoldersCopy: LooseCopy<typeof EN_savedFoldersCopy> = {
  title: 'المجلدات المحفوظة',
  subtitle: 'المجلدات التي اخترتها لتنزيل واحد',
  caption: 'إزالة المجلد تخرجه من هذه القائمة فقط. تبقى ملفاتك في مكانها.',
  clearAll: 'مسح الكل',
  clearTitle: 'مسح جميع المجلدات المحفوظة؟',
  clearBody: 'ينسى جياد هذه المجلدات. تبقى ملفاتك في مكانها.',
  keep: 'الاحتفاظ بها',
  remove: (name: string) => `إزالة ${name}`,
  removed: (name: string) => `تمت إزالة ${name}.`,
  cleared: (n: number) => (n === 1 ? 'تم مسح مجلد محفوظ واحد.' : `تم مسح ${n} مجلدات محفوظة.`),
  undo: 'تراجع',
  emptyTitle: 'لا توجد مجلدات محفوظة بعد',
  emptyBody: 'اختر مجلداً من المزيد عند إضافة تنزيل. يحتفظ جياد بآخر مجلداتك هنا.',
};

export const streamSheet: LooseCopy<typeof EN_streamSheet> = {
  title: 'بث الفيديو',
  reading: 'جارٍ قراءة البث',
  quality: 'الجودة',
  audio: 'الصوت',
  name: 'الاسم',
};

export const onboarding: LooseCopy<typeof EN_onboarding> = {
  welcome: {
    title: 'نزّل أي رابط تقريباً',
    body: 'شاركه مع جياد، أو الصقه هنا. التورنتات تعمل أيضاً.',
    detail: 'ابحث في عدة مصادر في آنٍ واحد، واعثر على الفيديوهات في المتصفح، وتابع الخلاصات للإصدارات الجديدة.',
  },
  notifications: {
    title: 'اعرف عندما ينتهي',
    body: 'يخبرك جياد عند اكتمال أي تنزيل، ويعرض التقدم أثناء عمله في الخلفية.',
  },
  folder: {
    title: 'مجلد التنزيل',
    body: 'تُحفظ الملفات المكتملة هنا. يمكنك تغييره لاحقاً من الإعدادات.',
  },
  background: {
    title: 'الحفاظ على التشغيل',
    body: 'قد يوقف Android التنزيلات لتوفير البطارية. هل تسمح لجياد بمواصلة العمل؟',
  },
  mobileData: {
    title: 'هل تريد التنزيل عبر بيانات الجوال؟',
    body: 'قد تستهلك التنزيلات الكبيرة الكثير من باقة بياناتك.',
  },
};

export const addMenu: LooseCopy<typeof EN_addMenu> = {
  title: 'إضافة',
  magnet: 'رابط ماغنيت',
  pasteHint: 'استخدام الرابط الذي نسخته',
  typeHint: 'أدخل أي رابط، بما في ذلك رابط الماغنيت',
  fileHint: 'اختر ملفاً من هاتفك',
  searchHint: 'ابحث في مصادرك',
  browseHint: 'اعثر على ملف أو فيديو في صفحة ويب',
  multipleTitle: 'إضافة روابط متعددة',
  multipleHint: 'الصق قائمة أو استورد ملف .txt',
};

export const BROWSER_LINK_REFUSED: LooseCopy<typeof EN_BROWSER_LINK_REFUSED> = 'رفض الموقع هذا الفيديو. شغّله للحظة ثم حاول مرة أخرى.';

export const BROWSER_FILE_REFUSED: LooseCopy<typeof EN_BROWSER_FILE_REFUSED> = 'رفض الموقع هذا التنزيل. أعد تحميل الصفحة ثم اضغط على الملف مرة أخرى.';

export const linkBatchCopy: LooseCopy<typeof EN_linkBatchCopy> = {
  title: 'مراجعة الروابط',
  fieldLabel: 'الروابط',
  found: (n: number) => `تم العثور على ${n} ${n === 1 ? 'رابط' : 'روابط'}`,
  foundInFile: (file: string, n: number) => `${file}: تم العثور على ${n} ${n === 1 ? 'رابط' : 'روابط'}`,
  noneFound: 'لم يتم العثور على روابط في هذا النص.',
  review: (n: number) => `مراجعة ${n} ${n === 1 ? 'رابط' : 'روابط'}`,
  importTxt: 'استيراد ملف .txt',
  fileTooBig: 'هذا الملف كبير جداً للقراءة. قسّمه وحاول مرة أخرى.',
  fileUnreadable: 'تعذّرت قراءة هذا الملف.',
  counts: {
    found: (n: number) => `${n} موجود`,
    ticked: (n: number) => `${n} محدد`,
    inTransfers: (n: number) => `${n} موجود بالفعل في التحميلات`,
    cantAdd: (n: number) => `${n} لا يمكن إضافته`,
  },
  filters: { label: 'عرض', all: 'الكل', ticked: 'المحددة', notTicked: 'غير المحددة', selectAll: 'تحديد الكل', clear: 'مسح' },
  add: (n: number) => `إضافة ${n} ${n === 1 ? 'رابط' : 'روابط'}`,
  addNone: 'حدّد رابطاً واحداً على الأقل',
  capNote: (n: number) => `تتم إضافة أول ${n} رابط فقط`,
  lines: {
    torrent: 'رابط ماغنيت',
    hash: 'بصمة معلومات (Info hash). حدّدها لإضافتها كملف تورنت.',
    hashName: 'تورنت عبر بصمة المعلومات',
    serviceOn: 'خدمتك المحفوظة مفعّلة. أضف هذا على حدة.',
    torrentFile: (host: string) => `ملف تورنت · ${host}`,
    video: (host: string) => `صفحة فيديو · ${host}`,
    stream: (host: string) => `بث · ${host}`,
    file: (host: string) => `ملف · ${host}`,
    link: (host: string) => `رابط · ${host}`,
    playlist: 'قائمة تشغيل. أضفها على حدة لاختيار الفيديوهات.',
    ownNetwork: 'على شبكتك الخاصة. أضفه على حدة.',
    unsupported: 'ليس رابط ويب. لا يستطيع جياد إضافته.',
    inTransfers: 'موجود بالفعل في التحميلات',
    overCap: 'يتجاوز الحد الأقصى لعملية إضافة واحدة',
    later: 'رابط · يُفحص عند الإضافة',
  },
  notices: {
    added: (ok: number, total: number) => `تمت إضافة ${ok} من ${total} روابط.`,
    someFailed: (n: number) => `تعذّرت إضافة ${n}.`,
  },
  undo: 'تراجع',
  /** The options row above Add: folder, video quality (only when a video page is ticked) and when it starts. */
  options: {
    row: (folder: string, videos: string | null, paused: boolean) =>
      ['خيارات', folder, videos, paused ? 'إضافة متوقف مؤقتاً' : 'البدء الآن'].filter(Boolean).join(' · '),
    title: 'خيارات لهذه الروابط',
    videoPages: 'صفحات الفيديو',
    videoNote: (q: string) => `يحصل كل فيديو على أعلى دقة متاحة تصل إلى ${q}. يتبع الصوت إعدادات الصوت لديك.`,
    audioNote: 'يُحفظ كل فيديو كصوت فقط، بالتنسيق المحدد في إعدادات الصوت.',
    whenAdded: 'عند الإضافة',
    startNow: 'البدء الآن',
    addPaused: 'إضافة متوقف مؤقتاً',
    network: 'يتبع الإعدادات › الشبكة. عند تفعيل Wi-Fi فقط، تنتظر هذه الروابط الاتصال بـ Wi-Fi.',
    done: 'تم',
  },
  saveFailed: 'تعذّر حفظ قائمة الروابط. حاول مرة أخرى.',
  /** The Transfers line for a batch. */
  line: {
    adding: (at: number, total: number) => `جارٍ إضافة الروابط: ${at} من ${total}`,
    videos: (n: number) => `${n} ${n === 1 ? 'صفحة فيديو تُقرأ' : 'صفحات فيديو تُقرأ'} واحدة تلو الأخرى.`,
    waitingWifi: 'بانتظار Wi-Fi',
    waitingOnline: 'لا يوجد اتصال بالإنترنت',
    waitingTurn: 'بانتظار اكتمال القائمة السابقة',
    removing: 'جارٍ إزالة الروابط التي أضفتها',
  },
  /** Words for an entry's result on the details screen. `failed` entries use the one-link messages. */
  results: {
    added: 'تمت الإضافة',
    duplicate: 'موجود بالفعل في التحميلات',
    no_space: 'لم تتم الإضافة: التخزين ممتلئ',
    stopped: 'لم تتم الإضافة: توقفت بنفسك',
    listStopped: 'لم تتم الإضافة: أوقفها الموقع',
    timeout: 'استغرق وقتاً طويلاً',
    removed: 'تمت الإزالة',
    waiting: 'قيد الانتظار',
    reading: 'جارٍ القراءة…',
    adding: 'جارٍ الإضافة…',
  },
  /** `failed` counts only real failures: already in Transfers and stopped by you are not failures. */
  summary: (added: number, total: number, failed: number) =>
    failed > 0 ? `تمت إضافة ${added} من ${total}. تعذّرت إضافة ${failed}.` : `تمت إضافة ${added} من ${total}.`,
  summaryUndone: 'تمت إزالة الروابط التي أضفتها.',
  detailsTitle: 'الروابط',
  notAFile: 'ليس ملفاً، ولا يوجد فيديو في الصفحة.',
  /** A link that isn't a video page and couldn't be added, by its kind, on the details screen. */
  failedByKind: {
    file: 'تعذّر تنزيل هذا الملف. حاول مرة أخرى.',
    stream: 'تعذّر تنزيل هذا الملف. حاول مرة أخرى.',
    torrent: 'تعذّرت إضافة هذا التورنت. حاول مرة أخرى.',
    link: 'تعذّر استخدام هذا الرابط. حاول مرة أخرى.',
  },
  /** Why a file or link entry failed, by the check's own code. Anything not listed reads as the one-link message. */
  failures: {
    NETWORK: 'تعذّر الوصول إلى هذا الموقع. تحقق من العنوان.',
    HTTP_404: 'هذه الصفحة غير موجودة (404).',
    HTTP_STATUS: 'أعاد الخادم خطأً.',
    AUTH_REQUIRED: 'يتطلب هذا الرابط تسجيل الدخول.',
    LINK_REFUSED: 'رفض الموقع هذا الرابط.',
  },
  siteStopped: (site: string) => `أوقف ${site} هذه الروابط. واستمر الباقي.`,
  shareGone: 'هذه القائمة المشاركة لم تعد متاحة هنا.',
};

export function mobileDataLine(onMetered: boolean, wifiOnly: boolean, sizeBytes: number | null, exact = true): string | null {
  if (!onMetered) return null;
  if (wifiOnly) return 'هذا ينتظر الاتصال بـ Wi-Fi.';
  if (sizeBytes == null || !(sizeBytes > 0)) return null;
  return `أنت حالياً على بيانات الجوال. حجم هذا العنصر ${sizeLabel(sizeBytes, exact)}.`;
}

export function mobileDataCountLine(onMetered: boolean, wifiOnly: boolean, n: number): string | null {
  if (!onMetered) return null;
  if (wifiOnly) return 'هذا ينتظر الاتصال بـ Wi-Fi.';
  if (!(n > 0)) return null;
  return `أنت حالياً على بيانات الجوال. ${n} ${n === 1 ? 'رابط' : 'روابط'}. يُعرف حجم كل رابط بعد فحصه.`;
}

export const keptLinkCopy: LooseCopy<typeof EN_keptLinkCopy> = {
  lead: 'الصق الرابط مجدداً للمتابعة',
  title: 'الصق الرابط مجدداً',
  body: 'تعذّر على جياد استعادة هذا الرابط بعد إغلاقه. الصقه مجدداً، أو الصق رابطاً جديداً، للمتابعة من حيث توقف.',
};

export const fontStyleCopy: LooseCopy<typeof EN_fontStyleCopy> = {
  label: 'الخط',
  sampleName: 'Big Buck Bunny 1080p',
  sampleSize: '691 MB',
  options: [
    { value: 'clean', title: 'نظيف', description: 'سلس ومريح للقراءة.' },
    { value: 'retro', title: 'ريترو', description: 'عناوين بنمط البكسل، مثل الطرفيات القديمة.' },
    { value: 'mono', title: 'أحادي', description: 'عناوين وأسماء وأرقام بعرض ثابت.' },
  ],
};

export const tabsCopy: LooseCopy<typeof EN_tabsCopy> = {
  label: 'علامات التبويب',
  hint: 'اختر أي علامات تبويب تظهر وترتيبها.',
  reorderHint: 'اضغط مطولاً على علامة تبويب واسحبها لإعادة ترتيبها.',
  reorder: {
    title: 'إعادة ترتيب علامات التبويب',
    position: (n: number, total: number) => `الموضع ${n} من ${total}`,
    moveUp: (name: string) => `نقل ${name} لأعلى`,
    moveDown: (name: string) => `نقل ${name} لأسفل`,
  },
  alwaysShown: 'يُعرض دائماً',
  assistantNote: 'فعّل المساعد من الإعدادات لإضافة علامة تبويبه هنا.',
  names: {
    index: 'التحميلات',
    search: 'البحث',
    feeds: 'الخلاصات',
    assistant: 'المساعد',
    browse: 'المتصفح',
    settings: 'الإعدادات',
  },
};

export const appIconCopy: LooseCopy<typeof EN_appIconCopy> = {
  label: 'أيقونة التطبيق',
  hint: 'تتغير عند مغادرتك لجياد.',
  /** "Teal app icon, selected" */
  a11y: (name: string, selected: boolean) => `أيقونة تطبيق ${name}${selected ? '، محددة' : ''}`,
};

export const errorScreenCopy: LooseCopy<typeof EN_errorScreenCopy> = {
  title: 'حدث خطأ ما',
  body: 'واجه جياد مشكلة في هذه الشاشة. أعد التحميل للمحاولة مرة أخرى.',
  reload: 'إعادة التحميل',
  copy: 'نسخ تقرير العطل',
  copied: 'تم نسخ التقرير',
  copyFailed: 'تعذّر نسخ التقرير',
  about: {
    title: 'تقرير العطل',
    subtitle: 'يُحفظ على هذا الهاتف فقط. لا يُرسل أي شيء.',
    copySlowStart: 'نسخ تقرير بدء التشغيل البطيء',
    clear: 'مسح سجل الأعطال',
    clearSlowStart: 'مسح ملاحظات بدء التشغيل البطيء',
  },
};

export const playCopy: LooseCopy<typeof EN_playCopy> = {
  label: 'تشغيل',
  a11y: (name: string) => `تشغيل ${name}`,
  needsResume: 'استأنف التنزيل أولاً.',
  storageFull: 'مساحة تخزين الهاتف ممتلئة. حرّر بعض المساحة لمتابعة التنزيل.',
  noFile: 'لا يوجد شيء يمكن تشغيله في هذا التورنت بعد.',
  failed: 'تعذّر بدء التشغيل.',
  resumedToPlay: 'تم الاستئناف ليتمكن من التشغيل.',
};

export const storageCopy: LooseCopy<typeof EN_storageCopy> = {
  /** Same words as the notification: StorageGuard.PAUSED_TITLE / PAUSED_TEXT. */
  pausedTitle: 'متوقف مؤقتاً: مساحة تخزين الهاتف ممتلئة تقريباً',
  freeUp: 'تحرير المساحة',
  screenTitle: 'تحرير المساحة',
  freeLabel: 'المتاح الآن',
  reserveLabel: 'المحجوز لأجل هاتفك',
  unknown: '—',
  listTitle: 'التنزيلات المكتملة، الأكبر أولاً',
  emptyTitle: 'لا توجد عناصر مكتملة لإزالتها',
  emptyBody: 'تظهر هنا التورنتات والتنزيلات المكتملة، الأكبر أولاً.',
  removeAction: 'إزالة وحذف الملفات',
  removeSelected: (n: number) => `إزالة وحذف ${n} ${n === 1 ? 'عنصر' : 'عناصر'}`,
  confirmTitle: 'حذف الملفات من هاتفك؟',
  confirmBody: (count: number, size: string) =>
    `سيؤدي هذا إلى إزالة ${count} ${count === 1 ? 'عنصر' : 'عناصر'} وحذف ${size} من هاتفك. لا يمكن التراجع عن هذا الإجراء.`,
  removed: (count: number) => `تمت إزالة ${count} ${count === 1 ? 'عنصر' : 'عناصر'}.`,
  removeFailed: 'تعذّرت إزالة كل العناصر. حاول مرة أخرى.',
  selectNone: 'إلغاء تحديد الكل',
  selectAll: 'تحديد الكل',
};

export const sortByTypeCopy: LooseCopy<typeof EN_sortByTypeCopy> = {
  toggle: {
    title: 'الترتيب حسب النوع',
    subtitle: 'تذهب التنزيلات الجديدة إلى مجلد مخصص لنوعها، مثل الفيديوهات أو الموسيقى.',
  },
  section: {
    title: 'مجلدات النوع',
    caption: 'للتنزيلات الجديدة فقط. تبقى ملفاتك الحالية في مكانها.',
    captionOff: 'فعّل الترتيب حسب النوع لإعادة تسمية هذه المجلدات.',
  },
  subtitles: {
    videos: 'أفلام وحلقات ومقاطع وترجمات',
    music: 'أغانٍ وألبومات وتنزيلات صوتية فقط',
    documents: 'ملفات PDF وكتب ونصوص ومستندات مكتبية',
    archives: 'ملفات Zip وRAR و7z وصور الأقراص',
    apps: 'ملفات APK',
    images: 'صور وفوتوغرافيات',
    other: 'أي شيء آخر',
  },
  examples: {
    videos: 'يذهب هنا: mp4، mkv، avi، mov والمزيد.',
    music: 'يذهب هنا: mp3، flac، m4a، opus والمزيد.',
    documents: 'يذهب هنا: pdf، epub، docx، txt والمزيد.',
    archives: 'يذهب هنا: zip، rar، 7z، iso والمزيد.',
    apps: 'يذهب هنا: apk، xapk، apks، aab والمزيد.',
    images: 'يذهب هنا: jpg، png، webp، heic والمزيد.',
    other: 'يذهب هنا: bin، cue وأي شيء آخر.',
  },
  unwritableBanner: {
    title: (folderName: string) => `لا يمكن استخدام مجلد ${folderName}`,
    body: (rootName: string) =>
      `تذهب التنزيلات الجديدة لهذا النوع مباشرةً إلى ${rootName} بدلاً من ذلك. أعد تسمية المجلد أو تحقق منه في تطبيق الملفات.`,
    action: 'إعادة تسمية',
  },
  renameSheet: {
    title: (folderName: string) => `إعادة تسمية مجلد ${folderName}`,
    label: 'اسم المجلد',
    help: 'تبقى الملفات الموجودة بالفعل في المجلد القديم هناك.',
    rename: 'إعادة تسمية',
    useDefault: (def: string) => `استخدام «${def}»`,
    cancel: 'إلغاء',
    emptyError: 'أدخل اسم مجلد.',
    takenError: (otherName: string) => `يستخدم ${otherName} هذا الاسم بالفعل.`,
  },
  preview: {
    sortedByType: 'مرتب حسب النوع',
    pickedAsIs: 'يُستخدم المجلد الذي تختاره كما هو.',
    sortedCopiedWhenDone: 'مرتب حسب النوع. يُنسخ إلى هنا عند اكتمال التنزيل.',
    torrentLargestDecides: (fileName: string) => `مرتب حسب النوع. يحدد أكبر ملف حددته الوجهة: ${fileName}.`,
    pickedWhenItStarts: 'المجلد: يُختار عند البدء',
    batchSaveTo: (root: string) => `الحفظ في ${root}، مع وضع كل ملف في مجلد نوعه.`,
    unwritableFallback: (folderName: string, rootName: string) =>
      `لا يمكن استخدام مجلد ${folderName}، لذا يُحفظ هذا في ${rootName}.`,
  },
  transferRow: {
    savedToRoot: (rootName: string) => `تم · حُفظ في مجلد ${rootName}`,
  },
  detailBanner: {
    title: (rootName: string) => `حُفظ في مجلد ${rootName}`,
    body: (folderName: string) => `تعذّر على جياد الكتابة في ${folderName}، لذا حُفظ هنا.`,
  },
};

export const backupCopy: LooseCopy<typeof EN_backupCopy> = {
  title: 'النسخ الاحتياطي والاستعادة',
  /** The name of the queue a restore hands its video downloads to. */
  restoredQueueTitle: 'التنزيلات المستعادة',
  export: { title: 'تصدير نسخة احتياطية', subtitle: 'احفظ إعداداتك وإشاراتك المرجعية وقوائمك في ملف واحد.' },
  restore: { title: 'الاستعادة من نسخة احتياطية', subtitle: 'اختر ملف نسخة احتياطية من هذا الهاتف.' },
  includeStats: { title: 'تضمين الإحصائيات', restore: 'الإحصائيات', note: 'تتضمن الإحصائيات أسماء ما نزّلته والمواقع التي جاءت منها.' },
  last: (when: string) => `آخر نسخة احتياطية ${when}`,
  never: 'لا توجد نسخة احتياطية بعد',
  secrets: 'لا تُحفظ كلمات المرور ومفاتيح API والرموز في النسخ الاحتياطية أبداً.',
  notIncluded: 'الملفات المنزّلة وسجل التصفح وسجل المحادثات وسجل الأعطال غير مضمنة.',
  exportDone: 'تم حفظ النسخة الاحتياطية',
  /** The file name goes in the body with break points after each dash and dot, so a narrow screen wraps it between words, not inside one. */
  exportDoneName: (name: string) => name.replace(/([-.])/g, '$1\u{200b}'),
  exportFailed: 'تعذّر حفظ النسخة الاحتياطية',
  exportFailedFolder: 'هذا المجلد لم يعد موجوداً. اختر مجلداً آخر.',
  exportFailedOther: 'حاول مرة أخرى، أو اختر مجلداً آخر.',
  readFailed: 'تعذّرت قراءة هذا الملف',
  previewTitle: 'استعادة هذه النسخة الاحتياطية',
  partsHeader: 'ما الذي تريد استعادته',
  parts: {
    settings: 'الإعدادات',
    search: 'مصادر البحث',
    feeds: 'الخلاصات والقواعد والعناوين المتابعة',
    schedule: 'الجدول الزمني',
    assistant: 'المساعد',
    torrents: 'التورنتات',
    downloads: 'التنزيلات',
  },
  torrentsNote: 'تُضاف التورنتات والتنزيلات متوقفة مؤقتاً. الملفات غير مضمنة في النسخة الاحتياطية، لذا يتحقق جياد من المجلد المحفوظ أولاً.',
  settingsConfirm: {
    title: 'استبدال إعداداتك؟',
    body: 'ستحل إعدادات هذه النسخة الاحتياطية محل الإعدادات الموجودة على هذا الهاتف. تُضاف الإشارات المرجعية إلى إشاراتك الحالية.',
    action: 'استبدال واستعادة',
  },
  restoreAction: 'استعادة',
  restoring: 'جارٍ الاستعادة',
  doneTitle: 'اكتملت الاستعادة',
  added: (n: number) => `تمت إضافة ${n}`,
  skipped: (n: number) => `${n} موجود بالفعل، تم تخطيه`,
  failed: (n: number) => `تعذّرت إضافة ${n}`,
  queued: (n: number) => (n === 1 ? 'تجري قراءة تنزيل فيديو واحد وسيظهر في التنزيلات عندما يصبح جاهزاً' : `تجري قراءة ${n} من تنزيلات الفيديو وستظهر في التنزيلات عندما تصبح جاهزة`),
  expired: (n: number) => (n === 1 ? 'تعذّرت استعادة تنزيل واحد لأن رابطه انتهت صلاحيته' : `تعذّرت استعادة ${n} من التنزيلات لأن روابطها انتهت صلاحيتها`),
  signInAgain: (name: string) => `سجّل الدخول مجدداً إلى ${name}`,
  openDebrid: 'فتح خدمات دبريد',
  defaultFolder: (n: number) => `تم حفظ ${n} في المجلد الافتراضي، لأن المجلد السابق غير موجود على هذا الهاتف`,
  sortFoldersReset: (defaults: string[]) =>
    defaults.length === 1
      ? `تمت الاستعادة. اسم مجلد واحد لم يكن صالحاً، لذا عاد ${defaults[0]} إلى إعداده الافتراضي.`
      : `تمت الاستعادة. بعض أسماء المجلدات لم تكن صالحة، لذا عادت ${defaults.join('، ')} إلى إعداداتها الافتراضية.`,
  restartNote: 'تظهر بعض التغييرات بعد إعادة تشغيل جياد.',
  startAll: 'تشغيل الكل',
  started: (n: number) => `تم تشغيل ${n}`,
  done: 'تم',
};

export const statsCopy: LooseCopy<typeof EN_statsCopy> = {
  title: 'الإحصائيات',
  ranges: { week: 'الأسبوع', month: 'الشهر', year: 'السنة', all: 'الكل' },
  allTitle: 'كل الأوقات',
  /** The city readout when the week, month or year on screen has nothing: "Nothing downloaded this week", "… in October". */
  emptyRange: { title: (period: string) => `لم يُنزَّل شيء ${period}`, body: 'عندما يكتمل تنزيل، يرتفع مبناه في المشهد' },
  sections: { overview: 'نظرة عامة', cargo: 'من أين', saved: 'ما حفظته', speed: 'السرعة', blocker: 'الحظر', records: 'الأرقام القياسية' },
  sectionBarLabel: 'أقسام الإحصائيات',
  hero: {
    week: 'نُزّل هذا الأسبوع', weekOpen: 'نُزّل هذا الأسبوع حتى الآن',
    month: (m: string) => `نُزّل في ${m}`, monthOpen: (m: string) => `نُزّل في ${m} حتى الآن`,
    year: (y: string) => `نُزّل في ${y}`, yearOpen: (y: string) => `نُزّل في ${y} حتى الآن`,
    all: 'نُزّل باستخدام جياد',
    vs: (size: string, more: boolean, what: string, soFar: boolean) => `بـ${size} ${more ? 'أكثر' : 'أقل'} من ${what}${soFar ? ' حتى الآن' : ''}`,
    same: (what: string) => `مثل ${what}`,
    since: (d: string) => `منذ ${d}`,
  },
  tiles: {
    finished: 'مكتمل', failed: (n: string) => `فشل ${n}`, noneFailed: 'لم يفشل أي منها',
    time: 'الوقت المستغرق', timeSub: 'أثناء التنزيل',
    topSource: 'أكثر مصدر', ofBytes: (p: number) => `${p}% من البيانات المكتملة`, notEnough: 'لا توجد بيانات كافية بعد',
    blocked: 'محظور', blockedSub: 'إعلانات ومتتبعات', countingFromToday: 'يُحتسب ابتداءً من اليوم',
  },
  vias: { torrent: 'التورنتات', video: 'مواقع الفيديو', link: 'روابط الملفات', browser: 'المتصفح', debrid: 'دبريد', share: 'تمت المشاركة إلى جياد', unknown: 'غير معروف (قبل التحديث)' },
  viaShort: { torrent: 'تورنت', video: 'موقع فيديو', link: 'رابط ملف', browser: 'المتصفح', debrid: 'دبريد', share: 'مشاركة' },
  cargo: {
    title: 'من أين جاء', size: 'الحجم', count: 'العدد', measureLabel: 'القياس حسب',
    biggest: 'الحصة الأكبر', selected: 'المحدد', ofDownloads: 'من جميع التنزيلات',
    items: (count: number, shown: string) => `${shown} ${count === 1 ? 'عنصر' : 'عناصر'}`,
    olderLeftOut: 'بعض التنزيلات الأقدم غير محتسبة هنا',
    ofFinishedBytes: 'من البيانات المكتملة',
  },
  sites: {
    title: 'أفضل المواقع', rankLabel: 'ترتيب المواقع حسب', lead: 'المواقع التي جاءت منها تنزيلاتك. التورنتات ليس لها موقع وتُستبعد.',
    debridTag: 'خدمة دبريد', mainTag: 'الأول',
  },
  saved: {
    title: 'ما الذي حفظته',
    video: 'فيديو', videoSub: 'من وقت المشاهدة الموفَّر', videoOnly: 'مواقع الفيديو فقط',
    songs: 'الأغاني', albums: (n: string, count: number) => `في ${n} ${count === 1 ? 'ألبوم أو قائمة تشغيل' : 'ألبومات أو قوائم تشغيل'}`,
    photos: 'الصور', photosSub: 'صور ومنشورات',
    files: 'ملفات أخرى', filesSub: 'تطبيقات وأرشيفات ومستندات',
    records: 'الأرقام القياسية', noNames: 'لا تُعرض أسماء',
    biggest: 'الأكبر حجماً', longestVideo: 'أطول فيديو', longestWait: 'أطول انتظار',
  },
  quality: {
    title: 'الجودة والتنسيق',
    mostly: (q: string) => `غالباً ${q}.`, picked4k: (count: number, shown: string) => ` اخترت 4K ${shown} ${count === 1 ? 'مرة' : 'مرات'}.`,
    video: 'فيديو', audio: 'صوت فقط', photo: 'صور',
    videos: (n: number) => (n === 1 ? 'فيديو' : 'فيديوهات'), tracks: (n: number) => (n === 1 ? 'مقطع صوتي' : 'مقاطع صوتية'), photosUnit: (n: number) => (n === 1 ? 'صورة' : 'صور'),
    lowest: '480p أو أقل', original: 'الأصلي',
    favouriteNote: 'المربعات الليمونية هي المفضلة لديك في كل مجموعة.',
  },
  speed: {
    title: 'ركن السرعة', scope: 'للمهتمين بالتفاصيل',
    fastest: 'أسرع تنزيل', bySource: 'متوسط السرعة حسب مصدر التنزيل',
    debridFaster: (x: string) => `كان دبريد أسرع ${x}× من التورنتات.`,
    boostFaster: (x: string) => `كانت التنزيلات المعزَّزة أسرع ${x}× من التنزيلات الأخرى من الموقع نفسه.`,
    boost: 'وضع التعزيز', boosted: (count: number) => (count === 1 ? 'تنزيل معزَّز' : 'تنزيلات معزَّزة'), boostOf: 'من بيانات التنزيلات المعزَّزة.',
    wifi: 'Wi-Fi', mobile: 'بيانات الجوال',
    busiest: 'أكثر يوم وساعة ازدحاماً', usually: (h: string) => `تنتهي التنزيلات عادةً قرابة الساعة ${h}`,
    heatHint: 'اضغط أو اسحب عبر المربعات لقراءتها.', heatLabel: 'التنزيلات المكتملة حسب يوم الأسبوع والساعة',
    heatRead: (d: string, from: string, to: string, n: string, busiest: boolean) => `${d} ${from}–${to} · اكتمل ${n}${busiest ? ' · الأكثر ازدحاماً' : ''}`,
    histTitle: 'مدى سرعة تنزيلاتك، بالـ MB/s',
    histMost: (a: string, b: string) => `معظمها جرى بسرعة ${a} إلى ${b} MB/s. اضغط على شريط لقراءته.`,
    histTop: (a: string) => `معظمها جرى بسرعة ${a} MB/s أو أكثر. اضغط على شريط لقراءته.`,
    histRead: (k: string, count: number, shown: string) => `${k} MB/s · ${shown} ${count === 1 ? 'تنزيل' : 'تنزيلات'}`,
  },
  blocker: {
    title: 'مانع الإعلانات', lead: 'المحظور في المتصفح', sub: 'إعلانات ومتتبعات وإشعارات ملفات تعريف الارتباط',
    ads: 'الإعلانات', trackers: 'المتتبعات', cookies: 'إشعارات الكوكيز', adsAndTrackers: 'الإعلانات والمتتبعات',
    dataSaved: 'بيانات لم تُحمَّل', timeSaved: 'وقت لم يُنتظر', estimate: 'تقديري', about: 'نحو',
    howTitle: 'كيف تعمل التقديرات',
    how: 'يُحتسب لكل طلب محظور نحو 24 KB و0.3 ثانية، وهو متوسط طلبات الإعلانات والمتتبعات. لا تُحتسب إشعارات الكوكيز المخفية. تتفاوت الأرقام الفعلية كثيراً بين موقع وآخر، لذا تُقرَّب هذه التقديرات وتُسبق دائماً بكلمة «نحو».',
    since: (d: string) => `يُحتسب منذ ${d}`,
  },
  streak: {
    title: 'سلاسل التتابع والإنجازات', scope: 'كل الأوقات',
    inARow: 'أيام متتالية', longest: (n: string, span: string) => `الأطول: ${n}، ${span}`,
    stripLabel: 'آخر 28 يوماً، المربع الممتلئ يمثل يوماً اكتمل فيه شيء',
    today: 'اليوم',
    quiet: 'تُختم تذكرة جديدة بهدوء هنا. بلا احتفالات صاخبة ولا نوافذ منبثقة.',
    notYet: 'ليس بعد', fresh: 'جديد', ticketsLabel: 'تذاكر الإنجازات',
    milestones: {
      gb100: 'أول 100 GB', dl1000: '1,000 تنزيل', first4k: 'أول فيديو 4K', streak: 'أطول سلسلة تتابع',
      firstDebrid: 'أول تنزيل عبر دبريد', night50: '50 تنزيلاً بعد منتصف الليل',
      tb1: (gb: string) => `${gb} من 1,024 GB`, dl5000: (n: string) => `${n} من 5,000`,
    },
  },
  year: {
    title: 'حصاد العام',
    teaser: (y: string) => `تصلك بطاقة عام ${y} في 1 ديسمبر`, teaserSub: 'تبقى هنا حتى 31 يناير.',
    here: (y: string) => `بطاقة عام ${y} هنا حتى 31 يناير. اختر ما تعرضه ثم شاركها.`,
    shareTicket: 'مشاركة البطاقة', shareLabel: 'مشاركة بطاقة العام', nothing: 'لا يوجد ما يُوضع على البطاقة بعد',
    sheetTitle: (y: string) => `بطاقة عام ${y}`,
    sheetLead: 'أُنشئت على هذا الهاتف. لا يغادر شيء منه حتى تشارك الصورة.',
    show: 'إظهار على البطاقة',
    options: { media: 'فيديو وموسيقى', shared: 'ما شاركته مع الآخرين', run: 'أطول سلسلة تتابع', speed: 'أعلى سرعة', biggest: 'أكبر ملف', site: 'أفضل موقع', ads: 'الإعلانات والمتتبعات المحظورة', hour: 'وقت المغادرة المعتاد' },
    /** The short labels under each figure on the card. */
    labels: { media: 'فيديو وموسيقى', shared: 'مشاركة', run: 'أطول تتابع', speed: 'أعلى سرعة', biggest: 'أكبر ملف', site: 'أفضل موقع', ads: 'محظور' },
    /** "blocked" counts ads and trackers; the longer words do not fit under a figure in a row of three. */
    loadFailed: 'تعذّر تحميل بطاقتك.', retry: 'إعادة المحاولة',
    downloadsUnit: (count: number) => (count === 1 ? 'تنزيل' : 'تنزيلات'),
    privacyNote: 'إجماليات واسم موقع واحد كحد أقصى. أبداً لا عناوين أو أسماء ملفات أو عناوين صفحات أو كلمات بحث.',
    shareImage: 'مشاركة الصورة', close: 'إغلاق',
    /** Drawn in capitals on the card (textTransform), so the copy itself stays in sentence case. */
    kicker: (y: string) => `عام ${y} على جياد`,
    /** "1,284 downloads, mostly after dark." The night words only when most finishes were from 21:00 to 04:59. Without the count (it is the big number) only the night words. */
    story: (n: string, count: number, night: boolean, withCount = true) =>
      withCount ? `${n} ${count === 1 ? 'تنزيل' : 'تنزيلات'}${night ? '، معظمها بعد حلول الظلام.' : '.'}` : night ? 'معظمها بعد حلول الظلام.' : '',
    /** The hour goes where the bar is, so it can be bold. */
    departs: 'يغادر عادةً الساعة |.',
    tagline: 'نزّل أي رابط تقريباً',
  },
  board: {
    title: 'تفاصيل المختصين', button: 'لوحة المغادرة', sub: 'أرقام خام لهذه الفترة',
    head: { platform: 'الرصيف', number: 'الرقم' },
    p1: 'الرصيف 1 · التورنتات', p2: 'الرصيف 2 · الشبكة', p3: 'الرصيف 3 · الموثوقية', p4: 'الرصيف 4 · الوقت',
    downloaded: 'المنزَّل', uploaded: 'المرفوع', ratio: 'نسبة المشاركة',
    wifi: 'عبر Wi-Fi', mobile: 'عبر بيانات الجوال', boost: 'بيانات وضع التعزيز عبر الجوال', debrid: 'عبر دبريد',
    firstTry: 'اكتمل من المحاولة الأولى', retried: 'أُعيدت محاولته', failed: 'فشل', cancelled: 'أُلغي',
    downloading: 'قيد التنزيل', avgWait: 'متوسط وقت الانتظار حتى الاكتمال', kept: 'سجلات محفوظة',
  },
  tabsLabel: 'الفترة', prev: (k: string) => `السابق (${k})`, next: (k: string) => `التالي (${k})`,
  footer: 'تبقى الإحصائيات على هذا الهاتف.',
  menu: { title: 'خيارات الإحصائيات', label: 'المزيد من الخيارات', shareCard: 'مشاركة بطاقة العام', keepsLabel: 'ما تحفظه الإحصائيات' },
  privacy: {
    title: 'ما تحفظه الإحصائيات',
    rows: { title: 'صف واحد لكل تنزيل مكتمل', keep: 'سنة واحدة', what: 'الحجم، الوقت، بيانات Wi-Fi والجوال، المحاولات، النوع، اسم الملف، المصدر، اسم الموقع (النطاق فقط)، التنسيق، المدة.' },
    days: { title: 'الإجماليات اليومية', keep: 'حتى تمسحها', what: 'البيانات، المكتمل، الفاشل، الوقت المستغرق، الإعلانات والمتتبعات المحظورة (الإجمالي فقط).' },
    months: { title: 'الإجماليات الشهرية', keep: 'حتى تمسحها', what: 'تُدمج هنا الصفوف الأقدم من سنة واحدة.' },
    names: 'تبقى أسماء الملفات على هذا الهاتف. لا تظهر أبداً على البطاقة المشاركة.',
    never: 'لا يُحفظ أبداً: عناوين الصفحات، أسماء الصفحات، كلمات البحث.',
    backup: 'تُضمَّن الإحصائيات، بما فيها البيانات الجديدة، في النسخة الاحتياطية عند تحديدها.',
    forget: 'نسيان السجل', close: 'إغلاق',
    keep: 'الاحتفاظ بالإحصائيات', keepOn: 'تُحتسب التنزيلات الجديدة على هذا الهاتف.', keepOff: 'إيقاف: لا يُحتسب أي جديد. يبقى المحفوظ حتى تمسحه.',
  },
  forget: {
    title: 'نسيان سجل الإحصائيات؟',
    body: 'يزيل هذا كل تنزيل ويوم وشهر مسجّل. تبقى ملفاتك المنزّلة على حالها. لا يمكن التراجع عن هذا الإجراء.',
    confirm: 'نسيان السجل', cancel: 'إلغاء',
  },
  off: { title: 'الإحصائيات متوقفة', body: 'لا يحتفظ جياد بالإحصائيات حالياً.', turnOn: 'تشغيل الإحصائيات', card: 'شغّل الإحصائيات لرؤية تنزيلاتك هنا. لا يُسجَّل أي شيء أثناء توقفها.' },
  failedRead: { title: 'تعذّرت قراءة الإحصائيات', body: 'حاول مرة أخرى لاحقاً.' },
};

export const photoCopy: LooseCopy<typeof EN_photoCopy> = {
  label: 'صورة',
  listLabel: 'الصور',
  row: (position: number) => `صورة ${position}`,
  size: (width: number | null, height: number | null) => (width && height ? `${width} × ${height}` : 'الحجم الكامل'),
  one: (width: number | null, height: number | null) => (width && height ? `صورة · ${width} × ${height}` : 'صورة'),
  youllGetOne: (width: number | null, height: number | null) => (width && height ? `ستحصل على الصورة · ${width} × ${height}` : 'ستحصل على الصورة'),
  youllGetSome: (n: number) => (n === 1 ? 'ستحصل على صورة واحدة' : `ستحصل على ${n} صور`),
  cardAll: (n: number) => `ستحصل على جميع الصور (${n})`,
  oneByOne: 'بالحجم الكامل، تُحفظ واحدة تلو الأخرى.',
  picked: (k: number, n: number) => `تم اختيار ${k} من ${n}`,
  pickAll: 'اختيار الكل',
  clearAll: 'مسح الكل',
  pickOne: 'اختر صورة واحدة على الأقل.',
  /** The file names of a carousel: the name you type, then each photo's place in the post. */
  namesHint: (ext: string) => `تحصل كل صورة على رقمها: 2.${ext}، 3.${ext}…`,
  /** All: a post with photos and videos, every item saved, photos as photos and videos as video. Where such a post opens. */
  allLabel: 'الكل',
  itemsLabel: 'الصور والفيديوهات',
  videoRow: (position: number) => `فيديو ${position}`,
  youllGetItems: (photos: number, videos: number) =>
    photos === 0
      ? `ستحصل على ${videos === 1 ? 'فيديو واحد' : `${videos} فيديوهات`}`
      : videos === 0
        ? `ستحصل على ${photos === 1 ? 'صورة واحدة' : `${photos} صور`}`
        : `ستحصل على ${photos === 1 ? 'صورة واحدة' : `${photos} صور`} و${videos === 1 ? 'فيديو واحد' : `${videos} فيديوهات`}`,
  allOneByOne: (quality: string) =>
    quality === 'best' ? 'بالصور بحجمها الكامل والفيديوهات بأفضل جودة، تُحفظ واحدة تلو الأخرى.' : `بالصور بحجمها الكامل والفيديوهات بجودة تصل إلى ${quality}، تُحفظ واحدة تلو الأخرى.`,
  itemNamesHint: 'تحصل كل صورة وفيديو على ترتيبه في المنشور كاسم رقمي.',
  pickOneItem: 'اختر صورة أو فيديو واحداً على الأقل.',
};
