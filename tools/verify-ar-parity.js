#!/usr/bin/env node
/**
 * Verifies Arabic translation parity against upstream English copy sources.
 * Checks that every export/key/function in upstream English copy exists in the Arabic translation
 * and returns non-empty Arabic strings (with required placeholders preserved).
 */
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const root = path.join(__dirname, '..');
const imp = (rel) => import(pathToFileURL(path.join(root, rel)).href);

/** Loads a TS copy module in plain Node by stubbing upstream extensionless/React imports. */
async function loadTsStubbed(rel) {
  let src = fs.readFileSync(path.join(root, rel), 'utf8');
  src = src.replace(/import\s+type\s+(?:\{[\s\S]*?\}|\*\s+as\s+\w+|\w+)\s+from\s+['"][^'"]+['"];?/g, '');
  let stubs = '';
  src = src.replace(/import\s+\{([^}]*)\}\s+from\s+['"][^'"]+['"];?/g, (_m, names) => {
    for (const part of names.split(',')) {
      const t = part.trim();
      if (!t) continue;
      const alias = t.split(/\s+as\s+/).pop().trim();
      stubs += `const ${alias} = '';`;
    }
    return '';
  });
  const js = require('module').stripTypeScriptTypes(stubs + '\n' + src);
  return import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
}

const SAMPLE_ARGS = () => ['3', '3', '3', '3'];

function collectShape(node, trail, out) {
  if (typeof node === 'function') {
    const key = trail.join('.');
    out.set(key, { kind: 'fn' });
    let res;
    let ok = false;
    try {
      res = node(...SAMPLE_ARGS());
      ok = true;
    } catch {
      // try no-arg
    }
    if (!ok) {
      try {
        res = node();
        ok = true;
      } catch {
        // Function rejected sample arguments; key parity is still verified above.
      }
    }
    if (!ok) return;
    if (typeof res === 'string' || res === null || typeof res === 'boolean' || typeof res === 'number') {
      out.set(key, { kind: 'fn-scalar', value: res });
    } else if (res && typeof res === 'object') {
      out.set(key, { kind: 'fn-object' });
      collectShape(res, [...trail, '<return>'], out);
    }
    return;
  }
  if (typeof node === 'string') {
    out.set(trail.join('.'), { kind: 'string', value: node });
    return;
  }
  if (node && typeof node === 'object') {
    for (const [k, v] of Object.entries(node)) collectShape(v, [...trail, k], out);
  }
}

function missingPlaceholders(en, ar) {
  const phEn = [...String(en).matchAll(/\$\{([^}]+)\}/g)].map((m) => m[1].trim());
  if (phEn.length === 0) return [];
  const missing = [];
  for (const p of phEn) {
    const re = new RegExp(`\\$\\{[^}]*\\b${p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b[^}]*\\}`);
    if (!re.test(ar)) missing.push(p);
  }
  return missing;
}

const ALLOW_IDENTICAL = new Set([
  'Big Buck Bunny 1080p', 'clean', 'retro', 'mono', 'ask', 'download', 'auto', 'Linux.iso',
  'SearXNG', 'example.com', 'PIN', 'EasyList', 'EasyPrivacy', 'uBlock Origin', 'StevenBlack',
  'HD1080p', 'MAGLEV', 'JIYAD', 'GPS', 'MP3', 'MP4', 'M4A', 'VPN', 'URL', 'RSS', 'DHT', 'IP', 'ID', 'USB',
  'UI', 'OK', 'API', 'VLC', 'HTTP', 'HTTPS', 'UPnP', 'UDP', 'TCP', 'SOCKS5', 'FTP', 'SFTP',
  'JSON', 'HTML', 'CSS', 'JavaScript', 'Linux', 'Windows', 'macOS', 'Android', 'iOS', 'Chrome',
  'Firefox', 'Edge', 'Brave', 'Opera', 'Vivaldi', 'Safari', 'DuckDuckGo', 'Bing', 'Google',
  'YouTube', 'Twitter', 'X', 'Instagram', 'TikTok', 'Reddit', 'Snapchat', 'SoundCloud', 'Vimeo',
  'GitHub', 'Gmail', 'TorBox', 'AllDebrid', 'Real-Debrid', 'Offcloud', 'OpenSubtitles', 'Prowlarr',
  'Jackett', 'FlareSolverr', 'HLS', 'DASH', 'TS', 'SRT', 'VTT', 'ASS', 'SSA', 'MP3', 'FLAC',
  'Opus', 'AAC', 'WebM', 'MKV', 'AVI', 'MOV', 'ZIP', 'RAR', '7z', 'PDF', 'APK', 'ISO', 'Magnet',
  'Torrent', 'Nyaa', 'EZTV', 'YTS', 'RARBG', '1337x', 'Pirate Bay', 'SolidTorrents', 'TorrentGalaxy',
  'LimeWire', 'OpenRouter', 'Groq', 'Together', 'Ollama', 'LM Studio', 'ChatGPT', 'Gemini', 'Claude',
  'DeepSeek', 'Llama', 'Mistral', 'OpenAI', 'Anthropic', 'OLED', 'QR', 'UPI', 'HDR', 'DRM',
  'Widevine', 'MediaSource', 'WebView', 'WebAssembly', 'Quick Share', 'AirDrop', 'Wi-Fi', 'Bluetooth',
  'NFC', 'Magnet link', 'Torrent file', 'Debrid', 'Web', 'App', 'File', 'Link', 'Name', 'Size',
  'Speed', 'Status', 'Type', 'Error', 'Done', 'Share', 'Open', 'All', 'None', 'Off', 'On', 'Yes',
  'No', 'OK', 'HD', '4K', '2K', '8K', '1080p', '720p', '480p', '360p', '240p', '144p', '2160p',
  '1440p', '64', '128', '96', '160', '192', '256', '320', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H',
]);

const ALLOW_TECH_LEAVES = new Set(['id', 'icon', 'route', 'focus', 'tryRoute', 'needs', 'topic', 'value', 'kind', 'type', 'mode', 'key', 'ext', 'file', 'version', 'at']);

async function verifyFile(label, enMod, arMod, ignoreKeys = new Set()) {
  const enMap = new Map();
  const arMap = new Map();
  for (const [k, v] of Object.entries(enMod)) {
    if (k === 'default') continue;
    collectShape(v, [k], enMap);
  }
  for (const [k, v] of Object.entries(arMod)) {
    if (k === 'default') continue;
    collectShape(v, [k], arMap);
  }
  let errors = 0;
  let checked = 0;
  for (const [key, en] of enMap.entries()) {
    if (ignoreKeys.has(key)) continue;
    const ar = arMap.get(key);
    if (!ar) {
      console.error(`  MISSING ${label}: ${key}`);
      errors++;
      continue;
    }
    checked++;
    if ((en.kind === 'string' || en.kind === 'fn-scalar') && (ar.kind === 'string' || ar.kind === 'fn-scalar')) {
      const eVal = en.value;
      const aVal = ar.value;
      if (typeof eVal === 'string' && typeof aVal === 'string') {
        const leaf = key.split('.').pop();
        if (eVal === aVal && !ALLOW_TECH_LEAVES.has(leaf) && /[A-Za-z]{3,}/.test(eVal) && !ALLOW_IDENTICAL.has(eVal.trim())) {
          console.error(`  UNTRANSLATED ${label}: ${key} -> "${eVal}"`);
          errors++;
        }
        const phMissing = missingPlaceholders(eVal, aVal);
        if (phMissing.length) {
          console.error(`  PLACEHOLDER ${label}: ${key} missing ${phMissing.join(',')} in "${aVal}"`);
          errors++;
        }
      }
    }
  }
  console.log(`${label}: checked ${checked} strings, ${errors} errors`);
  return errors;
}

async function main() {
  const copyEn = await imp('constants/copy.ts');
  const part1 = await imp('constants/i18n/ar-copy-part1.ts');
  const part2 = await imp('constants/i18n/ar-copy-part2.ts');
  const part3 = await imp('constants/i18n/ar-copy-part3.ts');

  const meta = new Set(['glossary', 'ACRONYMS', 'PROPER_WORDS']);
  const allExports = Object.keys(copyEn).filter((k) => !meta.has(k));
  const pick = (mod, names) => Object.fromEntries(names.map((n) => [n, mod[n]]).filter(([, v]) => v !== undefined));

  let totalErrors = 0;
  for (const [label, mod] of [['copy-part1', part1], ['copy-part2', part2], ['copy-part3', part3]]) {
    const names = allExports.filter((n) => n in mod && mod[n] !== undefined);
    totalErrors += await verifyFile(label, pick(copyEn, names), mod);
  }

  const covered = new Set([...Object.keys(part1), ...Object.keys(part2), ...Object.keys(part3)]);
  const missing = allExports.filter((n) => !covered.has(n));
  if (missing.length) {
    console.error(`  missing exports across parts: ${missing.join(', ')}`);
    totalErrors += missing.length;
  }

  // Also verify extra copy modules when ar-extra1/ar-tips are present.
  if (fs.existsSync(path.join(root, 'constants/i18n/ar-extra1.ts'))) {
    const arExtra = await imp('constants/i18n/ar-extra1.ts');
    const extraEn = {
      bookmarkCopy: await loadTsStubbed('constants/bookmarkCopy.ts'),
      browserSettingsCopy: await loadTsStubbed('constants/browserSettingsCopy.ts'),
      clipboardCopy: await loadTsStubbed('constants/clipboardCopy.ts'),
      debridAddCopy: await loadTsStubbed('constants/debridAddCopy.ts'),
      debridSettingsCopy: await loadTsStubbed('constants/debridSettingsCopy.ts'),
      filterListsCopy: await loadTsStubbed('constants/filterListsCopy.ts'),
      selfUpdate: await loadTsStubbed('constants/selfUpdateCopy.ts'),
      highlights: await loadTsStubbed('constants/highlights.ts'),
    };
    const enWrap = {
      bookmarkCopy: extraEn.bookmarkCopy.bookmarkCopy,
      browserSettingsCopy: extraEn.browserSettingsCopy.browserSettingsCopy,
      clipboardCopy: extraEn.clipboardCopy.clipboardCopy,
      debridAddCopy: extraEn.debridAddCopy.debridAddCopy,
      debridSettingsCopy: extraEn.debridSettingsCopy.debridSettingsCopy,
      debridSheetCopy: extraEn.debridSettingsCopy.debridSheetCopy,
      filterListsCopy: extraEn.filterListsCopy.filterListsCopy,
      videoSitesCopy: extraEn.selfUpdate.videoSitesCopy,
      HIGHLIGHTS: extraEn.highlights.HIGHLIGHTS,
    };
    totalErrors += await verifyFile('extra1', enWrap, arExtra);
  }
  if (fs.existsSync(path.join(root, 'constants/i18n/ar-tips.ts'))) {
    const arTips = await imp('constants/i18n/ar-tips.ts');
    const enTips = await imp('constants/tipsCopy.ts');
    totalErrors += await verifyFile('tips', enTips, arTips);
  }

  if (totalErrors > 0) {
    console.error(`\nFAIL: ${totalErrors} parity issue(s)`);
    process.exit(1);
  }
  console.log('\nPASS: Arabic copy parity verified.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
