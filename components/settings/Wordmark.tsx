import React, { useMemo } from 'react';
import { StyleSheet, Text, useWindowDimensions } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { type } from '../../constants/theme';

/** Jiyad wordmark, tinted with the accent on dark themes and the text colour on light. */
export function Wordmark({ width }: { width?: number }) {
  const { colors, dark } = useTheme();
  const styles = useMemo(() => makeStyles(), []);
  const { width: screenW } = useWindowDimensions();
  const ink = dark ? colors.accent : colors.text;
  const size = Math.min(36, Math.round((width ?? screenW * 0.4) * 0.34));
  return (
    <Text
      style={[styles.mark, { color: ink, fontSize: size }]}
      numberOfLines={1}
      maxFontSizeMultiplier={1.35}
      accessibilityRole="header"
      accessibilityLabel="Jiyad"
    >
      Jiyad
    </Text>
  );
}

const makeStyles = () =>
  StyleSheet.create({
    mark: { ...type.heading, textAlign: 'center' },
  });
