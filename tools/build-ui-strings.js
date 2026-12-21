#!/usr/bin/env node
/**
 * Merges constants/i18n/uiStringsAr-part{1,2}.json into constants/i18n/uiStringsAr.json
 * and constants/i18n/uiStringsAr.ts, validating JSON and checking for empty/untranslated values.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dir = path.join(root, 'constants', 'i18n');
const p1 = JSON.parse(fs.readFileSync(path.join(dir, 'uiStringsAr-part1.json'), 'utf8'));
const p2 = JSON.parse(fs.readFileSync(path.join(dir, 'uiStringsAr-part2.json'), 'utf8'));
const OVERRIDES = {
  'Maglev': 'جياد',
  'MAGLEV': 'جياد',
  'Jiyad': 'جياد',
  'JIYAD': 'جياد',
  'Language': 'اللغة',
  'App mode': 'وضع التطبيق',
  'Download/Maglev': 'Download/Jiyad',
  'Download/Maglev (default)': 'Download/Jiyad (افتراضي)',
  'Download with Maglev': 'تنزيل باستخدام جياد',
  'Added to Maglev': 'تمت الإضافة إلى جياد',
  'Already in Maglev': 'موجود بالفعل في جياد',
  'Open in Maglev': 'فتح في جياد',
  "Open in Maglev's browser": 'فتح في متصفح جياد',
  "Maglev's browser": 'متصفح جياد',
  'Support Maglev': 'ادعم جياد',
  'Support Maglev?': 'دعم جياد؟',
  'Stop Maglev': 'إيقاف جياد',
  'Maglev update': 'تحديث جياد',
};
const merged = { ...p1, ...p2, ...OVERRIDES };

const SVG_PATH_LIKE = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]{9,}$/;
let empty = 0;
let sameAsEn = 0;
let invalid = 0;
for (const [k, v] of Object.entries(merged)) {
  if (typeof v !== 'string' || !v.trim()) {
    console.error(`EMPTY: ${JSON.stringify(k)}`);
    empty++;
  } else if (SVG_PATH_LIKE.test(k)) {
    console.error(`NOT UI TEXT (SVG path-like key): ${JSON.stringify(k.slice(0, 50))}`);
    invalid++;
  } else if (v === k) {
    sameAsEn++;
  }
}
if (empty > 0 || invalid > 0) {
  console.error(`\nFAIL: ${empty} empty, ${invalid} non-UI translation(s)`);
  process.exit(1);
}
fs.writeFileSync(path.join(dir, 'uiStringsAr.json'), JSON.stringify(merged, null, 2) + '\n', 'utf8');

const lines = [
  '// Auto-generated from uiStringsAr-part1.json + uiStringsAr-part2.json via tools/build-ui-strings.js',
  'export const UI_AR: Record<string, string> = ' + JSON.stringify(merged, null, 2) + ';',
  '',
];
fs.writeFileSync(path.join(dir, 'uiStringsAr.ts'), lines.join('\n'), 'utf8');
console.log(`Merged ${Object.keys(merged).length} UI translations (${sameAsEn} identical to English keys)`);
