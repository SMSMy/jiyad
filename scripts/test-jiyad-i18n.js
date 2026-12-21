#!/usr/bin/env node
/**
 * Tests Jiyad's Arabic-first i18n core, bilingual live switching, Babel UI localization,
 * Simple Mode wiring and Arabic copy parity.
 */
process.removeAllListeners('warning');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const importTs = (rel) => import(pathToFileURL(path.join(root, rel)).href);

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

(async () => {
  console.log('[i18n core]');
  const core = await importTs('constants/i18n/index.ts');
  core.setActiveLanguage('ar', false);
  check("default switch to Arabic sets active language 'ar'", core.getActiveLanguage() === 'ar' && core.isRtl() && core.direction() === 'rtl');
  check('applyBrand rebrands Maglev/MAGLEV to Jiyad/JIYAD', core.applyBrand('Maglev app MAGLEV') === 'Jiyad app JIYAD');
  check('brandValue handles strings, functions, arrays and nested objects', core.brandValue('Open Maglev') === 'Open Jiyad'
    && core.brandValue(() => 'Maglev')() === 'Jiyad'
    && JSON.stringify(core.brandValue(['Maglev', { title: 'MAGLEV' }])) === '["Jiyad",{"title":"JIYAD"}]');

  const ui = JSON.parse(read('constants/i18n/uiStringsAr.json'));
  const uiCount = Object.keys(ui).length;
  check('uiStringsAr.json has 1700+ non-empty entries', uiCount >= 1700 && Object.values(ui).every((v) => typeof v === 'string' && v.trim().length > 0), String(uiCount));
  check('uiStringsAr.json has no SVG path data keys', Object.keys(ui).every((k) => !/^[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]{9,}$/.test(k)));
  const arTitle = ui['Download almost any link.'] || ui['Settings'] || Object.values(ui)[0];
  check('T() returns Arabic translation when active language is ar', (ui['Settings'] ? core.T('Settings') === ui['Settings'] : core.T('__missing__', arTitle) === arTitle));
  check('T() with explicit Arabic translation overrides dictionary', core.T('Hello', 'مرحبا') === 'مرحبا');
  check('T() falls back to branded English for an unknown key', core.T('Brand new __unknown_ui_string__ for Maglev') === 'Brand new __unknown_ui_string__ for Jiyad');

  core.setActiveLanguage('en', false);
  check("English mode returns branded English and direction 'ltr'", core.getActiveLanguage() === 'en' && core.direction() === 'ltr' && core.T('Maglev settings') === 'Jiyad settings');
  check('translateFor works without changing active language', core.translateFor('ar', 'Save', 'حفظ') === 'حفظ' && core.translateFor('en', 'Maglev settings') === 'Jiyad settings' && core.getActiveLanguage() === 'en');

  console.log('\n[bilingual proxy & simpleCopy]');
  {
    const sampleEn = { title: 'Welcome to Maglev', nested: { label: 'Download' }, fn: (n) => `Maglev ${n}` };
    const sampleAr = { title: 'مرحباً بك في جياد', nested: { label: 'تحميل' }, fn: (n) => `جياد ${n}` };
    const proxy = core.makeBilingualCopy(sampleEn, sampleAr);
    core.setActiveLanguage('ar', false);
    check('proxy reads Arabic nested values', proxy.title === 'مرحباً بك في جياد' && proxy.nested.label === 'تحميل' && proxy.fn(3) === 'جياد 3');
    core.setActiveLanguage('en', false);
    check('proxy switches live to branded English', proxy.title === 'Welcome to Jiyad' && proxy.nested.label === 'Download' && proxy.fn(3) === 'Jiyad 3');
    const partial = core.makeBilingualCopy({ a: 'Alpha', b: 'Beta Maglev' }, { a: 'ألفا' });
    core.setActiveLanguage('ar', false);
    check('proxy falls back to English (with brand applied) for missing Arabic keys', partial.a === 'ألفا' && partial.b === 'Beta Jiyad');
    core.setActiveLanguage('en', false);

    const sc = (await importTs('constants/i18n/simpleCopy.ts')).simpleCopy;
    core.setActiveLanguage('ar', false);
    check('simpleCopy switches to Arabic notices', sc.clipboardEmpty === 'الحافظة فارغة.' && sc.downloadStarted === 'تم بدء التحميل.' && sc.shareFailed === 'تعذرت مشاركة الملف.');
    core.setActiveLanguage('en', false);
    check('simpleCopy switches to English notices', sc.clipboardEmpty === 'Your clipboard is empty.' && sc.downloadStarted === 'Download started.' && sc.shareFailed === "Couldn't share this file.");
  }

  console.log('\n[Babel localization plugin]');
  {
    const babel = require('@babel/core');
    const pluginPath = path.join(root, 'plugins/babel-plugin-jiyad-i18n.js');
    const transform = (rel) => {
      const filename = path.join(root, rel);
      const res = babel.transformSync(read(rel), {
        filename,
        babelrc: false,
        configFile: false,
        presets: [require.resolve('babel-preset-expo')],
        plugins: [pluginPath],
        sourceType: 'module',
        retainLines: false,
      });
      return res && res.code ? res.code : '';
    };
    const addOut = transform('app/add-download.tsx');
    check('Babel wraps add-download.tsx with T() calls and injects useI18n()', /\.T\)\(/.test(addOut) && /useI18n\)\(\)/.test(addOut) && addOut.includes('constants/i18n/index.ts') && addOut.includes('constants/i18n/copy'));
    check('Babel imports useI18n from context/useI18n.ts (not the pure T module)', /context\/useI18n\.ts/.test(addOut) && !/useI18n[^;\n]*from ["'][^"']*constants\/i18n\/index\.ts["']/.test(addOut));
    const pressOut = transform('components/ui/PressableScale.tsx');
    check('Babel does not inject hooks into Reanimated worklets', (pressOut.match(/useI18n\)\(\)/g) || []).length === 1 && /"use no memo"/.test(pressOut));
    const glyphOut = transform('components/tabs/tabGlyphs.ts');
    check('Babel leaves SVG path data untranslated (tabGlyphs)', glyphOut.includes('M6 4h2v16H6z') && !/\.T\)\(\s*["']M6 4h2v16H6z/.test(glyphOut));
    check('Babel stops rewriting original constants/copy import', !/from ["']\.\.\/constants\/copy["']/.test(addOut));
    const videoOut = transform('utils/videoSites.ts');
    check('Babel rewrites utils/videoSites.ts copy import and translates UI strings', /\.T\)\(/.test(videoOut) && /constants\/i18n\/(?:copy|extra|selfUpdateCopy)/.test(videoOut));
    const simpleOut = transform('components/simple/SimpleHome.tsx');
    check('Babel skips components/simple/ (already bilingual in source)', !simpleOut.includes('constants/i18n/index.ts') && !/\.T\)\(/.test(simpleOut));
    const copyOut = transform('constants/copy.ts');
    check('Babel skips constants/ source files', !copyOut.includes('constants/i18n/index.ts') && !/\.T\)\(/.test(copyOut));
  }

  console.log('\n[Simple Mode & RTL wiring]');
  {
    for (const f of ['components/simple/SimpleHome.tsx', 'components/simple/ReturnToSimpleButton.tsx', 'app/simple.tsx', 'context/I18nContext.tsx', 'context/useI18n.ts', 'constants/i18n/simpleCopy.ts']) {
      check(`${f} exists`, fs.existsSync(path.join(root, f)));
    }
    const layout = read('app/_layout.tsx');
    check('_layout wraps app in I18nProvider and RTL direction', /I18nProvider/.test(layout) && /isRtl \? 'rtl' : 'ltr'/.test(layout));
    check('_layout registers simple screen and ReturnToSimpleButton', /name="simple"/.test(layout) && /<ReturnToSimpleButton/.test(layout));
    const index = read('app/(tabs)/index.tsx');
    check('index redirects to /simple in simple mode', /uiMode\s*===\s*'simple'/.test(index) && /\/simple/.test(index));
    const intent = read('app/+native-intent.tsx');
    check('native intent opens /simple?url= for shared links in simple mode', /uiMode\s*===\s*'simple'/.test(intent) && /\/simple\?url=/.test(intent));
    const simple = read('components/simple/SimpleHome.tsx');
    check('SimpleHome uses 56px+ touch targets and theme colors only', /SIMPLE_MIN_TOUCH = 56/.test(simple) && !/#[0-9a-fA-F]{3,8}\b/.test(simple));
    const toggle = read('components/ui/Toggle.tsx');
    check('Toggle knob travels left in RTL (negative dx)', /const dx = isRtl \? -travel : travel/.test(toggle));
    check('SimpleHome wires MP3 192 kbps one-tap audio download', /mp3Bitrate:\s*192/.test(simple) && /audioFormat:\s*'mp3'/.test(simple) && /simpleCopy\.audioStarted/.test(simple));
    const st = read('modules/maglev-engine/src/MaglevSettings.types.ts');
    check('settings default Arabic, simple mode, Download/Jiyad', /language:\s*'ar'/.test(st) && /uiMode:\s*'simple'/.test(st) && /Download\/Jiyad/.test(st));
    const br = read('utils/prefs/browser.ts');
    check('browser defaults MP3 192 kbps', /audioFormat:\s*'mp3'/.test(br) && /mp3Bitrate:\s*'192'/.test(br));
    const { SETTINGS_INDEX } = await importTs('utils/settingsIndex.ts');
    check('settings search index has language and ui mode rows', SETTINGS_INDEX.some((e) => e.id === 'appearance-language' && e.page === 'interface') && SETTINGS_INDEX.some((e) => e.id === 'appearance-ui-mode' && e.page === 'interface'));
  }

  console.log('\n[Arabic parity script]');
  try {
    const out = execFileSync(process.execPath, [path.join(root, 'tools', 'verify-ar-parity.js')], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    check('tools/verify-ar-parity.js exits 0 with PASS', /PASS/.test(out), out.trim().split('\n').slice(-1)[0]);
  } catch (e) {
    check('tools/verify-ar-parity.js exits 0 with PASS', false, `${String(e.stderr || e.stdout || e.message).slice(0, 300)}`);
  }

  console.log(`\nJiyad i18n tests: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
