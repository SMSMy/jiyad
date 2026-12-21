/**
 * Font styles: Clean (default, Thmanyah Sans), Retro, Mono. Pure data, no imports, so node tests can load it.
 *
 * Screens never name a font file. They use semantic slots through `type` in constants/theme.ts:
 *   brand       the wordmark. Thmanyah Sans Bold in every style.
 *   heading     screen and sheet titles.
 *   mono        file names, sizes, speeds and other telemetry (tabular-nums).
 *   monoBold    the same, emphasised.
 *   body        copy.
 *   bodyStrong  emphasised copy.
 * `fontFamilies` maps each style to the font loaded under that name in app/_layout.tsx.
 */

export const FONT_STYLES = ['clean', 'retro', 'mono'] as const;
export type FontStyleName = (typeof FONT_STYLES)[number];
export const DEFAULT_FONT_STYLE: FontStyleName = 'clean';

/** Names the fonts are registered under (app/_layout.tsx loads one file per name). */
export const FONT_NAMES = {
  silkscreen: 'Silkscreen',
  spaceMono: 'SpaceMono',
  spaceMonoBold: 'SpaceMonoBold',
  thmanyahRegular: 'ThmanyahSans',
  thmanyahMedium: 'ThmanyahSansMedium',
  thmanyahBold: 'ThmanyahSansBold',
  /** The year share card's big number only (shareCardType in theme.ts). */
  thmanyahBlack: 'ThmanyahSansBlack',
} as const;

export const FONT_SLOTS = ['brand', 'heading', 'mono', 'monoBold', 'body', 'bodyStrong'] as const;
export type FontSlot = (typeof FONT_SLOTS)[number];

const N = FONT_NAMES;

export const fontFamilies: Record<FontStyleName, Record<FontSlot, string>> = {
  clean: {
    brand: N.thmanyahBold,
    heading: N.thmanyahBold,
    mono: N.thmanyahMedium,
    monoBold: N.thmanyahBold,
    body: N.thmanyahRegular,
    bodyStrong: N.thmanyahMedium,
  },
  retro: {
    brand: N.thmanyahBold,
    heading: N.silkscreen,
    mono: N.spaceMono,
    monoBold: N.spaceMonoBold,
    body: N.thmanyahRegular,
    bodyStrong: N.thmanyahMedium,
  },
  mono: {
    brand: N.thmanyahBold,
    heading: N.spaceMonoBold,
    mono: N.spaceMono,
    monoBold: N.spaceMonoBold,
    body: N.thmanyahRegular,
    bodyStrong: N.thmanyahMedium,
  },
};

/**
 * Glyph advance as a share of the font size, for sizing fixed-width value slots.
 * Space Mono is 612/1000 for every glyph. Thmanyah Sans Medium's widest telemetry strings
 * average ~0.55 em per glyph (measured from the OTFs), so 0.6 holds them.
 */
export const slotAdvance: Record<FontStyleName, number> = { clean: 0.6, retro: 0.612, mono: 0.612 };

/** Any stored or unknown value becomes a valid style. */
export function resolveFontStyle(raw: unknown): FontStyleName {
  return (FONT_STYLES as readonly unknown[]).includes(raw) ? (raw as FontStyleName) : DEFAULT_FONT_STYLE;
}
