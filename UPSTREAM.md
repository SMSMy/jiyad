# دليل المصدر والتفرع العلوي — Upstream Sync Guide

جياد (Jiyad) مبني على محرك ونظام **Maglev** (`https://github.com/Kaos599/Maglev`) مع الحفاظ على ملفات الواجهة الإنجليزية الأصلية قدر الإمكان ليبقى دمج تحديثات Maglev المستقبلية بسيطاً.

Jiyad is rebased on **Maglev** (`https://github.com/Kaos599/Maglev`). This document lists the intentional divergence points and the workflow for pulling future upstream updates safely.

---

## 1. الفلسفة | Mergeability Philosophy

1. **لا نعدّل نصوص الإنجليزية الأصلية في `constants/copy.ts` أو `constants/*Copy.ts`**؛ تبقى كما هي في Maglev حتى تعمل اختبارات النصوص الإنجليزية وتقلّ التعارضات.
2. **الترجمة العربية عبر طبقة وقت البناء**: `plugins/babel-plugin-jiyad-i18n.js` يعيد توجيه الاستيرادات من `constants/copy` و`constants/*Copy` إلى `constants/i18n/*` (وكلاء Proxy ثنائيو اللغة) ويغلّف نصوص JSX والخصائص النصية بـ `_jiyadT(...)` ويضخ `_jiyadUseI18n()` داخل مكوّنات React للتبديل الحي بين العربية والإنجليزية.
3. **إعادة تسمية العلامة وقت العرض فقط**: `applyBrand()` في `constants/i18n/index.ts` يستبدل `Maglev` بـ `Jiyad` و`MAGLEV` بـ `JIYAD` تلقائياً في النصوص الإنجليزية المُعروضة.
4. **الشاشات والمكوّنات الأصلية تبقى بدون تعديل** إلا عند إضافة نقاط ربط صغيرة جداً (مثل `app/_layout.tsx` و`app/(tabs)/index.tsx` و`app/+native-intent.tsx` و`app/settings/interface.tsx`).
5. **نطاق Kotlin/TS للمحرك بقي `com.maglev.*` و`maglev-engine`** قصداً لتقليل فروق الدمج؛ التغييرات في السلوك الافتراضي والتحديثات والتوطين فقط.

---

## 2. نقاط الاختلاف المقصودة | Intentional Divergences

### ملفات جديدة خاصة بجياد (Jiyad-only additions)
- `constants/i18n/*`:
  - `index.ts` (نواة i18n: `setActiveLanguage`, `T`, `translateFor`, `applyBrand`, `makeBilingualCopy`, `brandValue`, `LooseCopy`)
  - `copy.ts` + `copy-scalars.json` (استبدال وكيل ثنائي اللغة لكل صادرات `constants/copy.ts`)
  - `extra.ts` + `selfUpdateCopy.ts` (وكلاء لملفات `constants/*Copy.ts` الثانوية و`TIPS`/`TIP_TOPICS`)
  - `ar-copy-part1.ts`, `ar-copy-part2.ts`, `ar-copy-part3.ts` (ترجمة `constants/copy.ts`)
  - `ar-extra1.ts` (ترجمة الكوبي الثانوي)
  - `ar-tips.ts` (ترجمة النصائح ومواضيعها)
  - `uiStringsAr.json` + `uiStringsAr.ts` + `uiStringsAr-part1.json` + `uiStringsAr-part2.json` (قاموس نصوص الواجهة المباشرة)
  - `simpleCopy.ts` (رسائل تنبيهات الوضع البسيط)
- `context/I18nContext.tsx` (مزوّد اللغة واتجاه RTL/LTR)
- `plugins/babel-plugin-jiyad-i18n.js` + `babel.config.js` (تحويل وقت البناء)
- `components/simple/SimpleHome.tsx`, `components/simple/ReturnToSimpleButton.tsx`, `app/simple.tsx` (الوضع البسيط)
- `tools/build-ui-strings.js`, `tools/verify-ar-parity.js`, `tools/check-divergence.js`
- `UPSTREAM.md`, `release-notes/3.0.0.md`, `release-notes/3.1.0.md`
- `jiyad-release.jks`, `keystore.properties` (مفتاح توقيع التطوير/الإصدار المحلي)
- أصول العلامة: `assets/icon.png`, `assets/favicon.png`, `assets/adaptive-icon.png`, `assets/adaptive-icon-monochrome.png`, `assets/splash-icon.png`, `assets/app-icons/*`, `scripts/build-app-icons.py`
- دوال Kotlin المترجمة: `modules/maglev-engine/android/.../util/LangText.kt`

### تعديلات الهوية والإعدادات (Identity & config)
- `app.json`: `name: "Jiyad"`, `slug: "jiyad"`, `scheme: "jiyad"`, `android.package: "com.jiyad.downloader"`, `ios.bundleIdentifier: "com.jiyad.downloader"`, `version: "3.1.0"`, `android.versionCode: 301000400`, `extra.homepage`/`privacyUrl` إلى `SMSMy/jiyad`، خلفية adaptive icon باللون الأخضر الداكن `#0B2A30` (Teal) وهو الافتراضي الموحد لكل التطبيق، splash/notification بأيقونة الحصان.
- `package.json`: `name: "jiyad"`, `version: "3.1.0"`.
- `constants/aboutCopy.ts`, `components/settings/StarTicket.tsx`, `components/settings/SupportSheet.tsx`: رابط المستودع والدعم إلى `SMSMy` وبطاقة GitHub Sponsors داخل شيت الدعم.
- `constants/appIcons.ts`: أسماء مجموعات/Alias بأيقونات جياد مع الحفاظ على المعرفات (`IDS`).
- `modules/maglev-engine/android/src/main/res/drawable/ic_tile_maglev.xml` و`maglev_mark.xml`: أشكال حصان جياد.

### السلوك الافتراضي (Behavior defaults)
- `modules/maglev-engine/src/MaglevSettings.types.ts`: `language: 'ar'`, `uiMode: 'simple'`, `defaultPath: '/storage/emulated/0/Download/Jiyad'`.
- `modules/maglev-engine/src/MaglevEngine.types.ts` + `toNativeConfig.ts`: تمرير `language` إلى الطبقة الأصلية.
- `utils/prefs/browser.ts`: `audioFormat: 'mp3'`, `mp3Bitrate: '192'`.
- `modules/maglev-engine/android/.../share/QuickSharePrefs.kt`: `DEFAULT_APP_LANGUAGE = "ar"`, `DEFAULT_AUDIO_FORMAT = "mp3"`, `DEFAULT_MP3_BITRATE = "192"`, ودعم حفظ `language`.
- `QuickShareActivity.kt`, `QuickShareCard.kt`, `QuickVideoFlow.kt`, `Notifications.kt`, `DownloadNoticeText.kt`, `UpdateNotices.kt`, `VideoNotices.kt`, `NoticePoster.kt`, `WatchNotifier.kt`, `StorageGuard.kt`, `CompletionPolicy.kt`, `RestartEntry.kt`, `StorageHealth.kt`, `StorageHealthDriver.kt`, `DebridWaitWorker.kt`, `DebridAlerts.kt`, `BoostController.kt`: توطين عربي/إنجليزي عبر `LangText.pick` مع الإبقاء على النصوص الإنجليزية الحرفية لاختبارات المصدر.

### التحديثات والتوقيع وإصدارات APK (Updater, signing, versioning)
- `scripts/bump-version.js`: semver ثلاثي (`3.0.0`) وversionCode تسع خانات (`major*100_000_000 + minor*1_000_000 + patch*10_000 + 400`، ثم `+ abiDigit` عبر `plugins/withAbiSplits.js`).
- `plugins/withAbiSplits.js`: `versionCode = base + ABI digit`، ودعم `JIYAD_ABIS`/`JIYAD_BUILD_LABEL` كبدائل لـ `MAGLEV_*`.
- `plugins/withReleaseSigning.js`: قراءة `keystore.properties` أو `JIYAD_KEYSTORE_*` ثم `MAGLEV_KEYSTORE_*`.
- `plugins/withShareIntents.js`: `PROCESS_TEXT_LABEL = "Download with Jiyad"`.
- `plugins/withAppIcons.js`: حزمة `com.jiyad.downloader`.
- `ReleaseSigner.kt`: شهادة توقيع جياد `cb44b1bf74971bdfda34d4a255fd2f700e0908edfe6e531d2cb4927a05524f16`.
- `UpdateKeys.kt`: مفاتيح `PLACEHOLDER` (لا مفاتيح ECDSA مثبتة في 3.0.0) لتفعيل مسار التحديث بدون بيان موقّع.
- `UpdatePicker.kt` + `ReleasePicker.kt` + `AppUpdater.kt` + `UpdateStore.kt`: `REPO_SLUG = "SMSMy/jiyad"`, `PACKAGE = "com.jiyad.downloader"`, `baseCodeOf(code) = code - (code % 10)`, أسماء الأصول `Jiyad-<tag>-<abi>.apk` (مع دعم `Maglev-` القديم كاحتياط), ومسار `checkUnsigned`/`recheck` كامل.
- `utils/update/check.ts`: `RELEASES_URL`/`ISSUES_URL` إلى `SMSMy/jiyad` و`User-Agent: Jiyad/<version>` و`parseRelease` يقبل `Jiyad-` ثم `Maglev-`.
- `utils/update/index.ts`: عند `reason === 'noKey'` يستدعي `checkUpdateUnsigned` أصلياً (ليسجّل العرض لمرحلة التنزيل/إعادة الفحص) ثم يسقط إلى قارئ GitHub Releases في TS.
- `.github/workflows/release-apk.yml` و`ci.yml`: بناء وتوقيع وتسمية `Jiyad-<tag>-<abi>.apk` ونشر `SHA256SUMS`؛ أسرار `JIYAD_KEYSTORE_*` مع سقوط آمن إلى `MAGLEV_KEYSTORE_*`.
- `scripts/release-notes.js` / `scripts/update-manifest.js` / `scripts/lib/releases.js` / `scripts/gen-licenses.js`: هوية جياد وصيغة versionCode الجديدة.
- `site/index.html`, `site/assets/download.js`, `site/build/build-site.mjs`, `assets/app-icons` وملفاتها: روابط وأسماء جياد.

### ملفات اختبار مُحدّثة للهوية الجديدة
`scripts/test-version.js`, `test-abi-splits.js`, `test-about-extras.js`, `test-ux-015.js`, `test-star-prompt.js`, `test-update.js`, `test-update-native.js`, `test-video-sites.js`, `test-site-download.js`, `test-settings-search.js`, `test-process-text.js`, `test-release-notes.js`, `test-app-icons.js`, `test-p3-reality-contracts.js` (توحيد `/` لمسارات ويندوز)، وملفات اختبار Windows ESM (`test-browser-tabs.js`, `test-clipboard-prompt.js`, `test-default-sources.js`, `test-settings-focus.js`, `test-settings-regroup.js`, `test-whats-new-layout.js`, `test-process-text.js`).

---

## 3. خطوات دمج تحديثات Maglev | Workflow for Future Upstream Updates

### مرة واحدة: إضافة Remotes

```bash
git remote add upstream https://github.com/Kaos599/Maglev.git
git fetch upstream
```

### عند صدور تحديث في Maglev

```bash
git fetch upstream
git checkout -b sync/upstream-YYYY-MM-DD

# دمج فرع Maglev (main أو dev حسب الفرع الذي تتبعه)
git merge upstream/main
# أو لاستعراض التغييرات فقط: git diff HEAD upstream/main --stat
```

### قواعد حل التعارضات | Conflict resolution rules

1. **الشاشات والمكوّنات في `app/` و`components/` (ما عدا `components/simple/` و`app/simple.tsx`)**:
   - خذ نسخة Maglev الأصلية كما هي (`git checkout upstream/main -- app/... components/...`).
   - إن أضاف Maglev نصاً إنجليزياً جديداً في JSX، سيترجمه Babel تلقائياً إن وجد المفتاح في `uiStringsAr.json`، وإلا يظهر بالإنجليزية مع إعادة تسمية العلامة إلى Jiyad دون تعطّل.
2. **`constants/copy.ts` و`constants/*Copy.ts` و`constants/tipsCopy.ts`**:
   - خذ النسخة الإنجليزية الجديدة من `upstream/main` بدون تعديل.
   - شغّل `node tools/verify-ar-parity.js` لاكتشاف أي مفاتيح إنجليزية جديدة أو معدّلة تحتاج ترجمة عربية.
   - أضف الترجمات إلى `constants/i18n/ar-copy-part*.ts` / `ar-extra1.ts` / `ar-tips.ts`.
   - إذا أضاف Maglev وحدة copy جديدة، أضف وكيلاً في `constants/i18n/extra.ts` وأضف مسارها في `COPY_WRAPPERS` داخل `plugins/babel-plugin-jiyad-i18n.js`.
3. **نصوص JSX الجديدة**:
   - أعد توليد/حدّث القاموس عبر `node tools/build-ui-strings.js` ثم عدّل الترجمة في `constants/i18n/uiStringsAr*.json` وابنِ `uiStringsAr.ts`.
   - شغّل `node scripts/test-jiyad-i18n.js` للتأكد من عدم وجود قيم فارغة أو علامة قديمة.
4. **الكود الأصلي Kotlin/TS للمحرك (`modules/maglev-engine/`)**:
   - فضّل أخذ نسخة Maglev ثم إعادة تطبيق تعديلات الهوية/السلوك الموثقة أعلاه (قائمة صغيرة ومركّزة).
   - حافظ على `com.jiyad.downloader` و`REPO_SLUG = "SMSMy/jiyad"` و`ReleaseSigner` لشهادة جياد و`baseCodeOf` ذات 9 خانات.
   - إن غيّر Maglev صيغة `versionCode` أو التحديثات، راجع `plugins/withAbiSplits.js` و`scripts/bump-version.js` ولا تكسر الترقية فوق الإصدارات السابقة.
5. **أوامر التحقق الإلزامية بعد الدمج**:

```bash
node tools/check-divergence.js
node tools/verify-ar-parity.js
npx tsc --noEmit
node scripts/test-jiyad-i18n.js
node scripts/run-checks.js --no-models --quiet
```

ملاحظة: `node tools/check-divergence.js` يفشل إذا اختفت أي ثابتة من ثوابت جياد (الحزمة، المستودع، شهادة التوقيع، افتراضيات اللغة والوضع البسيط وMP3، أو ملفات i18n الأساسية).
