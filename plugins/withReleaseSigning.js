// Expo config plugin: sign release builds with a real key supplied through env vars.
// Gradle reads the env at build time (not at prebuild), so `expo prebuild` stays secret-free.
// Without MAGLEV_KEYSTORE_PATH (or when the file is missing) the template's debug signing is kept,
// so local builds, forks and PRs without secrets still build.
const MARKER = 'maglev-release-signing';

// Appended after the template's own `android {}` block, so its buildTypes override wins.
// Docs: https://developer.android.com/build/building-cmdline#sign_cmdline
//       https://developer.android.com/reference/tools/gradle-api/8.3/com/android/build/api/dsl/ApkSigningConfig
// v1 is off: minSdk is 24 (Android 7.0), the release that introduced v2 (https://source.android.com/docs/security/features/apksigning/v2).
const SIGNING_BLOCK = `
// ${MARKER}
def maglevKeystorePath = System.getenv("JIYAD_KEYSTORE_PATH") ?: System.getenv("MAGLEV_KEYSTORE_PATH")
def maglevStorePassword = System.getenv("JIYAD_KEYSTORE_PASSWORD") ?: System.getenv("MAGLEV_KEYSTORE_PASSWORD")
def maglevKeyAlias = System.getenv("JIYAD_KEY_ALIAS") ?: System.getenv("MAGLEV_KEY_ALIAS")
def maglevKeyPassword = System.getenv("JIYAD_KEY_PASSWORD") ?: System.getenv("MAGLEV_KEY_PASSWORD")
def maglevPropsFile = rootProject.file("../keystore.properties")
if ((!maglevKeystorePath || !new File(maglevKeystorePath).exists()) && maglevPropsFile.exists()) {
    def props = new Properties()
    maglevPropsFile.withInputStream { props.load(it) }
    def sf = props.getProperty("storeFile", "").replaceFirst("^\\\\.\\\\./", "")
    def resolved = rootProject.file("../" + sf)
    if (sf && resolved.exists()) {
        maglevKeystorePath = resolved.absolutePath
        maglevStorePassword = props.getProperty("storePassword")
        maglevKeyAlias = props.getProperty("keyAlias")
        maglevKeyPassword = props.getProperty("keyPassword")
    }
}
if (maglevKeystorePath && new File(maglevKeystorePath).exists()) {
    android {
        signingConfigs {
            release {
                storeFile new File(maglevKeystorePath)
                storePassword maglevStorePassword
                keyAlias maglevKeyAlias
                keyPassword maglevKeyPassword
                enableV1Signing = false
                enableV2Signing = true
                enableV3Signing = true
            }
        }
        buildTypes {
            release {
                signingConfig signingConfigs.release
            }
        }
    }
}
`;

/** Pure transform: append the env-driven release signing block to app/build.gradle text. Idempotent. */
function applyReleaseSigning(src) {
  if (src.includes(MARKER)) return src;
  if (!/^android\s*\{/m.test(src)) throw new Error('withReleaseSigning: could not find `android {` block in app/build.gradle');
  return (src.endsWith('\n') ? src : src + '\n') + SIGNING_BLOCK;
}

function withReleaseSigning(config) {
  const { withAppBuildGradle } = require('expo/config-plugins');
  return withAppBuildGradle(config, (c) => {
    c.modResults.contents = applyReleaseSigning(c.modResults.contents);
    return c;
  });
}

module.exports = withReleaseSigning;
module.exports.applyReleaseSigning = applyReleaseSigning;
module.exports.MARKER = MARKER;
