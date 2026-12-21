// Tests for scripts/bump-version.js (Jiyad versions are <major>.<minor>.<patch> or <major>.<minor>).
const assert = require('assert');
const { parseVersion, semver, bump, versionCode, releaseTag, checkTag, readmeTag, rewriteReadme } = require('./bump-version');

assert.deepStrictEqual(parseVersion('0.1'), { major: 0, minor: 1, patch: 0 });
assert.deepStrictEqual(parseVersion('0.1.0'), { major: 0, minor: 1, patch: 0 });
assert.deepStrictEqual(parseVersion('2.15'), { major: 2, minor: 15, patch: 0 });
assert.deepStrictEqual(parseVersion('1.0.1'), { major: 1, minor: 0, patch: 1 });
assert.deepStrictEqual(parseVersion('3.0.0'), { major: 3, minor: 0, patch: 0 });
assert.throws(() => parseVersion('1.0.100'), /patch/);
assert.throws(() => parseVersion('1.0.1.2'), /<major>\.<minor>/);
assert.throws(() => parseVersion('v0.1'), /<major>\.<minor>/);
assert.throws(() => parseVersion('1.100'), /minor/);
assert.strictEqual(semver('3.0'), '3.0.0');
assert.strictEqual(semver('3.0.1'), '3.0.1');

assert.strictEqual(bump('0.1', 'minor'), '0.2.0');
assert.strictEqual(bump('0.9', 'minor'), '0.10.0');
assert.strictEqual(bump('0.12', 'major'), '1.0.0');
assert.strictEqual(bump('1.0', 'patch'), '1.0.1');
assert.strictEqual(bump('1.0.1', 'patch'), '1.0.2');
assert.strictEqual(bump('1.0.1', 'minor'), '1.1.0');
assert.strictEqual(bump('1.0.1', 'major'), '2.0.0');
assert.strictEqual(bump('3.0.0', 'patch'), '3.0.1');
assert.strictEqual(bump('3.0.0', 'minor'), '3.1.0');
assert.strictEqual(bump('3.0.0', 'major'), '4.0.0');
assert.throws(() => bump('1.0.99', 'patch'), /above 99/);
assert.throws(() => bump('0.1', 'huge'), /patch, minor or major/);

// Android versionCode: major*100_000_000 + minor*1_000_000 + patch*10_000 + 400 (9 digits, strictly above Seal v2.2.0).
assert.strictEqual(versionCode('0.1'), 1000400);
assert.strictEqual(versionCode('1.0'), 100000400);
assert.strictEqual(versionCode('3.0.0'), 300000400);
assert.strictEqual(versionCode('3.0.1'), 300010400);
assert.strictEqual(versionCode('3.1.0'), 301000400);
assert.strictEqual(versionCode(bump('3.0.0', 'patch')), 300010400);
assert(versionCode('3.0.0') > versionCode('2.99.99'));
assert(versionCode('2.99.99') > 202000402, 'Jiyad 3.0.0 stays above Seal v2.2.0 code 202000402');
assert(versionCode(bump('0.99.0', 'major')) > versionCode('0.99.0'));
assert.throws(() => bump('0.99', 'minor'), /above 99/);

assert.strictEqual(releaseTag('0.1'), 'v0.1');
assert.strictEqual(releaseTag('0.1', true), 'v0.1-beta');
assert.strictEqual(releaseTag('3.0.0'), 'v3.0.0');
assert.strictEqual(releaseTag('1.0', false), 'v1.0');
assert.strictEqual(checkTag('v0.1-beta', '0.1'), false);
assert.strictEqual(checkTag('v0.1', '0.1'), true);
assert.strictEqual(checkTag('v0.2-beta', '0.1'), false);
assert.strictEqual(checkTag('v0.1.0-beta', '0.1'), false);
assert.strictEqual(releaseTag('1.0.1'), 'v1.0.1');
assert.strictEqual(checkTag('v1.0.1', '1.0.1'), true);
assert.strictEqual(checkTag('v3.0.0', '3.0.0'), true);
assert.strictEqual(checkTag('v1.0', '1.0.1'), false);
assert.strictEqual(checkTag('v1.0.1', '1.0'), false);

// README download links follow the version (SMSMy/jiyad + Jiyad- APK names).
const B = 'https://github.com/SMSMy/jiyad/releases/download';
const table = (t) =>
  ['arm64-v8a', 'armeabi-v7a', 'x86_64', 'universal']
    .map((a) => `| \`Jiyad-${t}-${a}.apk\` | x | [Download](${B}/${t}/Jiyad-${t}-${a}.apk) |`)
    .join('\n') + `\nEach release has a [\`SHA256SUMS\`](${B}/${t}/SHA256SUMS) file:\n`;
const doc = (t) => `# Jiyad\n${table(t)}\nSee https://github.com/SMSMy/jiyad/releases/tag/v0.1 for more.\n`;
assert.strictEqual(readmeTag(doc('v1.1.3')), 'v1.1.3');
assert.strictEqual(rewriteReadme(doc('v1.1.3'), 'v1.2'), doc('v1.2'));
assert.strictEqual(rewriteReadme(doc('v1.1.3'), 'v1.1.4'), doc('v1.1.4'));
assert.strictEqual(rewriteReadme(doc('v1.2'), 'v1.2.1'), doc('v1.2.1'));
assert.strictEqual(rewriteReadme(doc('v1.1.3'), 'v2.0'), doc('v2.0'));
assert.throws(() => readmeTag('# no links'), /no release download links/);
assert.throws(() => readmeTag(doc('v1.1.3').replace(/SHA256SUMS\)/, 'SHA256SUMS.txt)')), /missing: SHA256SUMS/);
assert.throws(() => readmeTag(doc('v1.1.3').replace('v1.1.3/SHA256SUMS', 'v1.1.2/SHA256SUMS')), /mix versions/);
assert.throws(() => readmeTag(doc('v1.1.3').replace(/^.*x86_64.*\n/m, '')), /missing: x86_64/);
assert.throws(() => rewriteReadme('# nothing', 'v1.2'), /no release download links/);

// Dev and PR builds use base - 1, still above the previous release.
assert.strictEqual(versionCode('3.0.0') - 1, 300000399);
assert(versionCode('3.0.0') - 1 > versionCode('2.99.99'), 'a 3.0.0 dev build is newer than every 2.99.x release');

console.log('test-version: all assertions passed');
