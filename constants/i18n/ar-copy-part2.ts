import { sizeLabel } from '../format.ts';
import type { LooseCopy } from './index.ts';
import type {
  snapchatCopy as EN_snapchatCopy,
  quickShareCopy as EN_quickShareCopy,
  watchCopy as EN_watchCopy,
  updateCopy as EN_updateCopy,
  listsCopy as EN_listsCopy,
  findCopy as EN_findCopy,
  textSizeCopy as EN_textSizeCopy,
  longNameCopy as EN_longNameCopy,
  starCopy as EN_starCopy,
  subtitleSettingsCopy as EN_subtitleSettingsCopy,
  highlightCopy as EN_highlightCopy,
  networkAdvancedCopy as EN_networkAdvancedCopy,
  networkCopy as EN_networkCopy,
  pageMenuCopy as EN_pageMenuCopy,
  siteSheetCopy as EN_siteSheetCopy,
  blockedPageCopy as EN_blockedPageCopy,
  loadErrorCopy as EN_loadErrorCopy,
  timeRowsCopy as EN_timeRowsCopy,
  customSizeCopy as EN_customSizeCopy,
  PLAYLIST_COPY as EN_PLAYLIST_COPY,
  playlistCopy as EN_playlistCopy,
} from '../copy.ts';

const toName = (s: string | number) => String(s);

export const snapchatCopy: LooseCopy<typeof EN_snapchatCopy> = {
  downTitle: 'حاول مع Snapchat مرة أخرى لاحقًا',
  down: 'Snapchat لا يعمل حاليًا. يحدّث جياد أداة قراءة الفيديوهات فيه تلقائيًا، لذا حاول مرة أخرى لاحقًا.',
  storyTitle: 'لا يستطيع جياد حفظ هذا من Snapchat',
  story: 'لا يمكن حفظ قصص وحسابات Snapchat.',
};

export const quickShareCopy: LooseCopy<typeof EN_quickShareCopy> = {
  setting: {
    title: 'بدء الروابط المشاركة فورًا',
    subtitle: 'تبدأ روابط الماغنيت وملفات التورنت وروابط الملفات من التطبيقات الأخرى فورًا مع جميع ملفاتها. وعند تعيين خدمة Debrid افتراضية، تُرسل إليها روابط الماغنيت بدلًا من ذلك. أما صفحات الويب فما زالت تسألك أولًا.',
  },
  gettingDetails: 'جارٍ جلب التفاصيل…',
  magnetName: 'رابط ماغنيت',
  torrentName: 'ملف تورنت',
  adding: 'جارٍ الإضافة…',
  sizeUnknown: 'الحجم غير معروف',
  savesTo: 'يُحفظ في',
  download: 'تنزيل',
  downloadAnyway: 'تنزيل على أي حال',
  openInMaglev: 'فتح في جياد',
  freeUpSpace: 'تفريغ مساحة',
  findVideos: 'البحث عن فيديوهات في هذه الصفحة',
  close: 'إغلاق',
  webPage: 'هذه صفحة ويب وليست ملفًا',
  /** A link whose name doesn't say what it is, while the card asks its server (at most 5 s). */
  checking: 'جارٍ فحص الرابط…',
  /** The server answered 429 or 503 when the card asked what the link is. */
  serverBusy: 'الخادم مشغول',
  /** The card got no usable answer (no network, an error, or 5 s passed). It is not a claim that the link is a page. */
  couldNotCheck: 'تعذّر فحص هذا الرابط',
  tryAgain: 'حاول مرة أخرى',
  /** A cloud share link with no file behind it (a folder, a private or deleted file): opens Add a link. */
  pasteAnother: 'لصق رابط آخر',
  noLink: 'لا يوجد رابط في ما شاركته',
  copyDetails: 'نسخ التفاصيل',
  detailsCopied: 'تم النسخ. الصقه في تقرير المشكلة.',
  alreadyIn: 'موجود بالفعل في جياد',
  /** Add to queue: the same add, paused. Mirrored in share/QuickShareText.kt. */
  addToQueue: 'إضافة إلى قائمة الانتظار',
  addedToQueue: 'تمت الإضافة إلى قائمة الانتظار',
  addingToQueue: 'جارٍ الإضافة إلى قائمة الانتظار',
  added: 'تمت الإضافة إلى جياد',
  addedServiceLater: 'تمت الإضافة إلى جياد. سيبدأ عند فتح التطبيق.',
  couldNotAdd: 'تعذّرت إضافته. حاول مرة أخرى.',
  /** A magnet sent to the default debrid service without the card. The service gets it a few seconds later, so this
   * says it is on its way, not that it arrived. Mirrored in share/QuickShareText.kt sendingTo. */
  sendingTo: (service: string) => `جارٍ الإرسال إلى ${service}`,
  engineFailed: 'تعذّر تشغيل جياد. افتح التطبيق وحاول مرة أخرى.',
  /** The low-space line. Same wording as freeUpLine in utils/admissionCopy.ts; mirrored in QuickShareText.kt notEnoughSpace. */
  notEnoughSpace: (shortfall: string, othersPending: boolean) =>
    `المساحة غير كافية. وفّر ${shortfall} لتنزيل هذا.${othersPending ? ' تنزيلاتك الأخرى تستهلك بقية المساحة.' : ''}`,
  /** Mirrored in share/QuickShareText.kt someKept. */
  someKept: (kept: number, total: number) => `تمت إضافة ${kept} من أصل ${total} ملفات. تعذّرت قراءة البقية.`,
  /**
   * The bar a share shows with Download right away on (share/QuickShareBar.kt): "Adding to Maglev" with Undo and Open,
   * its muted line is the site and what will be saved (`video.upTo`, the audio format), never a claim about the video.
   */
  bar: {
    startsLater: 'سيبدأ عند فتح التطبيق.',
    already: 'جارٍ إضافة هذا الفيديو بالفعل',
    cancelled: 'تم الإلغاء',
    undo: 'تراجع',
    open: 'فتح',
  },
  /** The Quick card for a video link (share/QuickVideoFlow.kt) and its background job's notices (VideoJobs.kt). */
  video: {
    experimental: 'تجريبي',
    readingVideo: 'جارٍ قراءة الفيديو…',
    lookingForVideo: 'جارٍ البحث عن فيديو في هذه الصفحة…',
    readingPlaylist: 'جارٍ قراءة قائمة التشغيل…',
    stillReading: 'ما زلنا نقرأ. بعض المواقع تستغرق وقتًا.',
    downloadAfterRead: 'يحفظ زر التنزيل الفيديو فور الانتهاء من قراءته.',
    gettingReady: 'جارٍ تجهيز دعم الفيديو…',
    moreOptions: 'خيارات أخرى',
    pickQuality: 'اختر الجودة',
    readThisVideo: 'قراءة هذا الفيديو',
    pageLinkTitle: 'رابط لصفحة فيديو',
    partOfPlaylist: 'جزء من قائمة تشغيل',
    getPlaylist: 'جلب قائمة التشغيل',
    chooseVideos: 'اختيار الفيديوهات',
    openInBrowser: 'فتح في متصفح جياد',
    updateNow: 'التحديث الآن',
    addingToMaglev: 'جارٍ الإضافة إلى جياد',
    slowTitle: 'هذا الموقع يستغرق وقتًا طويلًا',
    slowBody: 'سيواصل جياد المحاولة لفترة أطول قليلًا. يمكنك أيضًا فتحه في متصفح جياد.',
    playlistTitle: 'هذا الرابط قائمة تشغيل',
    playlistBody: 'اختر الفيديوهات التي تريد تنزيلها.',
    tooLongBody: 'حاول مرة أخرى، أو افتحه في متصفح جياد.',
    noSpaceTitle: 'المساحة غير كافية لهذا الفيديو',
    alreadyBody: 'موجود بالفعل في «النقل».',
    /** A background job whose add the engine refused because the download folder can't be written. */
    storageTitle: 'لا يستطيع جياد الحفظ في مجلد التنزيلات',
    storageBody: 'اختر المجلد مرة أخرى في إعدادات التخزين.',
    openStorage: 'إعدادات التخزين',
    show: 'عرض',
    /** Under the quality chips when Download right away is on and Video quality is Ask each time; Change opens the setting. */
    askHint: 'لقد اخترت «اسأل في كل مرة» لجودة الفيديو. للتنزيل دون ظهور هذه البطاقة، اختر جودة في الإعدادات › مواقع الفيديو.',
    change: 'تغيير',
    /** Under the title when Download right away is on but notifications are off, so the card opened. */
    needsNotifications: 'يحتاج التنزيل الفوري إلى الإشعارات. شغّلها من الإعدادات.',
    upTo: (quality: string) => `حتى ${quality === '720p' ? '720p' : '1080p'}`,
    postVideos: (n: number) => `يحتوي هذا المنشور على ${n} فيديو. سيحفظ جياد الأول.`,
    tooLong: (host: string) => `استغرق ${host} وقتًا طويلًا للاستجابة`,
    freeUp: (size: string) => `وفّر ${size} لتنزيله.`,
    /** Error titles, banner style. The bodies are VIDEO_SITE_MESSAGES' wording. */
    errorTitles: {
      SITE_NOT_SUPPORTED: 'لا يوجد فيديو يمكن لجياد قراءته هنا',
      SITE_STREAM_ONLY: 'احفظ هذا الفيديو من متصفح جياد',
      SITE_NO_FORMAT: 'تعذّر على جياد حفظ هذا الفيديو',
      SITE_PROTECTED: 'هذا الفيديو مقفل',
      SITE_UNAVAILABLE: 'هذا الفيديو غير متاح',
      SITE_NEEDS_LOGIN: 'يتطلب حسابك',
      SITE_SIGN_IN_REFUSED: 'لا يستطيع حسابك مشاهدة هذا',
      SITE_BLOCKED_WITH_SIGN_IN: 'منعه YouTube',
      SITE_RATE_LIMITED: 'فيديوهات كثيرة جدًا حاليًا',
      SIGN_IN_PRIVATE: 'التصفح الخاص مفعّل',
      SIGN_IN_BROWSER_UNSUPPORTED: 'لا يمكن استخدام متصفح جياد',
      SIGN_IN_MISSING: 'يتطلب حسابك',
      /** `SIGN_IN_MISSING` from your cookies file. */
      SIGN_IN_MISSING_FILE: 'غير موجود في ملف ملفات تعريف الارتباط (cookies)',
      SIGN_IN_FILE_UNREADABLE: 'أعد استيراد ملف ملفات تعريف الارتباط (cookies)',
      SIGN_IN_UNAVAILABLE: 'تعذّر استخدام حسابك',
      SITE_NO_VIDEO: 'لا يوجد فيديو في هذا المنشور',
      SITE_SNAPCHAT_DOWN: snapchatCopy.downTitle,
      SITE_SNAPCHAT_STORY: snapchatCopy.storyTitle,
      STREAM_LIVE: 'هذا بث مباشر',
      SITE_UPCOMING: 'لم يبدأ هذا الفيديو بعد',
      NETWORK: 'أنت غير متصل بالإنترنت',
      VIDEO_SITES_OUTDATED: 'يحتاج دعم الفيديو إلى تحديث',
      SITE_JS_ENGINE_FAILED: 'تعذّرت قراءة YouTube على هذا الهاتف',
      SITE_BLOCKS_READER: 'هذا الموقع يحظر جياد',
      PLAYLIST_EMPTY: 'لا يوجد ما يمكن تنزيله في قائمة التشغيل هذه',
      LAN_ADDRESS: 'هذا العنوان موجود على شبكتك المحلية',
      SITE_FAILED: 'تعذّرت قراءة هذا الفيديو',
    },
  },
};

export const watchCopy: LooseCopy<typeof EN_watchCopy> = {
  title: 'المتابعات',
  rowTitle: 'المتابعات',
  rowValue: (n: number) => (n === 0 ? 'لا يوجد' : n === 1 ? 'عنوان واحد' : `${n} عناوين`),
  intro: 'احصل على إشعار عند ظهور نسخة جديدة من عنوان تتابعه.',
  emptyTitle: 'لا تتابع أي عنوان حاليًا',
  empty: 'ابحث عن عنوان ثم اضغط على «متابعة».',
  watchButton: 'متابعة',
  watchHint: 'متابعة نتائج هذا البحث',
  watching: (q: string) => `متابعة «${q}»`,
  watchingBody: 'ستتلقى إشعارًا عند ظهور نسخة جديدة. يمكنك تعديل ذلك من الإعدادات، المتابعات.',
  capNotice: 'يمكنك متابعة 20 عنوانًا كحد أقصى. احذف واحدًا أولًا.',
  alreadyNotice: 'أنت تتابع هذا العنصر بالفعل.',
  mobileData: 'استخدام بيانات الجوال',
  mobileDataHint: 'عند الإيقاف يعمل عبر Wi-Fi فقط.',
  pause: 'إيقاف مؤقت',
  resume: 'استئناف',
  paused: 'متوقف مؤقتًا',
  delete: 'حذف',
  deleteTitle: 'حذف هذه المتابعة؟',
  deleteBody: 'لن تصلك إشعارات بشأنها بعد الآن.',
  lastNew: (name: string) => `آخر جديد: ${name}`,
  noneNew: 'لا يوجد جديد بعد',
  every: 'الفحص كل',
  backgroundNote: 'قد تتأخر الفحوصات قليلًا. إيقاف جياد قسريًا يوقفها مؤقتًا.',
  riskyRow: 'التنزيل من مصادر محفوفة بالمخاطر',
  riskyHint: 'عند الإيقاف: تُفتح النسخة الموجودة فقط على مصدر محفوف بالمخاطر في شاشة البحث أولًا مع تحذيرها.',
  riskyHintNoWarnings: 'شغّل خيار «التحذير من المصادر المحفوفة بالمخاطر» في الإعدادات، مصادر البحث أولًا.',
  /** The Add screen banner for a copy a watch found only on risky sources. Same words as the Search row. */
  riskyBanner: (names: string) => `مصدر محفوف بالمخاطر: ${names}`,
};

export const updateCopy: LooseCopy<typeof EN_updateCopy> = {
  versionBadge: 'يتوفر تحديث',
  check: {
    title: 'التحقق من وجود تحديثات',
    checking: 'جارٍ التحقق…',
    upToDate: 'لديك أحدث إصدار',
    failed: 'تعذّر التحقق. حاول مرة أخرى.',
    /** GitHub's rate limit, and github.com's own address couldn't answer either. `time` is local, like 14:20. */
    busy: (time: string | null) => (time ? `GitHub مشغول حاليًا. حاول مرة أخرى بعد ${time}.` : 'GitHub مشغول حاليًا. حاول مرة أخرى لاحقًا.'),
    unverified: 'تعذّر التحقق من معلومات التحديث',
    noKey: 'لا يمكن لهذه النسخة التحقق من التحديثات',
  },
  /** The newest release needs a newer Android than this phone has. */
  newerAndroid: (version: string, needs: string, stays: string, here: string) =>
    `يتطلب جياد ${version} نظام Android ${needs}. سيبقى هذا الهاتف على ${stays}، آخر إصدار متوافق مع Android ${here}.`,
  /** Settings > Updates: the manual check that reads GitHub's tags and digests, not the signed update information. */
  unsigned: {
    title: 'التحقق من التحديثات بطريقة أخرى',
    subtitle: 'استخدم هذا الخيار فقط إذا فشل التحقق المعتاد. سيسألك جياد أولًا.',
    dialogTitle: 'التحقق بدون التوقيع الرقمي؟',
    dialogBody:
      'يقدّم جياد عادةً الإصدارات الموقّعة المعلومات الخاصة بتحديثها فقط. يقرأ هذا الخيار قائمة إصدارات GitHub بدلًا من ذلك. لا يزال جياد وAndroid يتحققان من أن الملف خاص بنا وأحدث إصدار قبل تثبيته. لن يُثبَّت تلقائيًا، ولن تُحفظ أي نتائج يجدها.',
    confirm: 'التحقق عبر GitHub',
    cancel: 'إلغاء',
  },
  available: (version: string) => `يتوفر جياد ${version}`,
  managedBy: (by: 'fdroid' | 'obtainium' | 'play' | 'accrescent' | 'store') =>
    by === 'accrescent'
      ? 'تأتي التحديثات من Accrescent.'
      : by === 'store'
        ? 'تأتي التحديثات من متجر التطبيقات الذي ثبّت منه جياد.'
        : `تأتي التحديثات من ${by === 'fdroid' ? 'F-Droid' : by === 'obtainium' ? 'Obtainium' : 'Google Play'}.`,
  updatesRow: { title: 'التحديثات', autoCheck: 'التحقق تلقائيًا', autoCheckHint: 'مرة واحدة يوميًا، يطلب جياد أحدث إصدار من GitHub.' },
  modes: [
    { value: 'ask', title: 'أخبرني', description: 'استلم إشعارًا عند صدور إصدار جديد.' },
    { value: 'download', title: 'تنزيل عبر Wi-Fi ثم السؤال', description: 'يُنزّل الملف عبر Wi-Fi، وأنت تختار متى تثبّته.' },
    { value: 'auto', title: 'التثبيت تلقائيًا', description: 'يُنزّل عبر Wi-Fi ثم يُثبّت عندما لا يجري أي نقل.' },
  ],
  card: {
    title: (version: string) => `جياد ${version}`,
    whatsNew: 'ما الجديد',
    noNotes: 'لا توجد ملاحظات إصدار.',
    download: 'تنزيل',
    downloadSize: (size: string) => `تنزيل · ${size}`,
    unsigned: 'تم العثور عليه دون توقيع التحديث. لا يزال جياد يتحقق من الملف قبل تثبيته، وسيُطلب منك تأكيد التثبيت.',
    later: 'لاحقًا',
    openNetwork: 'فتح إعدادات الشبكة',
    skip: 'تخطي هذا الإصدار',
    checkAgain: 'التحقق مرة أخرى',
    stillNewest: 'ما زال هذا أحدث إصدار.',
    checkAgainFailed: 'تعذّر التحقق. حاول مرة أخرى لاحقًا.',
    install: 'تثبيت',
    retry: 'حاول مرة أخرى',
    allowInstalls: 'السماح بالتثبيت',
    downloading: 'جارٍ التنزيل',
    waitingForWifi: 'بانتظار Wi-Fi',
    /** A tapped Download while Wi-Fi only is on and the phone is on mobile data. */
    waitingForWifiRule: 'بانتظار Wi-Fi. خيار «Wi-Fi فقط» مفعّل في الإعدادات ← الشبكة.',
    installing: 'جارٍ التثبيت',
    confirm: 'أكّد على الشاشة التي يعرضها Android.',
    ready: (version: string) => `جياد ${version} جاهز للتثبيت`,
  },
  /** Two-sentence status lines on the card; they name the setting and the way out, so they run past the notice length. */
  blockedBy: {
    wifi: 'خيار «Wi-Fi فقط» مفعّل، لذا سينتظر هذا التحديث اتصال Wi-Fi. اتصل بشبكة Wi-Fi، أو غيّر الإعداد في الإعدادات ← الشبكة.',
    vpn: 'خيار «VPN فقط» مفعّل، لذا سينتظر هذا التحديث اتصال VPN. شغّل VPN، أو غيّر الإعداد في الإعدادات ← الشبكة.',
  },
  /** Why a file failed its checks, one short line under the notice. The keys are the engine's reason strings. */
  refusals: {
    'missing file': 'تضرّر ملف التنزيل.',
    'size mismatch': 'تضرّر ملف التنزيل.',
    'sha256 mismatch': 'تضرّر ملف التنزيل.',
    'unreadable package': 'تضرّر ملف التنزيل.',
    'installed app unreadable': 'تعذّر على جياد قراءة التطبيق المثبّت.',
    'installed signer unreadable': 'تعذّر على جياد قراءة التطبيق المثبّت.',
    'not a release copy': 'لا تستطيع هذه النسخة من جياد تحديث نفسها. ثبّت الإصدار الرسمي من GitHub.',
    'wrong package': 'هذا ليس تحديثًا لجياد.',
    'different signer': 'لم يوقّعه جياد.',
    'signer unreadable': 'لم يوقّعه جياد.',
    "versionCode not the manifest's": 'لا يطابق الإصدار المعلن عنه.',
    "versionCode not the tag's": 'لا يطابق الإصدار المعلن عنه.',
    pulled: 'تم سحب هذا الإصدار.',
    'not newer': 'ليس أحدث من الإصدار الحالي.',
    'needs a newer Android': 'يتطلب إصدارًا أحدث من Android.',
    "no code for this phone's ABI": 'غير مبني لهذا الهاتف.',
    'too large': 'حجمه أكبر من المسموح.',
    'unexpected address': 'جاء من عنوان غير متوقع.',
  } as Record<string, string>,
  notices: {
    invalid: 'لم يجتز هذا التحديث فحوصات جياد، لذا لم يُثبَّت.',
    needsPermission: 'لتثبيت التحديثات، اسمح لجياد بتثبيت التطبيقات.',
    restartWarning: 'سيُغلق جياد أثناء التثبيت. اضغط على الإشعار لفتحه مجددًا.',
    downloadFailed: 'تعذّر تنزيل التحديث. حاول مرة أخرى.',
    blocked: 'لا يمكن التنزيل الآن. تحقق من اتصالك ثم حاول مرة أخرى.',
    storageFull: 'لا توجد مساحة كافية للتحديث.',
    installFailed: 'لم يثبّت Android التحديث. حاول مرة أخرى.',
    cantInstallHere: 'لا يمكن تثبيت هذا التحديث على هذا الهاتف.',
    notOffered: 'لم يعد هذا التحديث متاحًا. جارٍ التحقق مرة أخرى.',
    androidBlocked: 'منع Android التحديث. اضغط للمحاولة مرة أخرى.',
    checkFirst: 'تعذّر التحقق من التحديث مرة أخرى. حاول لاحقًا.',
    checkFirstAt: (time: string) => `تعذّر التحقق من التحديث مرة أخرى. حاول بعد ${time}.`,
    /** The install never reported back, so the file is still here and Install tries again. */
    installDidntFinish: 'لم يكتمل التثبيت. اضغط على «تثبيت» للمحاولة مرة أخرى.',
  },
  hints: {
    firstUpdate: 'يطلب منك Android تأكيد التحديث الأول. بعد ذلك يمكن للتحديثات أن تُثبّت تلقائيًا.',
  },
  /** A copy signed with another key than the releases: Android refuses every update over it. */
  foreign: {
    body: 'بُنيت هذه النسخة من جياد بواسطة جهة أخرى، لذا لا تستطيع تحديث نفسها. ثبّت الإصدار من GitHub مرة واحدة، وستعمل التحديثات بعد ذلك بشكل طبيعي.',
    button: 'فتح GitHub',
    devBuild: 'هذه نسخة تجريبية (debug)، لذا لا تُحدّث نفسها.',
  },
  report: {
    title: 'الإبلاغ عن مشكلة',
    subtitle: 'يفتح GitHub',
  },
};

export const listsCopy: LooseCopy<typeof EN_listsCopy> = {
  autoUpdate: 'تحديث القوائم تلقائيًا',
  checkNow: 'التحقق الآن',
  checking: 'جارٍ التحقق',
  adList: {
    title: 'قوائم التصفية',
    updated: (when: string) => `تم التحديث ${when}`,
  },
  sources: {
    title: 'مصادر البحث والمتعقّبات',
    updated: (when: string) => `تم التحديث ${when}`,
    /** After a check that found the list current or applied a new one. */
    checked: (when: string) => `تم التحقق ${when}`,
    builtIn: 'مدمجة',
  },
  /** Short results shown in the row value. */
  values: {
    upToDate: 'محدّثة',
    updated: 'تم التحديث',
    updatedSources: (n: number | string) => `تم التحديث. تغيّر ${n} مصدر`,
    failed: 'تعذّر التحقق. حاول مرة أخرى.',
  },
  /** Sentences shown under a row. */
  hints: {
    autoUpdateSubtitle: 'قوائم التصفية ومصادر البحث والمتعقّبات، مرة واحدة يوميًا.',
    rejected: 'لم تجتز القائمة فحوصات جياد، لذا لم تُستخدم.',
    blocked: 'إعدادات شبكتك تمنع هذا التنزيل حاليًا.',
    noBrowser: 'تعذّر فتح المتصفح على هذا الهاتف، لذا لا تُستخدم قوائم الإعلانات.',
  },
  providers: {
    turnedOff: 'أوقفه جياد',
    turnedOffWithNote: (note: string) => `أوقفه جياد. ${note}`,
  },
  browser: {
    upToDate: 'قائمة الحظر محدّثة بالفعل.',
  },
};

export const findCopy: LooseCopy<typeof EN_findCopy> = {
  menuRow: 'البحث في الصفحة',
  placeholder: 'ابحث في الصفحة',
  noMatches: 'لا توجد نتائج',
  count: (n: number | string, total: number | string) => `${n}/${total}`,
  matchLabel: (n: number | string, total: number | string) => `النتيجة ${n} من ${total}`,
  previous: 'النتيجة السابقة',
  next: 'النتيجة التالية',
  close: 'إغلاق البحث',
};

export const textSizeCopy: LooseCopy<typeof EN_textSizeCopy> = {
  menuRow: 'حجم النص',
  title: 'حجم النص',
  settingsLabel: 'حجم النص',
  value: (percent: number | string) => `${percent}%`,
  smaller: 'نص أصغر',
  larger: 'نص أكبر',
  reset: 'إعادة ضبط',
};

export const longNameCopy: LooseCopy<typeof EN_longNameCopy> = {
  more: 'عرض المزيد',
  less: 'عرض أقل',
};

export const starCopy: LooseCopy<typeof EN_starCopy> = {
  title: 'هل تستمتع بجياد؟',
  body: 'نجمة على GitHub تساعد الآخرين على اكتشافه.',
  star: 'منح نجمة على GitHub',
  notNow: 'ليس الآن',
  never: 'لا تسأل مرة أخرى',
};

export const subtitleSettingsCopy: LooseCopy<typeof EN_subtitleSettingsCopy> = {
  languages: {
    title: 'اللغات',
    caption: 'تُقدَّم اللغة الأسبق في القائمة. إذا كانت القائمة فارغة فستتبع لغة هاتفك.',
    yours: 'لغاتك',
    all: 'جميع اللغات',
    search: 'البحث عن لغة',
    followsPhone: 'يتبع إعدادات هاتفك إلى أن تختار لغة.',
    noMatchTitle: 'لم يتم العثور على لغة',
    noMatch: (query: string) => `لا توجد لغة تطابق «${query}».`,
    moveUp: (name: string) => `نقل ${name} لأعلى`,
    moveDown: (name: string) => `نقل ${name} لأسفل`,
    remove: (name: string) => `إزالة ${name}`,
  },
  hearing: {
    title: 'لضعاف السمع',
    caption: 'ترجمات تصف الأصوات أيضًا. عند اختيار «إظهار الاثنين» تظهر بجانب الترجمات الأخرى.',
  },
  sources: {
    title: 'مصادر الترجمات',
    pageTitle: 'مصادر الترجمات',
    caption: 'يسأل جياد المصادر التي تشغّلها عند الضغط على «البحث عن ترجمات».',
    empty: 'لا توجد مصادر بعد',
    emptyBody: 'تصل المصادر مع تحديثات التطبيق والقوائم.',
    on: (n: number) => `مفعّل · ${n}`,
    off: 'متوقف',
    nothingOnTitle: 'لا توجد مصادر مفعّلة',
    nothingOn: 'شغّل أحد المصادر أدناه.',
    footer: 'لا يستضيف جياد أي ترجمات. المصادر هي مواقع طرف ثالث.',
    listLine: (when: string) => `قائمة المصادر: ${when}`,
    toggle: (name: string) => `استخدام ${name} للترجمات`,
    matchesBy: 'يبحث عن الترجمات',
    spokenLanguages: 'اللغات',
    website: 'الموقع الإلكتروني',
  },
  account: {
    title: 'حساب OpenSubtitles',
    subtitle: 'سجّل الدخول لرفع الحد اليومي',
  },
  opensubtitles: {
    addTitle: 'إضافة OpenSubtitles',
    addSubtitle: 'يتطلب مفتاح API مجانيًا',
    title: 'OpenSubtitles',
    pageTitle: 'OpenSubtitles',
    enableTitle: 'استخدام OpenSubtitles',
    enableSubtitle: 'يبحث حسب بصمة الملف والعنوان',
    enableNeedKey: 'أضف مفتاح API أدناه أولًا',
    keySection: 'مفتاح API',
    keyHelp: 'أنشئ مفتاحًا مجانيًا ضمن قسم API Consumers على opensubtitles.com. يُحفظ في مساحة تخزين آمنة.',
    testAndSave: 'اختبار المفتاح وحفظه',
    recheck: 'إعادة الفحص',
    removeKey: 'إزالة المفتاح',
    testing: 'جارٍ الاختبار',
    accountSection: 'الحساب',
    modeKeyOnly: 'المفتاح فقط · 5 يوميًا',
    modeAccount: 'حساب مجاني · 20 يوميًا',
    anonNote: 'بدون تسجيل الدخول، تحصل على 5 تنزيلات يوميًا.',
    passwordNote: 'يُستبدل مرة واحدة برمز صالح لمدة 24 ساعة. لا تُحفظ كلمة مرورك أبدًا.',
    signIn: 'تسجيل الدخول',
    signingIn: 'جارٍ تسجيل الدخول',
    signOut: 'تسجيل الخروج',
    quotaSection: 'حصة اليوم',
    useForAutoTitle: 'استخدام للترجمات التلقائية',
    useForAutoSubtitle: 'ينزّل المطابقات الدقيقة ضمن حدك اليومي.',
    privacyCaption:
      'يرسل البحث أسماء الملفات وبصمة بحجم 64 KB للفيديوهات المكتملة إلى OpenSubtitles. أما البحث بالاسم المكتوب فلا يرسل أي بصمة.',
    banners: {
      rejectedTitle: 'رفض OpenSubtitles هذا المفتاح',
      rejectedBody: 'الصقه مرة أخرى أو أنشئ مفتاحًا جديدًا في opensubtitles.com.',
      badCredentialsTitle: 'تعذّر تسجيل الدخول',
      badCredentialsBody: 'تحقق من اسم المستخدم وكلمة المرور الخاصين بـ OpenSubtitles وحاول مرة أخرى.',
      exhaustedTitle: 'لقد استنفدت تنزيلات OpenSubtitles اليوم',
      exhaustedBody: (time: string) => `تتوفر المزيد في ${time}. ما زال البحث يعمل دون تنزيل.`,
      offlineTitle: 'تعذّر الاتصال بـ OpenSubtitles',
      offlineBody: 'تحقق من اتصالك ثم أعد الاختبار.',
      tokenExpiredTitle: 'انتهت صلاحية تسجيل الدخول إلى OpenSubtitles',
      tokenExpiredBody: 'سجّل الدخول مجددًا لاستخدام 20 تنزيلًا يوميًا.',
      saveFailedTitle: 'تعذّر حفظ المفتاح على هذا الهاتف',
      saveFailedBody: 'حاول مرة أخرى.',
    },
    sheet: {
      rejectedTitle: 'رفض OpenSubtitles هذا المفتاح',
      quotaUsedUp: (time: string) => `نفدت تنزيلات OpenSubtitles حتى ${time}`,
      openSettings: 'فتح الإعدادات',
      quotaLeft: (remaining: number, limit: number) => `OpenSubtitles · تبقّى ${remaining} من ${limit} اليوم`,
    },
  },
};

export const highlightCopy: LooseCopy<typeof EN_highlightCopy> = {
  notNow: 'ليس الآن',
  allNotes: 'جميع ملاحظات الإصدار',
  footer: 'يمكنك إيقاف هذه البطاقات من الإعدادات ← التحديثات',
  settingTitle: 'إظهار الميزات الجديدة بعد التحديثات',
  settingSubtitle: 'بطاقة قصيرة بعد التحديثات الكبيرة.',
};

export const networkAdvancedCopy: LooseCopy<typeof EN_networkAdvancedCopy> = {
  rowTitle: 'إعدادات متقدمة',
  rowSubtitle: 'المنفذ، والتشفير، والوكيل، والعثور على الأقران، والعناوين المحظورة.',
  pageTitle: 'إعدادات الشبكة المتقدمة',
  restartTitle: 'أعد تشغيل محرّك التنزيل لتطبيق هذه التغييرات',
  restartAction: 'إعادة التشغيل',
  restarting: 'جارٍ إعادة التشغيل…',
  restarted: 'تمت إعادة تشغيل محرّك التنزيل.',
  restartFailed: 'تعذّرت إعادة تشغيل محرّك التنزيل. حاول مرة أخرى.',
  noFile: 'لم يُختر ملف',
  unreadable: 'تعذّرت قراءة قائمة الحظر',
  rules: (count: number) => (count === 1 ? 'قاعدة واحدة' : `${toName(count)} قواعد`),
  // Peer connection encryption. Each choice says what it costs; the note is true for all three.
  encryptionTitle: 'تشفير اتصالات الأقران',
  encryptionPrefer: 'عند الإمكان',
  encryptionPreferDetail: 'يُشفّر الاتصال عندما يدعم الطرف الآخر ذلك. قد تظل الاتصالات غير المشفّرة قابلة للرصد.',
  encryptionRequire: 'دائمًا',
  encryptionRequireDetail: 'يتخطى الأقران الذين لا يدعمون التشفير. قد لا يجد بعض ملفات التورنت أي أقران.',
  encryptionOff: 'إيقاف',
  encryptionOffDetail: 'لا يُشفّر أبدًا. لن يتصل بعض الأقران.',
  encryptionCaption: 'يجعل حركة بيانات التورنت أصعب على مزوّد خدمتك في رصدها.',
  encryptionNote: 'لا يخفي ما تنزّله ولا عنوانك عن الأقران. استخدم VPN لذلك.',
};

export const networkCopy: LooseCopy<typeof EN_networkCopy> = {
  boost: {
    header: 'وضع التعزيز',
    title: 'وضع التعزيز',
    subtitle: 'استخدم Wi-Fi وبيانات الجوال معًا لتنزيلات أسرع.',
    caption: 'يستهلك بطارية أكثر. يتوقف عند بلوغ حدك، وأثناء التجوال، وعند استخدام VPN.',
    limitLabel: 'حد بيانات الجوال',
    noLimit: 'بلا حد',
    limitRange: 'اختر بين 50 MB و1 TB.',
    limitAmountLabel: 'قيمة حد بيانات الجوال',
    limitUnitLabel: (unit: string) => `الوحدة: ${unit}. اضغط للتغيير.`,
    periodLabel: 'احتساب البيانات المستخدمة',
    perDay: 'يوميًا',
    perMonth: 'شهريًا',
    monthStartTitle: 'يبدأ الشهر في',
    monthStartSheetTitle: 'يبدأ الشهر في',
    monthStartSheetBody: 'اليوم الذي تتجدّد فيه باقتك، من 1 إلى 31.',
    monthStartInvalid: 'أدخل عددًا صحيحًا من 1 إلى 31.',
    chargingTitle: 'أثناء الشحن فقط',
    chargingSubtitle: 'يتوقف وضع التعزيز مؤقتًا عندما لا يكون الهاتف قيد الشحن.',
    usedDay: 'المستخدم اليوم',
    usedMonth: 'المستخدم هذا الشهر',
    reset: 'إعادة ضبط العداد',
    disabledVpnOnly: 'لا يمكن تشغيل وضع التعزيز أثناء تفعيل خيار «التنزيل عبر VPN فقط».',
    disabledProxy: 'لا يمكن تشغيل وضع التعزيز أثناء ضبط وكيل.',
    disabledWifiOnly: 'لا يمكن تشغيل وضع التعزيز أثناء تفعيل خيار «Wi-Fi فقط».',
    sheetTitle: 'تشغيل وضع التعزيز؟',
    sheetBody: 'يستهلك وضع التعزيز بيانات الجوال وكثيرًا من البطارية أثناء عمله. يتوقف عند الحد الذي حددته إن وجد، وأثناء التجوال، وعند تفعيل VPN.',
    sheetNote: 'بعض المواقع تعمل عبر اتصال واحد فقط، لذا ستبقى على Wi-Fi.',
    sheetConfirm: 'تشغيل',
    sheetCancel: 'إلغاء',
    stripOn: 'وضع التعزيز مفعّل',
    stripStarting: 'جارٍ بدء وضع التعزيز',
    stripWaiting: 'بانتظار بيانات الجوال',
    stripUnavailable: 'بيانات الجوال غير متاحة',
    stripUnavailableLine: 'شغّل بيانات الجوال لاستخدام وضع التعزيز.',
    stripMobileFailing: 'بيانات الجوال لا تصل إلى الخادم',
    stripMobileFailingLine: 'يستمر Wi-Fi في العمل، ويواصل وضع التعزيز المحاولة.',
    stripPaused: 'تم إيقاف وضع التعزيز مؤقتًا',
    stripLimitDay: (size: string) => `لقد استهلكت حصة اليوم البالغة ${size}. يستمر Wi-Fi في العمل.`,
    stripLimitMonth: (size: string) => `لقد استهلكت حصة الشهر البالغة ${size}. يستمر Wi-Fi في العمل.`,
    stripVpn: 'وضع التعزيز متوقف أثناء تفعيل VPN',
    stripVpnLine: 'يحافظ VPN على إخفاء عنوانك.',
    stripRoaming: 'وضع التعزيز متوقف أثناء التجوال',
    stripHot: 'هاتفك دافئ. سيعود وضع التعزيز عند انخفاض حرارته.',
    stripBatterySaver: 'موفّر البطارية مفعّل.',
    stripCharging: 'يعمل وضع التعزيز أثناء الشحن فقط.',
    stripDataSaver: 'وضع التعزيز متوقف',
    stripDataSaverLine: 'موفّر البيانات مفعّل لجياد.',
    stop: 'إيقاف',
    changeLimit: 'تغيير الحد',
    openSettings: 'فتح الإعدادات',
    onMobileData: 'عبر بيانات الجوال',
    connectionsOnMobile: (n: number) => `${n} عبر بيانات الجوال`,
    oneConnection: 'يعمل هذا الموقع عبر اتصال واحد فقط، لذا سيبقى على Wi-Fi.',
  },
};

export const pageMenuCopy: LooseCopy<typeof EN_pageMenuCopy> = {
  forward: 'تقدّم',
  /** The icon row's Files: opens the found-files list, with the count once something is found. */
  files: (n: number) => (n > 0 ? `الملفات · ${n}` : 'الملفات'),
  /** The icon row's switch for "Blocking on this site", lit while it is on. */
  blockAds: 'حظر الإعلانات',
  reload: 'إعادة التحميل',
  stop: 'إيقاف',
  bookmark: 'إشارة مرجعية',
  share: 'مشاركة',
  desktopSite: 'موقع الحاسوب',
  siteSettings: 'إعدادات الموقع',
  browserSettings: 'إعدادات المتصفح',
  closeBrowser: 'إغلاق المتصفح',
  adsBlocked: 'الحظر مفعّل',
  adsAllowed: 'الحظر متوقف',
  /** "Reload without blocking": this visit only. */
  reloadWithout: 'إعادة التحميل دون حظر',
  reloadWithoutLine: 'عندما تبدو هذه الصفحة معطوبة.',
  reloadWith: 'إعادة التحميل مع الحظر',
  reloadWithLine: 'الحظر متوقف لهذه الزيارة.',
  /** The note at the bottom of an exempt page. */
  visitOff: 'الحظر متوقف لهذه الزيارة',
  visitOn: 'إعادة تشغيله',
  popupsSummary: (mode: 'Ask' | 'Allow' | 'Block') => `النوافذ المنبثقة: ${mode}`,
  blockedHere: (n: number | string) => `تم حظر ${n} هنا`,
};

export const siteSheetCopy: LooseCopy<typeof EN_siteSheetCopy> = {
  title: 'إعدادات الموقع',
  secure: 'اتصال آمن',
  notSecure: 'اتصال غير آمن',
  adsSection: 'الإعلانات والمتعقّبات',
  adsToggle: 'الحظر على هذا الموقع',
  adsOff: 'متوقف. تُحمَّل الإعلانات والمتعقّبات هنا.',
  popupsSection: 'النوافذ المنبثقة وإعادة التوجيه',
  blockedOnPage: (n: number | string) => `تم حظر ${n} في هذه الصفحة`,
  ask: 'اسأل',
  allow: 'السماح',
  block: 'حظر',
  askHint: 'تظهر بطاقة للسؤال قبل فتح أي نافذة منبثقة.',
  allowHint: 'تُفتح النوافذ المنبثقة من هذا الموقع في علامة تبويب جديدة.',
  blockHint: 'لا تُفتح النوافذ المنبثقة من هذا الموقع أبدًا.',
  redirectToggle: 'حظر إعادة التوجيه التلقائي',
  redirectHint: 'يمنع هذا الموقع من نقلك إلى موقع آخر تلقائيًا.',
  redirectBlocked: 'تم حظر إعادة التوجيه',
  redirectChoices: 'عمليات إعادة التوجيه المحظورة',
  redirectUnavailable: 'الفتح مرة أخرى غير متاح',
  redirectFrom: (host: string) => `من ${host}`,
  redirectOpenOnce: 'فتح مرة واحدة',
  redirectApp: 'تطبيق آخر',
  clear: 'مسح بيانات هذا الموقع',
  padlockLabel: 'إعدادات الموقع',
};

export const blockedPageCopy: LooseCopy<typeof EN_blockedPageCopy> = {
  siteTitle: 'أوقف جياد هذا الموقع',
  linkTitle: 'أوقف جياد هذا الرابط',
  /** Lists of trackers: the page is a tracking link on the way somewhere else. */
  trackerBody: (host: string, list: string) => `يمر هذا الرابط عبر ${host} الموجود ضمن ${list}، وهي قائمة بمواقع تتتبّع أنشطتك.`,
  scamBody: (host: string, list: string) => `يوجد ${host} ضمن ${list}، وهي قائمة بمواقع معروفة بالاحتيال والبرمجيات الضارة.`,
  adBody: (host: string, list: string) => `يوجد ${host} ضمن ${list}، وهي قائمة بعناوين الإعلانات والمتعقّبات.`,
  unknownBody: (host: string) => `يوجد ${host} ضمن إحدى قوائم التصفية لديك.`,
  openOnce: 'إذا كنت متأكدًا من أنه آمن، يمكنك فتحه هذه المرة فقط.',
  goBack: 'العودة',
  openAnyway: 'فتح على أي حال',
  couldntStartTitle: 'تعذّر بدء الحظر',
  couldntStartBody: 'تعذّر على جياد تجهيز حظر الإعلانات، لذا لم يفتح هذه الصفحة بدونه.',
  tryAgain: 'حاول مرة أخرى',
};

export const loadErrorCopy: LooseCopy<typeof EN_loadErrorCopy> = {
  notFound: { title: 'تعذّر العثور على هذا الموقع', body: 'تحقق من العنوان بحثًا عن أخطاء إملائية ثم حاول مرة أخرى.' },
  redirectNotFound: { title: 'تعذّر العثور على وجهة هذا الرابط', body: 'أحالك الموقع إلى عنوان غير موجود.' },
  offline: { title: 'لا يوجد اتصال', body: 'تحقق من Wi-Fi أو بيانات الجوال ثم حاول مرة أخرى.' },
  timeout: { title: 'استغرق هذا الموقع وقتًا طويلًا', body: 'قد يكون متوقفًا أو بطيئًا. حاول مرة أخرى بعد قليل.' },
  refused: { title: 'تعذّر الاتصال بهذا الموقع', body: 'لم يقبل الموقع الاتصال. قد يكون متوقفًا.' },
  other: { title: 'تعذّر فتح هذه الصفحة', body: 'حدث شيء منع تحميلها. حاول مرة أخرى.' },
  tryAgain: 'حاول مرة أخرى',
  goBack: 'العودة',
};

export const timeRowsCopy: LooseCopy<typeof EN_timeRowsCopy> = {
  started: 'بدأ',
  finished: 'انتهى',
};

export const customSizeCopy: LooseCopy<typeof EN_customSizeCopy> = {
  button: 'حجم مخصص',
  title: 'حجم مخصص',
  subtitle: 'تظهر دائمًا الملفات ذات الحجم غير المعروف.',
  smallest: 'الأصغر',
  largest: 'الأكبر',
  noMinimum: 'بلا حد أدنى',
  noMaximum: 'بلا حد أقصى',
  clearSmallest: 'مسح الحد الأدنى',
  clearLargest: 'مسح الحد الأقصى',
  smallestUnit: 'وحدة الحد الأدنى',
  largestUnit: 'وحدة الحد الأقصى',
  apply: 'تطبيق',
  cancel: 'إلغاء',
  removeChip: 'إزالة عامل تصفية الحجم',
  errors: {
    bad: 'أدخل رقمًا، مثل 1.5',
    over: 'هذا أكبر من 1024 TB',
    zero: 'يجب أن يكون الحد الأقصى أكبر من 0',
    order: 'يجب أن يكون الحد الأدنى أصغر من الحد الأقصى',
  },
};

export const PLAYLIST_COPY: LooseCopy<typeof EN_PLAYLIST_COPY> = {
  title: 'اختر الفيديوهات',
  reading: 'جارٍ قراءة قائمة التشغيل…',
  readFailedTitle: 'تعذّرت قراءة قائمة التشغيل هذه',
  tryAgain: 'حاول مرة أخرى',
  /** On a finished playlist: runs only the videos that failed again, in the same list. */
  tryAgainFailed: (n: number) => `إعادة المحاولة لـ ${n} فشل`,
  back: 'رجوع',
  picked: (n: number, total: number) => `تم اختيار ${n} من ${total}`,
  showingFirst: (shown: number, total: number) => `عرض أول ${shown} من ${total}`,
  selectAll: 'تحديد الكل',
  clear: 'إلغاء التحديد',
  pickRange: 'اختيار نطاق',
  rangeTitle: 'اختيار نطاق',
  from: 'من',
  to: 'إلى',
  pickThese: 'تحديد هذه',
  rangeHelper: 'يضيف إلى ما تم اختياره بالفعل.',
  rangeError: (total: number) => `استخدم أرقامًا من 1 إلى ${total}، مع جعل «من» أصغر من «إلى».`,
  loadMore: 'تحميل 100 أخرى',
  loadingMore: 'جارٍ التحميل…',
  qualityLabel: 'الجودة للكل',
  qualities: { best: 'الأفضل', '720p': '720p', '480p': '480p', audio: 'صوت فقط' },
  unavailable: 'لا يمكن تنزيله',
  pickAtLeastOne: 'اختر فيديو واحدًا على الأقل',
  download: (n: number) => `تنزيل ${n} ${n === 1 ? 'فيديو' : 'فيديوهات'}`,
  /** One add takes this many videos (the engine keeps the same cap), so a long playlist goes in several adds. */
  addLimit: 500,
  /** Shown under the picks when more than `addLimit` are picked: the first ones go in, the rest wait for another add. */
  capNote: (limit: number, picked: number) =>
    `تتم إضافة أول ${limit.toLocaleString('en-US')} فقط من أصل ${picked.toLocaleString('en-US')} فيديو دفعة واحدة. اختر الباقي مرة أخرى لاحقًا.`,
  starting: 'جارٍ البدء…',
  startFailed: 'تعذّر بدء القائمة. حاول مرة أخرى.',
  /** A queue that is running: `at` is the video being added. */
  adding: (at: number, total: number) => `جارٍ إضافة ${at} من ${total}…`,
  stopAdding: 'إيقاف الإضافة',
  stopping: 'جارٍ الإيقاف…',
  resultsTitle: 'النتائج',
  done: 'تم',
  gone: 'لم تعد هذه القائمة موجودة.',
  results: {
    added: 'تمت الإضافة',
    duplicate: 'موجود بالفعل في جياد',
    timeout: 'استغرق وقتًا طويلًا',
    no_space: 'لم يُضَف: المساحة ممتلئة',
    stopped: 'لم يُضَف: توقفت أنت',
    /** An entry that never ran because the list stopped itself. The queue card's line is `signInCopy.queueListStoppedLine`. */
    listStopped: 'توقفت القائمة',
    waiting: 'بانتظار',
    reading: 'جارٍ القراءة…',
    adding: 'جارٍ الإضافة…',
  },
  /**
   * The line on Transfers and the top of the result list once a queue has ended. `added` is only what this queue added;
   * `already` is what was in Maglev before, said apart so adding the same list again never reads as new downloads.
   */
  summary: {
    done: (added: number, total: number, notAdded: number, already = 0) =>
      `تمت إضافة ${added} من ${total}.${already > 0 ? ` يوجد ${already} بالفعل في جياد.` : ''}${notAdded > 0 ? ` تعذّر تنزيل ${notAdded}.` : ''}`,
    full: (added: number, total: number, already = 0) =>
      `المساحة ممتلئة. تمت إضافة ${added} من ${total}.${already > 0 ? ` يوجد ${already} بالفعل في جياد.` : ''}`,
    stopped: (added: number, total: number, already = 0) =>
      `تم الإيقاف. تمت إضافة ${added} من ${total}.${already > 0 ? ` يوجد ${already} بالفعل في جياد.` : ''}`,
  },
  showDetails: 'عرض التفاصيل',
  dismiss: 'إخفاء',
  openJob: 'فتح',
  jobWaiting: 'بانتظار البدء…',
  jobReading: 'جارٍ قراءة الفيديو…',
  jobAdding: 'جارٍ الإضافة إلى جياد',
  jobFailedTitle: 'تعذّرت إضافة الفيديو',
  /** On a job's banner while it waits, reads or adds: stops it. */
  cancelJob: 'إلغاء',
};

const PLAYLIST_SONGS_COPY: LooseCopy<typeof EN_PLAYLIST_COPY> = {
  ...PLAYLIST_COPY,
  title: 'اختر الأغاني',
  reading: 'جارٍ قراءة القائمة…',
  readFailedTitle: 'تعذّرت قراءة هذه القائمة',
  pickAtLeastOne: 'اختر أغنية واحدة على الأقل',
  download: (n: number) => `تنزيل ${n} ${n === 1 ? 'أغنية' : 'أغاني'}`,
  capNote: (limit: number, picked: number) =>
    `تتم إضافة أول ${limit.toLocaleString('en-US')} فقط من أصل ${picked.toLocaleString('en-US')} أغنية دفعة واحدة. اختر الباقي مرة أخرى لاحقًا.`,
};

export function playlistCopy(music: boolean): LooseCopy<ReturnType<typeof EN_playlistCopy>> {
  return music ? PLAYLIST_SONGS_COPY : PLAYLIST_COPY;
}
