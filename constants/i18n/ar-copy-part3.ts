import { sizeLabel } from '../format.ts';
import type { LooseCopy } from './index.ts';
import { empty } from './ar-copy-part1.ts';
import { snapchatCopy } from './ar-copy-part2.ts';
import type {
  signInCopy as EN_signInCopy,
  videoReadErrorTitle as EN_videoReadErrorTitle,
  RELINK as EN_RELINK,
  videoSitesCopy as EN_videoSitesCopy,
  longerFileCopy as EN_longerFileCopy,
  existingFilesCopy as EN_existingFilesCopy,
  audioCopy as EN_audioCopy,
  notificationsCopy as EN_notificationsCopy,
  notificationPreviewCopy as EN_notificationPreviewCopy,
  feedsTabOffCopy as EN_feedsTabOffCopy,
  queueCopy as EN_queueCopy,
  transfersMenuCopy as EN_transfersMenuCopy,
  refreshCopy as EN_refreshCopy,
  filesMissingCopy as EN_filesMissingCopy,
  copiedCopy as EN_copiedCopy,
  recognisedCopy as EN_recognisedCopy,
  torrentLinkCopy as EN_torrentLinkCopy,
  existingFile as EN_existingFile,
  messageBarCopy as EN_messageBarCopy,
  workRowCopy as EN_workRowCopy,
  folderViewCopy as EN_folderViewCopy,
  connectionTest as EN_connectionTest,
} from '../copy.ts';

const toName = (s: string | number) => String(s);

export const signInCopy: LooseCopy<typeof EN_signInCopy> = {
  needsTitle: 'هذا الفيديو يحتاج إلى حسابك',
  needsTitleShort: 'يحتاج إلى حسابك',
  needsBody: (site: string) => `${site} لا يعرض هذا الفيديو إلا للمسجّلين الدخول.`,
  signInTo: (site: string) => `تسجيل الدخول إلى ${site}`,
  signInToCaption: 'يفتح متصفح جياد. عُد إلى هنا عندما تنتهي.',
  tryWithAccount: 'حاول مجدداً باستخدام حسابي',
  signedInTo: (site: string) => `تم تسجيل الدخول إلى ${site}`,
  anotherAccount: 'تسجيل الدخول بحساب آخر',
  otherWays: 'استخدام ملف الكوكيز (cookies)',
  otherWaysCaption: 'للمواقع التي لا تسمح بتسجيل الدخول هنا',
  askNextTime: (site: string) => `هل تريد استخدام حسابك على ${site} تلقائياً في المرة القادمة؟`,
  yes: 'نعم',
  no: 'لا',
  ytRisk: 'استخدام حسابك لتنزيلات كثيرة قد يعرّضه للتقييد أو الحظر من YouTube.',
  optionsRow: 'حسابك',
  optionsDontUse: 'عدم الاستخدام',
  optionsUse: 'استخدام حسابي',
  checkingAgain: 'جارٍ فحص الفيديو مرة أخرى…',
  tabBar: 'هل سجّلت الدخول؟ العودة إلى الفيديو',
  tabNotPrivate: 'هذا التبويب ليس خاصاً، لذا يبقى تسجيل دخولك محفوظاً. أما التبويبات الخاصة فتبقى خاصة.',
  privateSignInTitle: 'التصفح الخاص مفعّل',
  privateSignInBody: 'في هذا الهاتف، لا يستمر تسجيل الدخول إلا حتى تغادر المتصفح.',
  openSettings: 'فتح الإعدادات',
  close: 'إغلاق',
  tryAgain: 'حاول مرة أخرى',
  openCookiesFile: 'فتح ملف الكوكيز (cookies)',
  queueUseAccount: (n: number) => `استخدام حسابي لهذه الفيديوهات (${n})`,
  queueNextTime: (site: string) => `استخدامه أيضاً على ${site} في المرة القادمة`,
  queueTryWithAccount: 'تجربة هذه باستخدام حسابي',
  queueListStopped: 'توقفت القائمة',
  queueListStoppedLine: (reason: string) => `توقفت القائمة. ${reason}`,
  queueNeedAccount: (n: number) => `${n} تحتاج إلى حسابك`,
  queueRetryFailed: 'تعذّر تشغيل هذه مرة أخرى.',
  queueStopAccount: 'إيقاف استخدام حسابي',
  /** Why a queue stopped itself, by the code that stopped it (`VideoQueue.listStoppedBy`). */
  listStoppedReasons: {
    SITE_RATE_LIMITED: 'YouTube يقيّد حسابك لمدة تصل إلى ساعة.',
    SIGN_IN_PRIVATE: 'التصفح الخاص مفعّل.',
    SIGN_IN_FILE_UNREADABLE: 'أعد استيراد ملف الكوكيز خاصتك.',
    SIGN_IN_BROWSER_UNSUPPORTED: 'لا يستطيع متصفح جياد مشاركة تسجيل الدخول في هذا الهاتف.',
  },
  listStoppedRateLimited: (site?: string | null) =>
    site && site !== 'youtube.com'
      ? `${site} يقيّد حسابك أو اتصالك حالياً.`
      : 'YouTube يقيّد حسابك لمدة تصل إلى ساعة.',
  listStoppedNotSignedIn: (site: string) => `جياد غير مسجّل الدخول إلى ${site}.`,
  settingsRow: 'المواقع التي تستخدم حسابك',
  settingsRowNone: 'لا شيء بعد',
  settingsRowMore: (site: string, n: number) => `${site} و${n} أخرى`,
  pageIntro:
    'يُستخدم فقط عند حاجة الفيديو إليه، ولذلك الموقع وحده. يحصل المنزّل على نسخة من تسجيل دخولك، وتُحذف بعد ذلك.',
  /** The status word of a site's row (`SignInStatusWord`). */
  status: {
    signedIn: 'تم تسجيل الدخول',
    notSignedIn: 'لم يتم تسجيل الدخول',
    signedInHere: 'مسجّل الدخول هنا',
    notSignedInYet: 'لم تسجّل الدخول بعد',
    file: 'يستخدم ملف الكوكيز خاصتك',
    private: 'أوقف التصفح الخاص لاستخدامه',
  },
  addSite: 'إضافة موقع',
  siteField: 'الموقع',
  add: 'إضافة',
  siteBad: 'هذا ليس موقعاً يمكن لجياد استخدام حسابك عليه. جرّب شيئاً مثل youtube.com.',
  stopUsing: 'إيقاف استخدام حسابي',
  removeTitle: (site: string) => `إيقاف استخدام حسابك على ${site}؟`,
  removeKeep: 'البقاء مسجّلاً',
  removeSignOut: 'تسجيل الخروج أيضاً',
  /** Screen readers hear what each short button does to the account. */
  removeKeepLabel: 'إيقاف استخدام حسابك مع البقاء مسجّل الدخول',
  removeSignOutLabel: 'إيقاف استخدام حسابك وتسجيل الخروج',
  cancel: 'إلغاء',
  removeSignOutCaption: (site: string) => `سيسجّل خروجك أيضاً من ${site} في متصفح جياد.`,
  removeSignOutCaptionGoogle: 'سيسجّل خروجك أيضاً من YouTube وGoogle (بما في ذلك Gmail) في متصفح جياد.',
  otherIntro:
    'إذا كان موقع لا يسمح لك بتسجيل الدخول في متصفح جياد، يمكنك نقل تسجيل دخولك من جهاز كمبيوتر عبر ملف كوكيز (cookies).',
  otherStep1: 'على جهاز كمبيوتر، سجّل الدخول إلى الموقع باستخدام Chrome أو Firefox.',
  otherStep2: 'استخدم إضافة للمتصفح تحفظ ملف "cookies.txt".',
  otherStep3: 'أرسل الملف إلى هاتفك ثم اضغط "استيراد" هنا.',
  importRow: 'استيراد ملف كوكيز',
  importCaption: 'يحتفظ به جياد مشفّراً على هذا الهاتف ولا ينسخه احتياطياً أبداً.',
  fileRow: 'ملف الكوكيز',
  /** `list` is up to three sites joined with commas and "and", then "and {n} more"; `date` is the short date (2 Dec). */
  fileCovers: (list: string, date: string) => `يغطي ${list}. استُورد في ${date}.`,
  fileUnreadable: 'أعد استيراد ملف الكوكيز خاصتك',
  imported: (n: number) => `تم استيراد الكوكيز لـ ${n} ${n === 1 ? 'موقع' : 'مواقع'}.`,
  /** The inline line under Import, by the code Kotlin answered. */
  importErrors: {
    COOKIES_FILE_UNREADABLE: 'تعذّر على جياد فتح هذا الملف.',
    COOKIES_FILE_TOO_BIG: 'هذا الملف كبير جداً ليكون ملف كوكيز.',
    COOKIES_FILE_JSON: 'هذا ملف كوكيز بصيغة JSON. صدّره بدلاً من ذلك بصيغة cookies.txt (تنسيق Netscape).',
    COOKIES_FILE_NOT_NETSCAPE: 'هذا ليس ملف cookies.txt. صدّره بتنسيق Netscape.',
    COOKIES_FILE_EMPTY: 'لا يحتوي هذا الملف على كوكيز يستطيع جياد استخدامها. قد تكون انتهت صلاحيتها.',
    /** The engine could not save a good file just now, or answered a code this screen doesn't know. */
    SAVE_FAILED: 'تعذّر على جياد حفظه الآن. حاول مرة أخرى.',
  },
  replace: 'استبدال',
  removeFile: 'إزالة',
  ytRotation:
    'بالنسبة لـ YouTube، صدّر الملف من نافذة تصفح خاص: سجّل الدخول، ثم افتح youtube.com/robots.txt في التبويب نفسه، ثم صدّر وأغلق النافذة. وإلا فسيُسجّل YouTube خروج النسخة.',
  privateOffTitle: 'إيقاف التصفح الخاص؟',
  privateOffBody:
    'سيؤدي هذا إلى تسجيل خروجك من جميع المواقع في متصفح جياد.',
  privateOffYes: 'إيقاف',
  privateOffNo: 'إبقاؤه مفعّلاً',
  /** A title by code, for the screens (the card's shorter ones are `quickShareCopy.video.errorTitles`). */
  titles: {
    SITE_NEEDS_LOGIN: 'هذا الفيديو يحتاج إلى حسابك',
    SITE_SIGN_IN_REFUSED: 'حسابك لا يستطيع مشاهدة هذا',
    SITE_BLOCKED_WITH_SIGN_IN: 'قام YouTube بحظره',
    SITE_RATE_LIMITED: 'فيديوهات كثيرة جداً الآن',
    SIGN_IN_PRIVATE: 'التصفح الخاص مفعّل',
    SIGN_IN_BROWSER_UNSUPPORTED: 'تعذّر استخدام متصفح جياد',
    SIGN_IN_MISSING: 'هذا الفيديو يحتاج إلى حسابك',
    SIGN_IN_FILE_UNREADABLE: 'أعد استيراد ملف الكوكيز خاصتك',
    SIGN_IN_UNAVAILABLE: 'تعذّر استخدام حسابك',
  },
  notInCookiesFile: 'غير موجود في ملف الكوكيز خاصتك',
};

export function videoReadErrorTitle(code: string | null | undefined, post = false): string {
  switch (code) {
    case 'NETWORK':
      return 'أنت غير متصل بالإنترنت';
    case 'READ_TIMEOUT':
      return 'استغرق الموقع وقتاً طويلاً';
    case 'SITE_UNAVAILABLE':
      return 'هذا الفيديو غير متاح';
    case 'SITE_NEEDS_LOGIN':
      return signInCopy.needsTitle;
    case 'SITE_SIGN_IN_REFUSED':
    case 'SITE_BLOCKED_WITH_SIGN_IN':
    case 'SITE_RATE_LIMITED':
    case 'SIGN_IN_PRIVATE':
    case 'SIGN_IN_BROWSER_UNSUPPORTED':
    case 'SIGN_IN_FILE_UNREADABLE':
    case 'SIGN_IN_UNAVAILABLE':
      return signInCopy.titles[code];
    case 'SIGN_IN_MISSING':
      return signInCopy.needsTitle;
    case 'SITE_PROTECTED':
      return 'لا يستطيع جياد حفظ هذا الفيديو';
    case 'SITE_UPCOMING':
    case 'STREAM_LIVE':
      return 'هذا الفيديو غير جاهز بعد';
    case 'SITE_NO_VIDEO':
      return 'لا يوجد فيديو هنا';
    case 'SITE_SNAPCHAT_DOWN':
      return snapchatCopy.downTitle;
    case 'SITE_SNAPCHAT_STORY':
      return snapchatCopy.storyTitle;
    case 'SITE_NO_FORMAT':
    case 'SITE_STREAM_ONLY':
    case 'SITE_NOT_SUPPORTED':
      return 'لا يستطيع جياد حفظ هذا بعد';
    case 'VIDEO_SITES_OUTDATED':
    case 'OUTDATED':
      return 'دعم الفيديو يحتاج إلى تحديث';
    case 'VIDEO_SITES_UNAVAILABLE':
      return 'مواقع الفيديو غير متاحة';
    case 'SITE_JS_ENGINE_FAILED':
      return 'تعذّرت قراءة YouTube على هذا الهاتف';
    case 'SITE_BLOCKS_READER':
      return 'هذا الموقع يحظر جياد';
    case 'LAN_ADDRESS':
      return empty.addDownload.badLink.title;
    default:
      // A photo post is not a video: the general title names the post instead.
      return post ? 'تعذّرت قراءة هذا المنشور' : 'تعذّرت قراءة هذا الفيديو';
  }
}

export const RELINK: LooseCopy<typeof EN_RELINK> = {
  rowTitle: 'الرابط',
  change: 'تغيير',
  copy: 'نسخ',
  slowHint: 'هل هو بطيء؟ جرّب رابطاً آخر.',
  sheetTitle: 'تغيير الرابط',
  pausedWhile: 'متوقف مؤقتاً أثناء تغيير الرابط',
  currentLink: 'الرابط الحالي',
  copyLink: 'نسخ الرابط',
  newLink: 'رابط جديد',
  checking: 'جارٍ فحص الرابط…',
  use: 'استخدام هذا الرابط',
  openSettings: 'فتح الإعدادات',
  fromPage: 'ابحث عنه في الصفحة',
  fieldLabel: 'الصق رابطاً جديداً للملف نفسه',
  pasteLabel: 'لصق',
  notALink: 'هذا ليس رابطاً.',
  clipboardEmpty: 'الحافظة فارغة.',
  /** The browser's banner while it waits: a short title beside Cancel, and the download's name in the line under it. */
  waitingTitle: 'اضغط على الملف الذي تريده',
  waitingBody: (name: string) => `سيستخدم جياد رابطه لـ ${name}.`,
  /** Short enough to sit beside Cancel; screen readers hear the whole sentence (useForThisLabel). */
  useForThis: 'استخدام هذا الرابط',
  useForThisLabel: 'استخدام هذا الرابط لهذا التنزيل',
  heldWifi: 'ينتظر حتى تسمح خاصية التنزيل عبر Wi-Fi فقط.',
  heldOffline: 'ينتظر حتى تعود إلى الاتصال بالإنترنت.',
  heldVpn: 'ينتظر حتى تسمح خاصية التنزيل عبر VPN فقط.',
  updated: 'تم تحديث الرابط.',
  /** A pasted link the site refused, after the download's own page gave a fresh one. */
  refusedReadPage: 'تم رفض هذا الرابط. وتم جلب رابط جديد من الصفحة بدلاً منه.',
  keepOld: 'الاحتفاظ بالرابط القديم',
  startOver: 'البدء من جديد بهذا الرابط',
  choiceBody: 'احتفظ بالرابط القديم، أو ابدأ من جديد من 0 باستخدام هذا الرابط. البدء من جديد يحذف ما تم تنزيله حتى الآن.',
  differentFile: 'هذا الرابط لملف مختلف.',
  failed: 'تعذّر استخدام هذا الرابط.',
  blocked: 'لا يستطيع جياد فحص الرابط أثناء حظر التنزيلات بفعل إعداد Wi-Fi فقط أو VPN. حاول مرة أخرى عبر Wi-Fi، أو غيّر الإعداد من الإعدادات.',
};

export const videoSitesCopy: LooseCopy<typeof EN_videoSitesCopy> = {
  shareAction: {
    label: 'عند مشاركة رابط',
    card: 'إظهار البطاقة',
    download: 'التنزيل مباشرة',
    captionCard: 'اختر الجودة أو اضغط "تنزيل".',
    captionDownload: 'يستخدم الإعدادات أدناه. قوائم التشغيل تفتح البطاقة دائماً.',
    captionAsk: 'جودة الفيديو مضبوطة على "اسأل في كل مرة"، لذا تفتح البطاقة دائماً.',
    captionNoNotifications: 'تفتح البطاقة دائماً حتى يتم تفعيل الإشعارات.',
    turnOnNotifications: 'تفعيل الإشعارات',
  },
  embedInVideo: {
    title: 'حفظ الإضافات داخل الفيديو',
    caption: 'الغلاف والفصول والترجمات.',
  },
  playlist: {
    folders: 'قوائم التشغيل تحصل على مجلد خاص بها',
    foldersSubtitle: 'والألبومات أيضاً.',
    numbering: 'ترقيم الملفات حسب ترتيب قائمة التشغيل',
    numberingSubtitle: 'مثال: 01 - العنوان',
  },
};

export const longerFileCopy: LooseCopy<typeof EN_longerFileCopy> = {
  title: 'يوجد بالفعل ملف يحمل الاسم نفسه وهو أكبر من هذا الملف.',
  body: 'لم يمسّه جياد حتى لا يُفقد منه شيء. اختر مجلداً مختلفاً لهذا التنزيل.',
};

export const existingFilesCopy: LooseCopy<typeof EN_existingFilesCopy> = {
  // The card's lead for the first minute after files that were already there were counted.
  readyLead: (ready: number, toGo: number) => `${ready} جاهز · ${toGo} متبقٍ`,
  filesHere: {
    title: (n: number) => (n === 1 ? 'ملف واحد موجود بالفعل هنا' : `${n} ملفات موجودة بالفعل هنا`),
    // Both sentences stay true whoever saved the files: nothing differing is ever changed without asking.
    detailsContinue: 'حفظتها تطبيق آخر. سيطلب منك Android فتح هذا المجلد لـ جياد. لا تُغيَّر الملفات المختلفة أبداً دون سؤالك.',
    detailsNoAccess: 'حفظتها تطبيق آخر، لذا لا يستطيع جياد فتحها. اختيار مجلد جديد يُبقيها كما هي.',
    // The picker gave a folder that doesn't hold the torrent's folder: it opens again, and this says which to pick.
    pickFolder: (name: string) => `اختر ${name}.`,
    // Continue couldn't start the copy at all.
    failed: 'تعذّر بدء فحص هذه الملفات. حاول مرة أخرى.',
  },
  differ: {
    title: (n: number) => (n === 1 ? 'ملف واحد مختلف' : `${n} ملفات مختلفة`),
    more: (n: number) => `و${n} أخرى`,
    // Another app made the file again while Maglev swapped its copy in, so Maglev's copy was saved under a new name.
    keptAside: (names: string) => `حُفظت نسخة جياد باسم ${names}`,
  },
  cantUse: {
    title: 'تعذّر استخدام هذه الملفات',
    space: (more: string) => `المساحة غير كافية · ${more} أخرى`,
    access: 'لا يمكن الوصول إلى هذا المجلد',
    removed: 'تمت إزالة مساحة التخزين',
  },
  buttons: {
    continue: 'متابعة',
    newFolder: 'مجلد جديد',
    notNow: 'ليس الآن',
    skip: 'تخطّيها',
    replace: 'استبدال',
    keep: 'الاحتفاظ بالملف',
    again: 'التنزيل مرة أخرى',
    startOver: 'البدء من جديد',
  },
  checking: {
    title: 'فحص الملفات',
    bar: (done: string, total: string) => `تم فحص ${done} من ${total}`,
    notHere: (n: number) => (n === 1 ? 'ملف واحد' : `${n} ملفات`),
    ready: 'جاهز',
    different: 'مختلف',
    checking: 'جارٍ الفحص',
    waiting: 'في الانتظار',
    toDownload: 'غير موجود هنا',
    cancel: 'إلغاء',
  },
};

export const audioCopy: LooseCopy<typeof EN_audioCopy> = {
  qualityLabel: 'جودة الصوت',
  qualityCaption: 'أو الأقرب إليه مما هو أقل منه.',
  qualities: {
    best: 'الأفضل',
    '160': 'حتى 160 كيلوبت/ث',
    '128': 'حتى 128 كيلوبت/ث',
    '96': 'حتى 96 كيلوبت/ث',
    '64': 'حتى 64 كيلوبت/ث',
    smallest: 'الأصغر حجماً',
  },
  formatLabel: 'تنسيق الصوت',
  formatCaption: 'الخيار "الأصلي" يحتفظ بملف الموقع. أما M4A وMP3 فيعملان في كل مكان.',
  formats: { best: 'أفضل جودة', original: 'الأصلي', opus: 'Opus', m4a: 'M4A', mp3: 'MP3' },
  mp3Label: 'معدل بت MP3',
  mp3Caption: 'فوق معدل المصدر، يصبح الملف أكبر حجماً لا أفضل جودة.',
  lyricsLabel: 'كلمات الأغنية',
  lyricsCaption: 'يحفظ كلمات الأغنية معها.',
  /** The second line under the Lyrics toggle: exactly what leaves the phone (see LyricsStaging.kt). */
  lyricsSent: 'إذا لم تتوفر الكلمات في الموقع أو كان بطيئاً، يبحث عنها عبر الإنترنت بالعنوان والفنان والألبوم والمدة. غير متاح للفيديوهات الخاصة.',
  mp3Rates: { variable: 'متغيّر', '320': '320 كيلوبت/ث', '256': '256 كيلوبت/ث', '192': '192 كيلوبت/ث', '128': '128 كيلوبت/ث', '96': '96 كيلوبت/ث' },
  /** Download options: the section titles above the ladder, the format chips and the MP3 chips. */
  soundQuality: 'جودة الصوت',
  format: 'التنسيق',
  mp3Bitrate: 'معدل بت MP3',
  /** The lead of a Transfers row while the sound is being converted. */
  makingMp3: 'جارٍ إنشاء ملف MP3…',
  makingOpus: 'جارٍ إنشاء ملف Opus…',
  /** The MP3 is set above what the site's sound has, so it only gets bigger. */
  mp3Above: (kbps: number) => `أعلى من المصدر (${kbps} كيلوبت/ث): أكبر حجماً لا أفضل جودة`,
};

export const notificationsCopy: LooseCopy<typeof EN_notificationsCopy> = {
  downloadsTitle: 'كيف تظهر التنزيلات في الإشعارات',
  summaryTitle: 'ملخص واحد',
  summaryBody: 'إشعار واحد وشريط واحد لكل شيء.',
  eachTitle: 'إشعار لكل تنزيل',
  eachBody: 'لكل تنزيل شريطه الخاص مع إيقاف مؤقت وإلغاء. حتى 5 تنزيلات.',
  bigTitle: 'إشعار خاص للتنزيلات الكبيرة',
  bigBody: 'التنزيلات التي تزيد على 1 GB تحصل على إشعار خاص بها.',
  followTitle: 'الإظهار في الإشعارات',
  followBody: 'يحصل على إشعار خاص به حتى ينتهي.',
  stopTitle: 'إيقاف جياد',
  stopBody: 'يوقف جميع التنزيلات ويغلق جياد.',
  stopConfirmTitle: 'إيقاف جياد؟',
  stopConfirmBody: 'تبقى التنزيلات متوقفة حتى تفتح جياد مرة أخرى.',
  stopConfirmAction: 'إيقاف',
  stopFailed: 'تعذّر إيقاف جياد. حاول مرة أخرى.',
  stopRetry: 'حاول مرة أخرى',
};

export const notificationPreviewCopy: LooseCopy<typeof EN_notificationPreviewCopy> = {
  summaryTitle: '4 قيد التنزيل · 12.4 MB/s · متبقٍ نحو 4 دقائق',
  bigSummaryTitle: '2 قيد التنزيل · 9.1 MB/s · متبقٍ نحو 3 دقائق',
  files: [
    { file: 'فيديو العطلة.mp4', pct: 72, text: '72% · 5.2 MB/s' },
    { file: 'ألبوم.zip', pct: 41, text: '41% · 3.9 MB/s' },
    { file: 'Linux.iso', pct: 18, text: '18% · 3.3 MB/s' },
    { file: 'بودكاست.mp3', pct: 9, text: '9% · 1.2 MB/s' },
  ],
  pauseAll: 'إيقاف الكل مؤقتاً',
  stopMaglev: 'إيقاف جياد',
  previewLabel: 'كيف يظهر في إشعاراتك',
  pause: 'إيقاف مؤقت',
  cancel: 'إلغاء',
  appName: 'جياد',
  spokenSummary: 'يعرض إشعار واحد كل ما يجري تنزيله.',
  spokenSummaryBig: 'يعرض إشعار واحد كل ما يجري تنزيله، وتحصل التنزيلات الكبيرة على إشعار خاص بها.',
  spokenEach: 'يحصل كل تنزيل على إشعار خاص به مع شريط تقدم خاص.',
};

export const feedsTabOffCopy: LooseCopy<typeof EN_feedsTabOffCopy> = {
  title: 'تبويب الخلاصات متوقف',
  body: 'أظهر تبويب الخلاصات لرؤية خلاصاتك وإضافة خلاصات جديدة.',
  show: 'إظهار تبويب الخلاصات',
  notNow: 'ليس الآن',
};

export const queueCopy: LooseCopy<typeof EN_queueCopy> = {
  addToQueue: 'إضافة إلى قائمة الانتظار',
  added: 'تمت الإضافة إلى قائمة الانتظار',
  view: 'عرض',
  /** The row's own status line, the same words as the group header above it. */
  rowStatus: 'لم يبدأ',
  groupTitle: (n: number) => `لم يبدأ · ${n}`,
  startAll: 'بدء الكل',
  startAllLabel: (n: number) => (n === 1 ? 'بدء التنزيل الوحيد الذي لم يبدأ' : `بدء جميع التنزيلات غير المبدوءة (${n})`),
  /** Said when Start all could not start any row. */
  startAllFailed: 'تعذّر بدء هذه التنزيلات. حاول مرة أخرى.',
  /** Said when Start all left some rows: `held` ones wait for free space and start by themselves once there is room. */
  startAllPartly: (started: number, held: number, failed: number) =>
    [started > 0 ? `بدأ ${started}.` : '', held > 0 ? `${held} ${held === 1 ? 'ينتظر' : 'تنتظر'} توفر مساحة فارغة.` : '', failed > 0 ? `تعذّر بدء ${failed}.` : ''].filter(Boolean).join(' '),
};

export const transfersMenuCopy: LooseCopy<typeof EN_transfersMenuCopy> = {
  title: 'المزيد',
  pauseAll: 'إيقاف الكل مؤقتاً',
  pauseAllBody: 'يوقف كل تنزيل جارٍ مؤقتاً.',
  resumeAll: 'متابعة الكل',
  resumeAllBody: 'يستأنف كل تنزيل متوقف مؤقتاً.',
  select: 'تحديد…',
  selectBody: 'اختر عدة تنزيلات لإيقافها مؤقتاً أو استئنافها أو إزالتها.',
  clearFinished: 'مسح المكتملة…',
  clearFinishedBody: 'يزيل التنزيلات المكتملة من القائمة.',
  clearFinishedNone: 'لا توجد تنزيلات مكتملة بعد.',
  /** Beside Clear finished on the Done filter. */
  finishedCount: (n: number) => `${n} مكتملة`,
  openFolder: 'فتح مجلد التنزيلات',
  openFolderBody: 'يعرض تنزيلاتك في تطبيق الملفات.',
  openFolderFailed: 'تعذّر فتح مجلد التنزيلات. افتح تطبيق الملفات وابحث في مجلد التنزيلات (Downloads).',
  /** Shown while a message on the message bar is hidden: puts every hidden one back. */
  showHidden: (n: number) => `إظهار الرسائل المخفية (${n})`,
  showHiddenBody: 'يعيد الرسائل التي أخفيتها إلى الشريط.',
};

export const refreshCopy: LooseCopy<typeof EN_refreshCopy> = {
  pull: 'اسحب للتحديث',
  release: 'أفلت للتحديث',
  checking: 'جارٍ الفحص',
  accessibilityAction: 'تحديث',
  /** Spoken by the screen reader when a refresh starts and when it has finished. */
  refreshing: 'جارٍ التحديث',
  refreshed: 'تم التحديث',
  failed: 'تعذّر التحديث. حاول مرة أخرى.',
};

export const filesMissingCopy: LooseCopy<typeof EN_filesMissingCopy> = {
  /** The card's status line. A count of 0 means the engine hasn't counted yet. */
  lead: (n: number): string => (n === 1 ? 'ملف واحد مفقود' : n > 1 ? `${n} ملفات مفقودة` : 'ملفات مفقودة'),
  /** The card's button: it opens the torrent's page, where the choice (download them again, or pick a folder) is. */
  action: 'إصلاح الملفات',
  /** Under Fix problems → Recheck files, while files are missing: a recheck downloads them again. */
  recheckHint: 'ستُعاد تنزيل الملفات المفقودة',
};

export const copiedCopy: LooseCopy<typeof EN_copiedCopy> = {
  link: 'تم نسخ الرابط',
  code: (word: string) => `تم نسخ ${word}`,
};

export const recognisedCopy: LooseCopy<typeof EN_recognisedCopy> = {
  line: (what: string) => `تم التعرف على: ${what}`,
  /** A video page: "YouTube video". Posts and songs are named by the site's own word. */
  video: (site: string) => `فيديو ${site}`,
  post: (site: string) => `منشور ${site}`,
  song: (site: string) => `أغنية ${site}`,
  /** A cloud share link Maglev downloads as a file: "Google Drive file", "MediaFire folder". */
  share: (site: string, folder: boolean) => `${folder ? 'مجلد' : 'ملف'} ${site}`,
  songs: (site: string) => `ألبوم أو قائمة تشغيل ${site}`,
  /** A music site's artist page, which lists the artist's songs. */
  artist: (site: string) => `فنان ${site}`,
  /** A music site's featured page, a playlist the site curates. */
  featured: (site: string) => `قائمة تشغيل ${site}`,
  /** Any other address. */
  other: (host: string) => `رابط إلى ${host}`,
};

export const torrentLinkCopy: LooseCopy<typeof EN_torrentLinkCopy> = {
  opening: 'جارٍ فتح التورنت…',
  saveFile: 'حفظ ملف .torrent',
  saved: 'تم حفظ ملف .torrent في التنزيلات.',
  alreadySaved: 'ملف .torrent هذا موجود بالفعل في التنزيلات.',
  saveFailed: 'تعذّر حفظ ملف .torrent.',
};

export const existingFile: LooseCopy<typeof EN_existingFile> = {
  /** The card's status line, and its one button. */
  status: 'موجود بالفعل · اختر',
  choose: 'اختر',
  /** Keep file on a file Maglev can't open adds nothing to Transfers; this says so. */
  keptNotice: 'تم الاحتفاظ بالملف الموجود بالفعل.',
  failed: 'تعذّر ذلك. حاول مرة أخرى.',
  notNow: 'ليس الآن',
  finished: {
    titleChecked: 'تم تنزيله بالفعل',
    titleUnchecked: 'الاسم نفسه موجود بالفعل هنا',
    keep: 'الاحتفاظ بالملف',
    again: 'التنزيل مرة أخرى',
    /** What the check found, in the closed Details row. */
    detailsLink: 'الحجم نفسه للرابط، وعينات منه متطابقة. التنزيل مرة أخرى يحفظ نسخة باسم جديد.',
    detailsVideo: 'المدة وحجم الصورة نفسها لهذا الفيديو. التنزيل مرة أخرى يحفظ نسخة باسم جديد.',
    detailsOther: 'حفظه تطبيق آخر، لذا لا يستطيع جياد فحصه. التنزيل مرة أخرى يحفظ نسخة باسم جديد.',
    detailsOwn: 'تعذّر على جياد فحصه. التنزيل مرة أخرى يحفظ نسخة باسم جديد.',
  },
  part: {
    title: 'جزء موجود بالفعل هنا',
    continue: 'متابعة',
    startOver: 'البدء من جديد',
    picture: 'الصورة',
    sound: 'الصوت',
    whole: 'تم تنزيله',
    /** A stream track counts whole parts, not bytes. */
    parts: (done: number, total: number) => `${done} من ${total} ${total === 1 ? 'جزء' : 'أجزاء'}`,
    details: 'حفظ جياد هذا الجزء سابقاً. البدء من جديد يحذفه وينزّله من جديد.',
    // Another downloader's shorter file of the same name: Continue takes it over once the folder is allowed.
    detailsOther: 'حفظه تطبيق آخر. سيطلب منك Android فتح هذا المجلد لـ جياد. البدء من جديد يحفظ نسخة باسم جديد.',
  },
  details: 'التفاصيل',
  percent: (n: number) => `${n}%`,
  height: (h: number) => `${h}p`,
};

export const messageBarCopy: LooseCopy<typeof EN_messageBarCopy> = {
  notices: {
    /** After a swipe hid one message: its Undo brings back only that one. */
    hidden: 'تم إخفاء الرسالة.',
    /** Once, for someone who had blocked the old Problems channel: where those notices went. */
    needsYou: 'الفيديوهات والروابط التي تعذّرت إضافتها ترسل الآن إشعاراً.',
    undoFailed: 'تعذّرت إزالة الروابط التي أضفتها. حاول مرة أخرى.',
    /** Undo was tapped after the batch's window ended (or on a list that can't be undone): nothing to try again. */
    undoEnded: 'انتهت مهلة التراجع. تبقى الروابط التي أضفتها.',
    /** A batch or playlist where everything went in: the one toast it gets. */
    added: (n: number, batch: boolean) => {
      const noun = batch ? 'روابط' : 'فيديوهات';
      return n === 1 ? `تمت إضافة ${batch ? 'رابط' : 'فيديو'} واحد.` : `تمت إضافة جميع ${noun} (${n}).`;
    },
  },
  undo: 'تراجع',
  tryAgain: 'حاول مرة أخرى',
  openSettings: 'فتح الإعدادات',
  /** A batch's or playlist's line while it is being added (the folded bar's words when it leads). One link has no count. */
  adding: (done: number, total: number, noun: 'links' | 'videos' | null) =>
    total === 1 ? `جارٍ إضافة ${noun === 'videos' ? 'فيديو واحد' : 'رابط واحد'}` : `جارٍ إضافة ${done} من ${total}${noun ? ` ${noun === 'videos' ? 'فيديو' : 'رابط'}` : ''}`,
  /**
   * What a screen reader hears when links being added start to lead the bar: the batch's size and not how many are in
   * yet, so it is said once per batch, and a new batch leading says it again.
   */
  addingAnnounce: (total: number, noun: 'links' | 'videos') =>
    total === 1 ? (noun === 'videos' ? 'جارٍ إضافة فيديو واحد' : 'جارٍ إضافة رابط واحد') : `جارٍ إضافة ${total} ${noun === 'videos' ? 'فيديو' : 'رابط'}`,
  /** What a screen reader hears when Boost leads the bar, the same for every Boost state: its details are in the open bar. */
  boostAnnounce: 'التعزيز',
  /** The muted count after the lead's words: how many more items the bar holds. */
  more: (n: number) => `+${n}`,
  /** The bar's line while the train docks. */
  arrived: (n: number, batch: boolean) => {
    const noun = batch ? 'روابط' : 'فيديوهات';
    return n === 1 ? `تمت إضافة ${batch ? 'رابط' : 'فيديو'} واحد` : `تمت إضافة جميع ${noun} (${n})`;
  },
  lowSpace: 'المساحة منخفضة',
  copiedLink: 'تم نسخ الرابط',
  label: (n: number, line: string) => `شريط الرسائل، ${n} ${n === 1 ? 'عنصر' : 'عناصر'}. ${line}`,
  openHint: 'يعرض التفاصيل.',
  foldHint: 'يخفي التفاصيل.',
  /** The screen reader's action on one open message, and the spoken name of its Hide button. */
  hideOne: 'إخفاء هذه الرسالة',
  /** The button on an open message that hides it without a swipe. */
  hide: 'إخفاء',
  /** The screen reader's action on the folded bar: it hides the message its line names. */
  hideLead: 'إخفاء الرسالة الموجودة على الشريط',
  /** The same action while the train plays: it ends the arrival's line ("All 8 links added"). */
  hideArrival: (line: string) => `إخفاء "${line}"`,
};

export const workRowCopy: LooseCopy<typeof EN_workRowCopy> = {
  links: 'روابط',
  remove: 'إزالة',
  paused: 'متوقف مؤقتاً',
  resume: 'متابعة',
  freeSpace: 'تفريغ مساحة',
  update: 'تحديث',
  openHint: 'يفتح التفاصيل.',
};

export const folderViewCopy: LooseCopy<typeof EN_folderViewCopy> = {
  files: (n: number) => `${n} ${n === 1 ? 'ملف' : 'ملفات'}`,
  filesOf: (k: number, n: number) => `${k} من ${n} ملفات`,
  skipped: 'متخطّى',
  upTitle: '..',
  backToAll: 'العودة إلى جميع الملفات',
  backTo: (name: string) => `العودة إلى ${name}`,
  upLabel: (to: string) => `مجلد واحد للأعلى، العودة إلى ${to}`,
  openFolder: 'يفتح المجلد',
  folderWord: 'مجلد',
  ticked: { all: 'الكل محدّد', some: (k: number, n: number) => `${k} من ${n} محدّد`, none: 'لا شيء محدّد' },
  /** The torrent page says what is wanted, not what is ticked: a box there only means "selected" in selection mode. */
  wanted: { all: 'الكل مطلوب', some: (k: number, n: number) => `${k} من ${n} مطلوب`, none: 'الكل متخطّى' },
  selection: { all: 'محدّد', some: (k: number, n: number) => `${k} من ${n} محدّد`, none: 'غير محدّد' },
  missing: (n: number) => `${n} مفقود`,
  selectAllIn: (name: string) => `تحديد جميع الملفات في ${name}`,
  deselectAllIn: (name: string) => `إلغاء تحديد جميع الملفات في ${name}`,
  tickFolder: (name: string) => `تضمين جميع الملفات في ${name}`,
  selectFolder: (name: string) => `تحديد جميع الملفات في ${name}`,
  search: 'البحث في الملفات',
  closeSearch: 'إغلاق البحث',
  sort: 'ترتيب الملفات',
  sortTitle: 'الترتيب حسب',
  ascending: 'تصاعدي',
  descending: 'تنازلي',
  sortKeys: { name: 'الاسم', size: 'الحجم', type: 'النوع' },
  show: 'عرض',
  all: 'الكل',
  kinds: { video: 'الفيديوهات', audio: 'الصوتيات', subtitles: 'الترجمات', image: 'الصور', other: 'أخرى' },
  /** What a folder row counts while one Show kind is on: "9 of 10 videos". */
  kindNouns: { video: 'فيديوهات', audio: 'ملفات صوتية', subtitles: 'ملفات ترجمة', image: 'صور', other: 'ملفات أخرى' },
  matches: (n: number) => `${n} ${n === 1 ? 'نتيجة' : 'نتائج'}`,
  only: (kind: string) => `${kind} فقط`,
  clear: 'مسح',
  clearLabel: 'مسح البحث والتصفية',
  selectedOf: (a: string, b: string) => `${a} من ${b} محدّد`,
  doneOf: (a: string, b: string) => `${a} من ${b} مكتمل`,
  doneLine: (files: number, skipped: number) => (skipped > 0 ? `${files} ملفات · ${skipped} متخطّى` : `${files} ملفات`),
  doneFilesOf: (k: number, n: number, skipped: number) => `${k} من ${n} ملفات${skipped > 0 ? ` · ${skipped} متخطّى` : ''}`,
  done: 'تم',
};

export const connectionTest: LooseCopy<typeof EN_connectionTest> = {
  title: 'اختبار اتصال هذا التنزيل',
  action: (name: string) => `اختبار اتصال هذا التنزيل: ${name}`,
  running: 'إرسال الطلب نفسه بأربع طرق. قد يستغرق هذا دقيقة.',
  host: (host: string) => `المضيف: ${host}`,
  phone: (api: number, proxy: boolean) => `Android API ${api} · ${proxy ? 'الوسيط مفعّل' : 'بلا وسيط'}`,
  sent: (s: { cookie: boolean; referer: boolean; origin: boolean; userAgent: boolean }) =>
    `أُرسل: cookie ${s.cookie ? 'نعم' : 'لا'}، referer ${s.referer ? 'نعم' : 'لا'}، origin ${s.origin ? 'نعم' : 'لا'}، user agent ${s.userAgent ? 'نعم' : 'لا'}`,
  clients: {
    maglev_h1: 'منزّل جياد، HTTP/1.1',
    maglev_h2: 'منزّل جياد، HTTP/2',
    okhttp: 'OkHttp، HTTP/1.1',
    platform: 'محرك HttpEngine في Android',
  },
  blockPage: 'صفحة حظر Cloudflare',
  refused: 'مرفوض',
  redirect: (host: string) => `يعيد التوجيه إلى ${host}`,
  unsent: (names: string) => `لم تُرسل: ${names}`,
  skipped: (why: string) => `تم التخطي: ${why}`,
  noAnswer: (why: string) => (why ? `لا يوجد رد: ${why}` : 'لا يوجد رد'),
  failed: (why: string) => `لم يعمل الاختبار: ${why}`,
  unavailable: 'لا يستطيع هذا الإصدار تشغيل الاختبار',
  copy: 'نسخ',
  copied: 'تم نسخ النتائج',
  copyFailed: 'تعذّر نسخ النتائج',
  again: 'اختبار مرة أخرى',
  back: 'العودة إلى الملفات',
  reportTitle: 'اختبار اتصال جياد',
};
