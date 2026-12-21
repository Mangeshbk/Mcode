import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing } from '@/constants/design-system';

type SettingRowProps = {
  title: string;
  subtitle?: string;
  dark: boolean;
  rightNode: React.ReactNode;
};

export function SettingRow({ title, subtitle, dark, rightNode }: SettingRowProps) {
  return (
    <View style={[styles.wrapper, dark ? styles.dark : styles.light]}>
      <View style={styles.textWrap}>
        <Text style={[styles.title, dark ? styles.titleDark : styles.titleLight]}>{title}</Text>
        {subtitle ? <Text style={[styles.subtitle, dark ? styles.subDark : styles.subLight]}>{subtitle}</Text> : null}
      </View>
      <View>{rightNode}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  light: {
    backgroundColor: 'rgba(255,255,255,0.68)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
  },
  dark: {
    backgroundColor: 'rgba(13,20,35,0.62)',
    borderWidth: 1,
    borderColor: 'rgba(91,128,213,0.35)',
  },
  textWrap: {
    flexShrink: 1,
    gap: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
  },
  titleDark: {
    color: palette.snow,
  },
  titleLight: {
    color: palette.ink,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '500',
  },
  subDark: {
    color: '#A9BAD8',
  },
  subLight: {
    color: palette.graphite,
  },
});
