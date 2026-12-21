/**
 * Launcher icons the user can pick (Settings > Appearance > App icon). Pure data, no imports, so node tests
 * can load it. The same ids, in the same order, live in scripts/build-app-icons.py, plugins/withAppIcons.js,
 * AppIconManager.kt and assets/app-icons/previews.ts; scripts/test-app-icons.js fails when they drift.
 */
export type AppIconGroup = 'train' | 'm' | 'extra';

export interface AppIconInfo {
  id: string;
  name: string;
  group: AppIconGroup;
}

export const DEFAULT_APP_ICON = 'teal';

export const APP_ICONS: readonly AppIconInfo[] = [
  { id: 'teal', name: 'Teal', group: 'train' },
  { id: 'all-dark', name: 'All Dark', group: 'train' },
  { id: 'lime', name: 'Lime', group: 'train' },
  { id: 'cyan', name: 'Cyan', group: 'train' },
  { id: 'mono', name: 'Mono', group: 'train' },
  { id: 'mono-black', name: 'Mono Black', group: 'train' },
  { id: 'mono-white', name: 'Mono White', group: 'train' },
  { id: 'mono-gray', name: 'Mono Gray', group: 'train' },
  { id: 'm-keycap-teal', name: 'Horse Frame Teal', group: 'm' },
  { id: 'm-keycap-lime', name: 'Horse Frame Lime', group: 'm' },
  { id: 'm-keycap-light', name: 'Horse Frame Light', group: 'm' },
  { id: 'm-keycap-mono', name: 'Horse Frame Mono', group: 'm' },
  { id: 'm-keycap-cyan', name: 'Horse Frame Cyan', group: 'm' },
  { id: 'm-bare-lime', name: 'Horse Badge Lime', group: 'm' },
  { id: 'm-bare-teal', name: 'Horse Badge Teal', group: 'm' },
  { id: 'm-bare-mono', name: 'Horse Badge Mono', group: 'm' },
  { id: 'nose', name: 'Horse Pixels Teal', group: 'extra' },
  { id: 'dash', name: 'Horse Pixels Dark', group: 'extra' },
  { id: 'crt', name: 'Horse Pixels CRT', group: 'extra' },
  { id: 'amber', name: 'Horse Pixels Amber', group: 'extra' },
];
