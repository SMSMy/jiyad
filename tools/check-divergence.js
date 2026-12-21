#!/usr/bin/env node
/**
 * Verifies Jiyad invariants after upstream Maglev merges and prints the divergence map.
 * Run: node tools/check-divergence.js
 */
process.removeAllListeners('warning');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(root, p));

let pass = 0;
let fail = 0;
function check(name, cond, detail = '') {
  if (cond) {
    pass++;
    console.log(`  ok   ${name}`);
  } else {
    fail++;
    console.error(`  FAIL ${name}${detail ? ` (${detail})` : ''}`);
  }
}

console.log('[identity]');
{
  const app = JSON.parse(read('app.json')).expo;
  const pkg = JSON.parse(read('package.json'));
  const { versionCode } = require('../scripts/bump-version.js');
  check('app.json name is Jiyad and slug is jiyad', app.name === 'Jiyad' && app.slug === 'jiyad');
  check('app.json android package is com.jiyad.downloader', app.android && app.android.package === 'com.jiyad.downloader');
  check('app.json scheme is jiyad', app.scheme === 'jiyad');
  check('app.json version matches package.json version', pkg.name === 'jiyad' && pkg.version === app.version);
  check('app.json android.versionCode follows Jiyad 9-digit scheme', app.android.versionCode === versionCode(app.version), `${app.android.versionCode} vs ${versionCode(app.version)}`);
  check('app.json extra.homepage points to SMSMy/jiyad', app.extra && app.extra.homepage === 'https://github.com/SMSMy/jiyad');
  check('app.json extra.privacyUrl points to SMSMy/jiyad', app.extra && String(app.extra.privacyUrl || '').startsWith('https://github.com/SMSMy/jiyad'));
  check('app.json plugins include Jiyad build plugins', ['withAbiSplits.js', 'withShareIntents.js', 'withAppIcons.js', 'withReleaseSigning.js', 'withSelfUpdate.js'].every((p) => app.plugins.some((x) => String(x).includes(p) || (Array.isArray(x) && String(x[0]).includes(p)))));
  for (const a of ['assets/icon.png', 'assets/favicon.png', 'assets/adaptive-icon.png', 'assets/adaptive-icon-monochrome.png', 'assets/splash-icon.png']) {
    check(`${a} exists`, exists(a));
  }
}

console.log('[i18n architecture]');
{
  for (const f of [
    'constants/i18n/index.ts',
    'constants/i18n/copy.ts',
    'constants/i18n/extra.ts',
    'constants/i18n/selfUpdateCopy.ts',
    'constants/i18n/simpleCopy.ts',
    'constants/i18n/uiStringsAr.ts',
    'constants/i18n/uiStringsAr.json',
    'constants/i18n/ar-copy-part1.ts',
    'constants/i18n/ar-copy-part2.ts',
    'constants/i18n/ar-copy-part3.ts',
    'constants/i18n/ar-extra1.ts',
    'constants/i18n/ar-tips.ts',
    'context/I18nContext.tsx',
    'plugins/babel-plugin-jiyad-i18n.js',
  ]) {
    check(`${f} exists`, exists(f));
  }
  const babel = read('babel.config.js');
  check('babel.config.js loads babel-plugin-jiyad-i18n', /babel-plugin-jiyad-i18n\.js/.test(babel));
  const plugin = read('plugins/babel-plugin-jiyad-i18n.js');
  check('Babel plugin rewrites copy imports and wraps UI strings', /_jiyadT/.test(plugin) && /_jiyadUseI18n/.test(plugin) && /constants\/i18n\/copy/.test(plugin));
  const arUi = JSON.parse(read('constants/i18n/uiStringsAr.json'));
  const entries = Object.entries(arUi);
  const bad = entries.filter(([, v]) => typeof v !== 'string' || !v.trim() || /Maglev|MAGLEV|superyes/i.test(v));
  check('uiStringsAr.json has 1700+ non-empty Arabic entries without legacy brand text', entries.length >= 1700 && bad.length === 0, bad.slice(0, 3).map(([k]) => k).join(', '));
  const core = read('constants/i18n/index.ts');
  check('i18n core applies Maglev -> Jiyad branding', /replace\(\/\\bMaglev\\b\/g, 'Jiyad'\)/.test(core) && /replace\(\/\\bMAGLEV\\b\/g, 'JIYAD'\)/.test(core));
}

console.log('[simple mode & defaults]');
{
  check('SimpleHome, ReturnToSimpleButton and app/simple.tsx exist', ['components/simple/SimpleHome.tsx', 'components/simple/ReturnToSimpleButton.tsx', 'app/simple.tsx'].every(exists));
  const layout = read('app/_layout.tsx');
  check('_layout registers simple route and mounts ReturnToSimpleButton and I18nProvider', /name="simple"/.test(layout) && /<ReturnToSimpleButton/.test(layout) && /I18nProvider/.test(layout) && /isRtl \? 'rtl' : 'ltr'/.test(layout));
  const index = read('app/(tabs)/index.tsx');
  check('Transfers tab redirects to /simple when uiMode is simple', /uiMode\s*===\s*'simple'/.test(index) && /\/simple/.test(index));
  const intent = read('app/+native-intent.tsx');
  check('native share/VIEW links route to /simple in simple mode', /uiMode\s*===\s*'simple'/.test(intent) && /\/simple\?url=/.test(intent));
  const idx = read('utils/settingsIndex.ts');
  check('settings index has appearance-language and appearance-ui-mode', idx.includes('appearance-language') && idx.includes('appearance-ui-mode'));
  const st = read('modules/maglev-engine/src/MaglevSettings.types.ts');
  check('settings defaults: Arabic, simple mode, Download/Jiyad', /language:\s*'ar'/.test(st) && /uiMode:\s*'simple'/.test(st) && /Download\/Jiyad/.test(st));
  const br = read('utils/prefs/browser.ts');
  check('browser defaults: MP3 192 kbps', /audioFormat:\s*'mp3'/.test(br) && /mp3Bitrate:\s*'192'/.test(br));
  const qsp = read('modules/maglev-engine/android/src/main/java/com/maglev/engine/share/QuickSharePrefs.kt');
  check('QuickSharePrefs defaults: ar, mp3, 192', /DEFAULT_APP_LANGUAGE = "ar"/.test(qsp) && /DEFAULT_AUDIO_FORMAT = "mp3"/.test(qsp) && /DEFAULT_MP3_BITRATE = "192"/.test(qsp) && /KEY_APP_LANGUAGE\s*=\s*"app_language"/.test(qsp));
}

console.log('[native localization]');
{
  const lang = 'modules/maglev-engine/android/src/main/java/com/maglev/engine/util/LangText.kt';
  check('LangText.kt exists and offers pick/pickAr/attach', exists(lang) && /fun pick\(/.test(read(lang)) && /fun attach\(/.test(read(lang)));
  const mod = read('modules/maglev-engine/android/src/main/java/com/maglev/engine/MaglevEngineModule.kt');
  check('MaglevEngineModule attaches LangText with governance language', /LangText\.attach/.test(mod) && /QuickSharePrefs\.save/.test(mod));
  const quick = read('modules/maglev-engine/android/src/main/java/com/maglev/engine/share/QuickShareText.kt');
  check('QuickShareText uses LangText.pick for bilingual UI', /LangText\.pick/.test(quick) && /جياد/.test(quick));
  for (const f of ['service/Notifications.kt', 'update/UpdateNotices.kt', 'service/DownloadNoticeText.kt', 'videosites/VideoNotices.kt', 'watch/WatchNotifier.kt']) {
    const p = `modules/maglev-engine/android/src/main/java/com/maglev/engine/${f}`;
    check(`${f} uses LangText`, exists(p) && /LangText\./.test(read(p)));
  }
}

console.log('[updater & signing]');
{
  const cert = 'cb44b1bf74971bdfda34d4a255fd2f700e0908edfe6e531d2cb4927a05524f16';
  check('ReleaseSigner pins Jiyad release certificate', read('modules/maglev-engine/android/src/main/java/com/maglev/engine/update/ReleaseSigner.kt').includes(cert));
  check('README documents Jiyad certificate fingerprint', read('README.md').includes(cert));
  const upd = read('modules/maglev-engine/android/src/main/java/com/maglev/engine/update/AppUpdater.kt');
  check('AppUpdater checks package com.jiyad.downloader and uses baseCodeOf', /PACKAGE = "com\.jiyad\.downloader"/.test(upd) && /fun baseCodeOf\(/.test(upd) && /baseCodeOf\(code\)/.test(upd));
  const pick = read('modules/maglev-engine/android/src/main/java/com/maglev/engine/update/UpdatePicker.kt');
  check('UpdatePicker targets SMSMy/jiyad with 9-digit baseCodeOf', /REPO_SLUG = "SMSMy\/jiyad"/.test(pick) && /LIST_URL.*\$REPO_SLUG/.test(pick) && /fun baseCodeOf\(/.test(pick));
  const rp = read('modules/maglev-engine/android/src/main/java/com/maglev/engine/update/ReleasePicker.kt');
  check('ReleasePicker targets SMSMy/jiyad, Jiyad assets and 9-digit baseCode', /SMSMy\/jiyad/.test(rp) && /Jiyad-\$tag-\$abi\.apk/.test(rp) && /100_000_000/.test(rp));
  const checkTs = read('utils/update/check.ts');
  check('TS update checker uses SMSMy/jiyad and accepts Jiyad assets', /SMSMy\/jiyad/.test(checkTs) && /Jiyad-\$\{tag\}-\$\{abi\}\.apk/.test(checkTs) && /Jiyad\//.test(checkTs));
  const idx = read('utils/update/index.ts');
  check('Updater falls back cleanly when no update key is pinned', /res\.reason === 'noKey'/.test(idx) && /checkUpdateUnsigned/.test(idx));
  const keys = read('modules/maglev-engine/android/src/main/java/com/maglev/engine/update/UpdateKeys.kt');
  const placeholders = (keys.match(/SPKI_B64 = PLACEHOLDER/g) || []).length === 2;
  check('UpdateKeys has no pinned manifest key (GitHub Releases fallback active)', placeholders || /PLACEHOLDER/.test(keys));
  check('withShareIntents uses Download with Jiyad', /PROCESS_TEXT_LABEL = 'Download with Jiyad'/.test(read('plugins/withShareIntents.js')));
  check('withReleaseSigning reads keystore.properties and JIYAD_KEYSTORE_*', /keystore\.properties/.test(read('plugins/withReleaseSigning.js')) && /JIYAD_KEYSTORE_PATH/.test(read('plugins/withReleaseSigning.js')));
  check('withAbiSplits uses additive ABI digits and JIYAD_* env fallbacks', /base \+ abiCodes/.test(read('plugins/withAbiSplits.js')) && /JIYAD_ABIS/.test(read('plugins/withAbiSplits.js')));
}

console.log('[workflows & release]');
{
  const rel = read('.github/workflows/release-apk.yml');
  check('release workflow publishes Jiyad-<tag>-<abi>.apk and SHA256SUMS', rel.includes('Jiyad-${TAG}-${abi}.apk') && /sha256sum Jiyad-\*\.apk/.test(rel) && rel.includes('release-body.md'));
  const ci = read('.github/workflows/ci.yml');
  check('ci workflow verifies com.jiyad.downloader package and base + digit versionCodes', /WANT_PKG=com\.jiyad\.downloader/.test(ci) && /BASE \+ \$\{DIGIT\[\$ABI\]\}/.test(ci) && !/BASE \* 10/.test(ci));
  check('release-notes/3.0.0.md exists and bundled notes include 3.0.0', exists('release-notes/3.0.0.md') && /["']3\.0\.0["']\s*:/.test(read('constants/releaseNotes.generated.ts')));
}

console.log('[upstream files left untouched]');
{
  const copyTs = read('constants/copy.ts');
  check('constants/copy.ts stays the upstream English copy (Maglev brand preserved for tests)', /Maglev/.test(copyTs) && !/جياد/.test(copyTs));
  const screens = ['app/add-download.tsx', 'app/(tabs)/search.tsx', 'components/HeaderBar.tsx'];
  check('core upstream screens remain English source (localized at bundle time)', screens.every((f) => exists(f) && !/constants\/i18n/.test(read(f))));
}

console.log('[Arabic parity]');
try {
  const out = execFileSync(process.execPath, [path.join(root, 'tools', 'verify-ar-parity.js')], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  check('tools/verify-ar-parity.js passes', /PASS/.test(out), out.split('\n').slice(-2).join(' '));
} catch (e) {
  check('tools/verify-ar-parity.js passes', false, String(e.stdout || e.message).slice(-300));
}

console.log('\nJiyad divergence summary:');
console.log('  New: constants/i18n/*, context/I18nContext.tsx, plugins/babel-plugin-jiyad-i18n.js, components/simple/*, app/simple.tsx, tools/*, UPSTREAM.md');
console.log('  Identity: app.json, package.json, assets/*, app-icons, Android drawables, aboutCopy/StarTicket, workflows, site, release scripts');
console.log('  Behavior: Arabic/simple defaults, Download/Jiyad, MP3 192 kbps, Jiyad updater/signing, bilingual native notices');
console.log('  Untouched upstream UI/copy: app/* (except layout/index/intent/onboarding/settings/interface/simple), components/* (except simple), constants/copy.ts and *Copy.ts');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
