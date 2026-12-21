import React, { useMemo } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { ThemeColors, spacing, type } from '../constants/theme';
import { IconButton } from './ui';

const APP_ICON = require('../assets/icon.png');

export interface HeaderSelection {
  count: number;
  allSelected: boolean;
  onClose: () => void;
  onSelectAll: () => void;
}

export interface HeaderBarProps {
  /** Right-side IconButtons. Omit for a brand-only header. */
  actions?: React.ReactNode;
  /** When set, the header swaps to the multi-select layout. */
  selection?: HeaderSelection;
  /** Kept for callers (the Transfers tab passes it while downloading); the Jiyad emblem is static. */
  cruising?: boolean;
}

export function HeaderBar({ actions, selection }: HeaderBarProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  if (selection) {
    return (
      <View style={styles.bar}>
        <IconButton icon="close" accessibilityLabel="Exit selection" onPress={selection.onClose} />
        <Text style={styles.selectedText} accessibilityLiveRegion="polite">
          {`${selection.count} selected`}
        </Text>
        <IconButton
          icon="select"
          accessibilityLabel={selection.allSelected ? 'All selected' : 'Select all'}
          selected={selection.allSelected}
          color={selection.allSelected ? colors.accentText : colors.text}
          onPress={selection.onSelectAll}
        />
      </View>
    );
  }

  return (
    <View style={styles.bar}>
      <View style={styles.brand}>
        <Image source={APP_ICON} style={styles.emblem} resizeMode="contain" accessibilityLabel="Jiyad" />
        {/* A logo, not reading text: past this size it would run into the buttons on a narrow phone. */}
        <Text style={styles.brandTitle} numberOfLines={1} maxFontSizeMultiplier={1.35} accessibilityRole="header">
          MAGLEV
        </Text>
      </View>
      <View style={styles.actions}>{actions}</View>
    </View>
  );
}

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    bar: {
      minHeight: 56,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.sm,
      backgroundColor: c.bg,
      borderBottomWidth: 1,
      borderBottomColor: c.border,
    },
    brand: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingLeft: spacing.sm },
    emblem: { width: 28, height: 28, borderRadius: 7 },
    brandTitle: { ...type.brand, fontSize: type.size.base, color: c.text },
    actions: { flexDirection: 'row', alignItems: 'center' },
    selectedText: { ...type.bodyStrong, fontSize: type.size.xl, color: c.text, flex: 1, marginLeft: spacing.xs },
  });
