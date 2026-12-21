import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { palette, radius, spacing } from '@/constants/design-system';
import type { Alarm } from '@/types/alarm';

type AlarmCardProps = {
  alarm: Alarm;
  dark: boolean;
  isActive: boolean;
  onToggleEnabled: (value: boolean) => void;
  onEdit: () => void;
  onDelete: () => void;
  onPreview: () => void;
  onStop: () => void;
  onSnooze: () => void;
};

function asTime(value: number) {
  return value.toString().padStart(2, '0');
}

const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function formatRepeatDays(days: number[]) {
  if (days.length === 7) {
    return 'Every day';
  }

  return days.map((day) => DAY_SHORT[day]).join(', ');
}

export function AlarmCard({
  alarm,
  dark,
  isActive,
  onToggleEnabled,
  onEdit,
  onDelete,
  onPreview,
  onStop,
  onSnooze,
}: AlarmCardProps) {
  return (
    <View style={[styles.card, dark ? styles.cardDark : styles.cardLight]}>
      <View style={styles.topRow}>
        <Text style={[styles.time, dark ? styles.textLight : styles.textDark]}>
          {asTime(alarm.hour)}:{asTime(alarm.minute)}
        </Text>
        <Switch value={alarm.enabled} onValueChange={onToggleEnabled} />
      </View>

      <Text style={[styles.title, dark ? styles.textLight : styles.textDark]}>{alarm.title}</Text>
      <Text style={[styles.meta, dark ? styles.metaDark : styles.metaLight]}>
        {alarm.audio.name} {alarm.audio.estimatedDurationMs ? `• ${Math.round(alarm.audio.estimatedDurationMs / 1000)}s` : ''}
      </Text>
      <Text style={[styles.meta, dark ? styles.metaDark : styles.metaLight]}>
        {formatRepeatDays(alarm.repeatDays)} • Snooze {alarm.snoozeMinutes}m
      </Text>

      <View style={styles.actionsRow}>
        <Pressable style={[styles.button, dark ? styles.ghostDark : styles.ghostLight]} onPress={onEdit}>
          <Text style={[styles.buttonText, dark ? styles.textLight : styles.textDark]}>Edit</Text>
        </Pressable>

        <Pressable style={[styles.button, dark ? styles.ghostDark : styles.ghostLight]} onPress={onDelete}>
          <Text style={[styles.buttonText, dark ? styles.textLight : styles.textDark]}>Delete</Text>
        </Pressable>

        {!isActive ? (
          <Pressable style={[styles.button, styles.primary]} onPress={onPreview}>
            <Text style={styles.primaryText}>Preview</Text>
          </Pressable>
        ) : (
          <>
            <Pressable style={[styles.button, styles.snooze]} onPress={onSnooze}>
              <Text style={styles.primaryText}>Snooze</Text>
            </Pressable>
            <Pressable style={[styles.button, styles.stop]} onPress={onStop}>
              <Text style={styles.primaryText}>Stop</Text>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
  },
  cardLight: {
    backgroundColor: palette.glassLight,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
  },
  cardDark: {
    backgroundColor: palette.glassDark,
    borderWidth: 1,
    borderColor: 'rgba(116,160,255,0.24)',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  time: {
    fontSize: 44,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  meta: {
    fontSize: 13,
    fontWeight: '500',
  },
  metaLight: {
    color: palette.graphite,
  },
  metaDark: {
    color: '#B9C4E2',
  },
  textLight: {
    color: palette.snow,
  },
  textDark: {
    color: palette.ink,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  button: {
    borderRadius: radius.pill,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  ghostLight: {
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
  ghostDark: {
    backgroundColor: 'rgba(45,62,102,0.55)',
  },
  primary: {
    backgroundColor: palette.indigo,
  },
  stop: {
    backgroundColor: palette.coral,
  },
  snooze: {
    backgroundColor: palette.teal,
  },
  buttonText: {
    fontSize: 13,
    fontWeight: '700',
  },
  primaryText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
});
