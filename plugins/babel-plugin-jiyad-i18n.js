/**
 * Jiyad i18n Babel plugin.
 *
 * Keeps upstream Maglev screen/component files untouched so future `git merge upstream/main`
 * stays clean, while giving the Jiyad app build full Arabic localization and instant English toggle:
 *  - Rewrites imports of `constants/copy` and secondary `constants/*Copy` modules to Jiyad's
 *    bilingual proxy wrappers under `constants/i18n/`.
 *  - Wraps curated inline UI strings (JSX text, UI props, static string literals) with `_jiyadT(...)`.
 *  - Injects `_jiyadUseI18n()` into uppercase React function components so language toggles re-render
 *    every screen and component live.
 *
 * Plain Node tests bypass Babel and keep reading upstream English modules directly.
 */
const fs = require('fs');
const nodePath = require('path');

const REPO_ROOT = nodePath.resolve(__dirname, '..');
const T_LOCAL = '_jiyadT';
const USE_I18N_LOCAL = '_jiyadUseI18n';
const GET_SCALAR_LOCAL = '_jiyadGetScalarCopy';

const COPY_WRAPPERS = {
  copy: 'constants/i18n/copy',
  tipsCopy: 'constants/i18n/extra',
  bookmarkCopy: 'constants/i18n/extra',
  browserSettingsCopy: 'constants/i18n/extra',
  clipboardCopy: 'constants/i18n/extra',
  debridAddCopy: 'constants/i18n/extra',
  debridSettingsCopy: 'constants/i18n/extra',
  filterListsCopy: 'constants/i18n/extra',
  aboutCopy: 'constants/i18n/extra',
  highlights: 'constants/i18n/extra',
  selfUpdateCopy: 'constants/i18n/selfUpdateCopy',
};

const UI_ATTRS = new Set([
  'title', 'label', 'placeholder', 'accessibilityLabel', 'accessibilityHint', 'message',
  'description', 'body', 'subtitle', 'confirmLabel', 'cancelLabel', 'text', 'header',
  'empty', 'hint', 'footer', 'caption', 'note', 'badge', 'actionLabel', 'primaryLabel',
  'secondaryLabel', 'dialogTitle', 'dialogBody', 'emptyTitle', 'emptyBody', 'heading',
  'status', 'summary', 'lead', 'prompt', 'tooltip', 'content', 'titleText', 'bodyText',
  'leadText', 'subtitleText', 'messageText', 'actionText', 'buttonLabel', 'confirmText',
  'cancelText', 'emptyLabel', 'errorText', 'helpText', 'detail', 'details', 'reason',
  'reasons', 'warning', 'error', 'info', 'nameLabel', 'valueLabel', 'noteText', 'captionText',
]);

const NON_UI_PROPS = new Set([
  'testID', 'key', 'id', 'name', 'value', 'href', 'route', 'path', 'icon', 'variant', 'tone',
  'size', 'color', 'font', 'style', 'type', 'mode', 'status', 'accessibilityRole', 'role',
  'direction', 'align', 'mime', 'ext', 'scheme', 'code', 'animated', 'unstable_settings',
  'screenOptions', 'presentation', 'gestureEnabled', 'headerShown', 'animation', 'index',
  'focus', 'needs', 'routeLabel', 'part', 'kind', 'action', 'format', 'source', 'via',
  'destination', 'target', 'platform', 'os', 'lang', 'language', 'page', 'routeName',
  'flexDirection', 'justifyContent', 'alignItems', 'textAlign', 'position', 'overflow',
  'resizeMode', 'fontFamily', 'fontStyle', 'borderStyle', 'display', 'transformOrigin',
  'shapeRendering', 'pointerEvents', 'writingDirection', 'numberOfLines', 'ellipsizeMode',
  'd', 'viewBox', 'points', 'fillRule', 'clipRule', 'strokeWidth', 'strokeLinecap', 'strokeLinejoin',
  'strokeMiterlimit', 'strokeDasharray', 'strokeDashoffset', 'strokeOpacity', 'fillOpacity',
  'xmlns', 'preserveAspectRatio', 'gradientUnits', 'stopColor', 'stopOpacity',
]);

// SVG path data (and similar geometry/color literals) is never UI copy, even if a translation table
// accidentally contains an entry for it.
const SVG_PATH_LIKE = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]{9,}$/;

const NON_UI_STYLE_KEYS = new Set([
  'backgroundColor', 'borderColor', 'color', 'fill', 'stroke', 'tintColor', 'fontFamily',
  'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'opacity', 'zIndex', 'flex',
  'flexDirection', 'justifyContent', 'alignItems', 'alignSelf', 'textAlign', 'position',
  'overflow', 'resizeMode', 'borderStyle', 'display', 'elevation', 'gap', 'margin', 'padding',
  'width', 'height', 'minWidth', 'minHeight', 'maxWidth', 'maxHeight', 'borderRadius',
  'borderWidth', 'top', 'bottom', 'left', 'right', 'start', 'end', 'aspectRatio',
]);

// Reanimated/worklets APIs whose callbacks run on the UI thread as plain worklet functions.
// Injecting a React hook into one throws "Invalid hook call" as soon as the style is used.
const WORKLET_HOOKS = new Set([
  'useAnimatedStyle', 'useAnimatedProps', 'useDerivedValue', 'useFrameCallback', 'useScrollOffset',
  'useAnimatedReaction', 'useAnimatedKeyframeStyle', 'createAnimatedPropAdapter', 'worklet',
]);

function hasWorkletDirective(node) {
  const body = node && node.body;
  if (!body || !Array.isArray(body.directives)) return false;
  return body.directives.some((d) => {
    const value = d && d.value && d.value.value;
    return value === 'worklet' || value === 'use no memo';
  });
}

function insideWorkletCall(path, t) {
  return !!path.findParent((p) => {
    const node = p.node;
    if (!t.isCallExpression(node)) return false;
    if (t.isIdentifier(node.callee)) return WORKLET_HOOKS.has(node.callee.name);
    if (t.isMemberExpression(node.callee) && t.isIdentifier(node.callee.property)) {
      return WORKLET_HOOKS.has(node.callee.property.name);
    }
    return false;
  });
}

let cachedDict = null;
let cachedDictMtime = 0;
let cachedScalars = null;

function loadUiDict() {
  const p = nodePath.join(REPO_ROOT, 'constants', 'i18n', 'uiStringsAr.json');
  if (!fs.existsSync(p)) return {};
  const st = fs.statSync(p);
  if (!cachedDict || st.mtimeMs !== cachedDictMtime) {
    cachedDict = JSON.parse(fs.readFileSync(p, 'utf8'));
    cachedDictMtime = st.mtimeMs;
  }
  return cachedDict;
}

function loadScalars() {
  if (cachedScalars) return cachedScalars;
  const p = nodePath.join(REPO_ROOT, 'constants', 'i18n', 'copy-scalars.json');
  cachedScalars = fs.existsSync(p) ? new Set(JSON.parse(fs.readFileSync(p, 'utf8'))) : new Set();
  return cachedScalars;
}

function relImport(fromFile, targetAbs) {
  let r = nodePath.relative(nodePath.dirname(fromFile), targetAbs).replace(/\\/g, '/');
  if (!r.startsWith('.')) r = './' + r;
  return r;
}

function normalizeRelFile(filename) {
  const abs = nodePath.resolve(filename).replace(/\\/g, '/');
  const root = REPO_ROOT.replace(/\\/g, '/') + '/';
  if (!abs.startsWith(root)) return null;
  return abs.slice(root.length);
}

module.exports = function jiyadI18nPlugin({ types: t }) {
  return {
    name: 'jiyad-i18n',
    visitor: {
      Program: {
        enter(programPath, state) {
          const filename = state.filename || state.file?.opts?.filename || '';
          const rel = normalizeRelFile(filename);
          state.jiyad = {
            rel,
            active: false,
            usedT: false,
            usedUseI18n: false,
            needGetScalar: false,
            scalarLocals: new Map(),
            dict: {},
            file: nodePath.resolve(filename),
          };
          if (!rel) return;
          if (rel.includes('constants/') || rel.startsWith('scripts/') || rel.startsWith('modules/') || rel.startsWith('native/')) return;
          if (rel.includes('.generated.')) return;
          if (rel === 'components/simple/SimpleHome.tsx' || rel.startsWith('components/simple/') || rel === 'app/simple.tsx') return;
          const inAppOrComponents = rel.startsWith('app/') || rel.startsWith('components/');
          const inContext = rel.startsWith('context/');
          const inUtils = rel.startsWith('utils/');
          if (!inAppOrComponents && !inContext && !inUtils) return;
          state.jiyad.active = true;
          state.jiyad.inAppOrComponents = inAppOrComponents;
          state.jiyad.dict = loadUiDict();
          state.jiyad.scalars = loadScalars();
        },
        exit(programPath, state) {
          const info = state.jiyad;
          if (!info || !info.active) return;

          // Inject `_jiyadUseI18n()` into uppercase React function components so language switches re-render live.
          if (info.inAppOrComponents) {
            programPath.traverse({
              Function(path) {
                const node = path.node;
                // Worklets (Reanimated) are plain functions run on the UI thread, not React components.
                if (hasWorkletDirective(node) || insideWorkletCall(path, t)) return;
                if (node.id && /^[A-Z].*(?:Tsx\d+|Factory)$/.test(node.id.name)) return;
                let isComponent = false;
                if (t.isFunctionDeclaration(node)) {
                  if (node.id && /^[A-Z]/.test(node.id.name)) isComponent = true;
                } else {
                  const parent = path.parentPath?.node;
                  if (t.isVariableDeclarator(parent) && t.isIdentifier(parent.id) && /^[A-Z]/.test(parent.id.name) && parent.init === node) {
                    if (/Tsx\d+$/.test(parent.id.name)) return;
                    isComponent = true;
                  } else if (t.isExportDefaultDeclaration(parent) && parent.declaration === node) {
                    const grand = path.parentPath?.parentPath?.node;
                    if (!t.isCallExpression(grand)) isComponent = true;
                  } else if (t.isCallExpression(parent)) {
                    const callee = parent.callee;
                    const name = t.isIdentifier(callee) ? callee.name : t.isMemberExpression(callee) && t.isIdentifier(callee.property) ? callee.property.name : '';
                    if (name === 'memo' || name === 'forwardRef') isComponent = true;
                  }
                }
                if (!isComponent) return;
                if (!t.isBlockStatement(node.body)) {
                  if (t.isExpression(node.body)) {
                    node.body = t.blockStatement([t.returnStatement(node.body)]);
                  } else {
                    return;
                  }
                }
                // Skip if component already calls useI18n/useT at top level (expression or declaration).
                const already = node.body.body.some((st) => {
                  const call = t.isExpressionStatement(st)
                    ? st.expression
                    : t.isVariableDeclaration(st) && st.declarations.length === 1
                      ? st.declarations[0].init
                      : null;
                  return (
                    t.isCallExpression(call) &&
                    t.isIdentifier(call.callee) &&
                    (call.callee.name === 'useI18n' || call.callee.name === 'useT')
                  );
                });
                if (already) return;
                node.body.body.unshift(
                  t.expressionStatement(t.callExpression(t.identifier(USE_I18N_LOCAL), [])),
                );
                info.usedUseI18n = true;
              },
            });
          }

          // Add needed imports. T lives in the pure i18n core; the useI18n re-render hook lives in I18nContext.
          if (info.usedT) {
            const idxPath = nodePath.join(REPO_ROOT, 'constants', 'i18n', 'index.ts');
            const imp = t.importDeclaration(
              [t.importSpecifier(t.identifier(T_LOCAL), t.identifier('T'))],
              t.stringLiteral(relImport(info.file, idxPath)),
            );
            programPath.unshiftContainer('body', imp);
          }
          if (info.usedUseI18n) {
            const hookPath = nodePath.join(REPO_ROOT, 'context', 'useI18n.ts');
            const imp = t.importDeclaration(
              [t.importSpecifier(t.identifier(USE_I18N_LOCAL), t.identifier('useI18n'))],
              t.stringLiteral(relImport(info.file, hookPath)),
            );
            programPath.unshiftContainer('body', imp);
          }
          if (info.needGetScalar) {
            const copyPath = nodePath.join(REPO_ROOT, 'constants', 'i18n', 'copy.ts');
            const imp = t.importDeclaration(
              [t.importSpecifier(t.identifier(GET_SCALAR_LOCAL), t.identifier('getScalarCopy'))],
              t.stringLiteral(relImport(info.file, copyPath)),
            );
            programPath.unshiftContainer('body', imp);
          }
        },
      },

      ImportDeclaration(path, state) {
        const info = state.jiyad;
        if (!info || !info.active) return;
        const src = path.node.source.value;
        if (typeof src !== 'string') return;
        const m = /^(\.\.?\/)+constants\/(\w+)(?:\.ts)?$/.exec(src);
        if (!m) return;
        const mod = m[2];
        const wrapper = COPY_WRAPPERS[mod];
        if (!wrapper) return;
        const targetAbs = nodePath.join(REPO_ROOT, wrapper + '.ts');
        path.node.source.value = relImport(info.file, targetAbs);
        if (mod === 'copy' && info.scalars && info.scalars.size > 0) {
          const kept = [];
          for (const spec of path.node.specifiers) {
            if (t.isImportSpecifier(spec)) {
              const importedName = t.isIdentifier(spec.imported) ? spec.imported.name : String(spec.imported.value);
              if (info.scalars.has(importedName)) {
                const localName = spec.local.name;
                info.scalarLocals.set(localName, importedName);
                info.needGetScalar = true;
                continue;
              }
            }
            kept.push(spec);
          }
          if (kept.length === 0) path.remove();
          else path.node.specifiers = kept;
        }
      },

      ReferencedIdentifier(path, state) {
        const info = state.jiyad;
        if (!info || !info.active || info.scalarLocals.size === 0) return;
        const name = path.node.name;
        if (!info.scalarLocals.has(name)) return;
        const parent = path.parent;
        if (t.isObjectProperty(parent) && parent.key === path.node && !parent.computed) {
          if (parent.shorthand && parent.value === path.node) {
            const exportName = info.scalarLocals.get(name);
            parent.shorthand = false;
            parent.value = t.callExpression(t.identifier(GET_SCALAR_LOCAL), [t.stringLiteral(exportName)]);
            info.needGetScalar = true;
          }
          return;
        }
        if (t.isMemberExpression(parent) && parent.property === path.node && !parent.computed) return;
        if (t.isImportSpecifier(parent) || t.isExportSpecifier(parent)) return;
        const exportName = info.scalarLocals.get(name);
        info.needGetScalar = true;
        path.replaceWith(
          t.callExpression(t.identifier(GET_SCALAR_LOCAL), [t.stringLiteral(exportName)]),
        );
      },

      JSXText(path, state) {
        const info = state.jiyad;
        if (!info || !info.active) return;
        const raw = path.node.value;
        const norm = raw.replace(/\s+/g, ' ').trim();
        if (!norm || SVG_PATH_LIKE.test(norm) || !Object.prototype.hasOwnProperty.call(info.dict, norm)) return;
        info.usedT = true;
        path.replaceWith(
          t.jsxExpressionContainer(
            t.callExpression(t.identifier(T_LOCAL), [t.stringLiteral(norm)]),
          ),
        );
      },

      JSXAttribute(path, state) {
        const info = state.jiyad;
        if (!info || !info.active) return;
        const name = t.isJSXIdentifier(path.node.name) ? path.node.name.name : null;
        if (!name || !UI_ATTRS.has(name)) return;
        const val = path.node.value;
        if (!val || !t.isStringLiteral(val)) return;
        const s = val.value.trim();
        if (!s || !Object.prototype.hasOwnProperty.call(info.dict, s)) return;
        info.usedT = true;
        path.node.value = t.jsxExpressionContainer(
          t.callExpression(t.identifier(T_LOCAL), [t.stringLiteral(s)]),
        );
      },

      StringLiteral(path, state) {
        const info = state.jiyad;
        if (!info || !info.active) return;
        const val = path.node.value;
        if (!val || val.trim() !== val || SVG_PATH_LIKE.test(val) || !Object.prototype.hasOwnProperty.call(info.dict, val)) return;

        const parent = path.parent;
        if (t.isImportDeclaration(parent) || t.isExportDeclaration(parent) || t.isExportAllDeclaration(parent)) return;
        if (t.isJSXAttribute(parent)) return;
        if (t.isObjectProperty(parent) && parent.key === path.node && !parent.computed) return;
        if (t.isObjectMethod(parent) && parent.key === path.node && !parent.computed) return;
        if (t.isClassMethod(parent) && parent.key === path.node && !parent.computed) return;
        if (t.isMemberExpression(parent) && parent.property === path.node && !parent.computed) return;
        if (t.isOptionalMemberExpression(parent) && parent.property === path.node && !parent.computed) return;
        if (t.isBinaryExpression(parent)) return;
        if (t.isSwitchCase(parent) && parent.test === path.node) return;
        if (t.isTSLiteralType(parent)) return;
        if (t.isCallExpression(parent) && parent.callee === path.node) return;
        if (t.isCallExpression(parent) && t.isIdentifier(parent.callee, { name: T_LOCAL })) return;
        if (t.isCallExpression(parent) && t.isIdentifier(parent.callee, { name: 'require' }) && parent.arguments[0] === path.node) return;
        if (t.isTSEnumMember(parent)) return;
        if (t.isExportSpecifier(parent)) return;
        if (t.isImportSpecifier(parent)) return;
        if (t.isObjectProperty(parent) && parent.value === path.node) {
          const k = t.isIdentifier(parent.key) ? parent.key.name : t.isStringLiteral(parent.key) ? parent.key.value : '';
          if (k && (NON_UI_PROPS.has(k) || NON_UI_STYLE_KEYS.has(k))) return;
        }
        // Skip strings inside StyleSheet.create({...})
        if (path.findParent((p) => t.isCallExpression(p.node) && t.isMemberExpression(p.node.callee) && t.isIdentifier(p.node.callee.object, { name: 'StyleSheet' }) && t.isIdentifier(p.node.callee.property, { name: 'create' }))) {
          return;
        }
        info.usedT = true;
        path.replaceWith(t.callExpression(t.identifier(T_LOCAL), [t.stringLiteral(val)]));
        path.skip();
      },

      TemplateLiteral(path, state) {
        const info = state.jiyad;
        if (!info || !info.active) return;
        if (path.node.expressions.length > 0) return;
        const q = path.node.quasis[0];
        const val = q && q.value && q.value.cooked;
        if (!val || SVG_PATH_LIKE.test(val) || !Object.prototype.hasOwnProperty.call(info.dict, val)) return;
        const parent = path.parent;
        if (t.isImportDeclaration(parent) || t.isExportDeclaration(parent)) return;
        if (t.isObjectProperty(parent) && parent.key === path.node) return;
        if (t.isBinaryExpression(parent) || t.isSwitchCase(parent)) return;
        info.usedT = true;
        path.replaceWith(t.callExpression(t.identifier(T_LOCAL), [t.stringLiteral(val)]));
        path.skip();
      },
    },
  };
};

