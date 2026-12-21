import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { usePathname, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSettings } from '../../context/SettingsContext';
import { useTheme } from '../../context/ThemeContext';
import { useI18n } from '../../context/I18nContext';
import { ThemeColors, radius, spacing, type } from '../../constants/theme';
import { TAB_BAR_HEIGHT } from '../tabBarStyle';
import { PixelIcon } from '../PixelIcon';
import { PressableScale } from '../ui';

/** Floating pill shown in Advanced Mode so seniors can jump back to Jiyad's one-tap Simple Mode. */
export function ReturnToSimpleButton() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();
  const { settings, updateSettings } = useSettings();
  const { lang } = useI18n();
  if (settings.uiMode !== 'advanced' || pathname === '/simple') return null;
  const isAr = lang === 'ar';
  // Sit above the bottom tab bar (TAB_BAR_HEIGHT + insets.bottom) so it never covers the tabs underneath.
  return (
    <View style={[styles.wrap, { bottom: insets.bottom + TAB_BAR_HEIGHT + spacing.md }]} pointerEvents="box-none">
      <PressableScale
        onPress={() => {
          updateSettings({ uiMode: 'simple' });
          router.replace('/simple');
        }}
        haptic="select"
        accessibilityRole="button"
        accessibilityLabel={isAr ? 'العودة إلى واجهة التحميل البسيطة' : 'Return to Simple Mode'}
        style={styles.pill}
      >
        <PixelIcon name="download" size={20} color={colors.onAccent} />
        <Text style={styles.label}>{isAr ? 'العودة للواجهة البسيطة' : 'Back to Simple Mode'}</Text>
      </PressableScale>
    </View>
  );
}

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    wrap: {
      position: 'absolute',
      left: 0,
      right: 0,
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
    },
    pill: {
      minHeight: 48,
      paddingHorizontal: spacing.xl,
      borderRadius: radius.pill,
      backgroundColor: c.accent,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      borderWidth: 1,
      borderColor: c.accent,
    },
    label: { ...type.bodyStrong, fontSize: type.size.lg, color: c.onAccent },
  });
