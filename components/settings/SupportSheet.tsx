import React, { useMemo } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { useTheme } from '../../context/ThemeContext';
import { useEngineActions } from '../../context/EngineContext';
import { ThemeColors, radius, spacing, type } from '../../constants/theme';
import { SPONSORS_URL, aboutExtrasCopy } from '../../constants/aboutCopy';
import { Button, Sheet } from '../ui';
import { PixelIcon } from '../PixelIcon';
import { AppIconTile } from '../AppIconTile';

const copy = aboutExtrasCopy.support;
const SPONSORS_LABEL = SPONSORS_URL.replace(/^https?:\/\//, '');

async function copyText(text: string): Promise<boolean> {
  try {
    await Clipboard.setStringAsync(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * GitHub Sponsors, presented as a readable sponsor card rather than a bare link. The primary button opens
 * https://github.com/sponsors/SMSMy; if no browser takes the link, the URL is copied and reported instead.
 */
export function SupportSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { colors } = useTheme();
  const s = useMemo(() => makeStyles(colors), [colors]);
  const { showNotice } = useEngineActions();

  const openSponsors = () => {
    Linking.openURL(SPONSORS_URL).catch(async () => {
      const sp = copy.sponsors;
      showNotice({ message: (await copyText(SPONSORS_URL)) ? sp.linkCopied : sp.linkFailed(SPONSORS_URL) });
    });
  };

  return (
    <Sheet visible={visible} onClose={onClose} title={copy.sheetTitle}>
      <View style={s.body}>
        <Text style={s.intro}>{copy.intro}</Text>
        <View style={s.card}>
          <View style={s.head}>
            <View style={s.emblem}>
              <AppIconTile size={56} borderRadius={radius.lg} accessibilityLabel="Jiyad" />
              <View style={[s.heartBadge, { backgroundColor: colors.accent, borderColor: colors.bg }]}>
                <PixelIcon name="heart" size={16} color={colors.onAccent} />
              </View>
            </View>
            <View style={s.text}>
              <Text style={s.kicker}>{copy.sponsors.title}</Text>
              <Text style={s.title}>{copy.sponsors.cardTitle}</Text>
              <Text style={s.subtitle}>{copy.sponsors.cardBody}</Text>
            </View>
          </View>
          <View style={s.meta}>
            <PixelIcon name="link" size={16} color={colors.textMuted} />
            <Text style={s.url} numberOfLines={1}>
              {SPONSORS_LABEL}
            </Text>
            <Text style={s.schedule}>{copy.sponsors.subtitle}</Text>
          </View>
        </View>
        <Button label={copy.sponsors.cta} icon="heart" size="lg" fullWidth onPress={openSponsors} />
      </View>
    </Sheet>
  );
}

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    body: { gap: spacing.md, alignItems: 'stretch' },
    intro: { ...type.body, fontSize: type.size.base, lineHeight: 22, color: c.textMuted },
    card: {
      backgroundColor: c.bg,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: c.border,
      padding: spacing.lg,
      gap: spacing.md,
    },
    head: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    emblem: { width: 56, height: 56 },
    heartBadge: {
      position: 'absolute',
      right: -4,
      bottom: -4,
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: { flex: 1, minWidth: 0, gap: spacing.xs / 2 },
    kicker: { ...type.bodyStrong, fontSize: type.size.xs, color: c.accentText },
    title: { ...type.bodyStrong, fontSize: type.size.xl, lineHeight: 22, color: c.text },
    subtitle: { ...type.body, fontSize: type.size.sm, lineHeight: 18, color: c.textMuted },
    meta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      borderTopWidth: 1,
      borderTopColor: c.border,
      paddingTop: spacing.md,
    },
    url: { ...type.mono, fontSize: type.size.sm, color: c.textMuted, flex: 1 },
    schedule: { ...type.body, fontSize: type.size.xs, color: c.textMuted },
  });
