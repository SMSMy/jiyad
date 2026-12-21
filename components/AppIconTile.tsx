import React from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { APP_ICON_PREVIEWS, APP_ICON_PREVIEW_VIEWBOX } from '../assets/app-icons/previews';
import { DEFAULT_APP_ICON } from '../constants/appIcons';
import { normalizeAppIcon, useAppIconId } from '../utils/appIconState';

/** Draws one of the app icons as the launcher does (middle 72 of 108, clipped to the tile). */
export function AppIconArt({ id, size }: { id: string; size: number }) {
  const layers = APP_ICON_PREVIEWS[normalizeAppIcon(id)] ?? APP_ICON_PREVIEWS[DEFAULT_APP_ICON];
  return (
    <Svg width={size} height={size} viewBox={APP_ICON_PREVIEW_VIEWBOX}>
      {layers.map(([fill, d, evenOdd, transform], i) => (
        <Path key={i} d={d} fill={fill} fillRule={evenOdd ? 'evenodd' : undefined} transform={transform} />
      ))}
    </Svg>
  );
}

export interface AppIconTileProps {
  size: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  /** Draw one specific icon instead of the icon chosen in Settings. */
  id?: string;
}

/** The icon the user picked in Settings > Appearance, for in-app emblems and previews. */
export function AppIconTile({ size, borderRadius = 0, style, accessibilityLabel, id }: AppIconTileProps) {
  const selected = useAppIconId();
  return (
    <View
      style={[style, { width: size, height: size, borderRadius, overflow: 'hidden' }]}
      accessible={accessibilityLabel ? true : undefined}
      accessibilityRole={accessibilityLabel ? 'image' : undefined}
      accessibilityLabel={accessibilityLabel}
    >
      <AppIconArt id={id ?? selected} size={size} />
    </View>
  );
}
