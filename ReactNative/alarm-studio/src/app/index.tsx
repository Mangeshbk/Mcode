import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AlarmCard } from '@/components/alarm-card';
import { AlarmEditorModal } from '@/components/alarm-editor-modal';
import { AmbientScene } from '@/components/ambient-scene';
import { palette, radius, spacing } from '@/constants/design-system';
import { makeDefaultAlarm, useAlarmContext } from '@/context/alarm-context';
import type { Alarm } from '@/types/alarm';

export default function AlarmDashboard() {
  const {
    alarms,
    addAlarm,
    updateAlarm,
    removeAlarm,
    playAlarmNow,
    stopActiveAlarm,
    snoozeAlarm,
    pickCustomAudio,
    activeAlarmId,
    settings,
    isInCall,
    resolvedTheme,
  } =
    useAlarmContext();
  const dark = resolvedTheme === 'dark';

  const [editorVisible, setEditorVisible] = useState(false);
  const [editingAlarm, setEditingAlarm] = useState<Alarm | undefined>(undefined);

  const sortedAlarms = useMemo(
    () =>
      [...alarms].sort((a, b) => {
        if (a.hour !== b.hour) {
          return a.hour - b.hour;
        }
        return a.minute - b.minute;
      }),
    [alarms]
  );

  return (
    <View style={[styles.root, dark ? styles.rootDark : styles.rootLight]}>
      <AmbientScene dark={dark} motionEnabled={settings.ambientMotion} />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.hero}>
            <Text style={[styles.heading, dark ? styles.textLight : styles.textDark]}>Alarm Studio</Text>
            <Text style={[styles.subheading, dark ? styles.subDark : styles.subLight]}>
              Schedule multiple alarms, choose custom audio, and auto-stop when each track completes.
            </Text>
          </View>

          {isInCall ? (
            <View style={styles.callout}>
              <Text style={styles.calloutText}>Call in progress: due alarms are queued and play after call ends.</Text>
            </View>
          ) : null}

          <Pressable
            style={styles.addButton}
            onPress={() => {
              setEditingAlarm(undefined);
              setEditorVisible(true);
            }}>
            <Text style={styles.addButtonText}>+ Add Alarm</Text>
          </Pressable>

          {sortedAlarms.length === 0 ? (
            <View style={[styles.emptyCard, dark ? styles.cardDark : styles.cardLight]}>
              <Text style={[styles.emptyTitle, dark ? styles.textLight : styles.textDark]}>No alarms yet</Text>
              <Text style={[styles.emptySub, dark ? styles.subDark : styles.subLight]}>
                Create your first alarm and pick a soothing sound.
              </Text>
              <Pressable
                style={styles.quickCreateBtn}
                onPress={async () => {
                  await addAlarm(makeDefaultAlarm());
                }}>
                <Text style={styles.quickCreateText}>Quick Create (+2 min)</Text>
              </Pressable>
            </View>
          ) : null}

          <View style={styles.list}>
            {sortedAlarms.map((alarm) => (
              <AlarmCard
                key={alarm.id}
                alarm={alarm}
                dark={dark}
                isActive={activeAlarmId === alarm.id}
                onToggleEnabled={(enabled) => {
                  void updateAlarm(alarm.id, { enabled });
                }}
                onEdit={() => {
                  setEditingAlarm(alarm);
                  setEditorVisible(true);
                }}
                onDelete={() => {
                  void removeAlarm(alarm.id);
                }}
                onPreview={() => {
                  void playAlarmNow(alarm.id);
                }}
                onStop={() => {
                  void stopActiveAlarm();
                }}
                onSnooze={() => {
                  void snoozeAlarm(alarm.id);
                }}
              />
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>

      {editorVisible ? (
        <AlarmEditorModal
          key={editingAlarm?.id ?? 'new'}
          visible={editorVisible}
          dark={dark}
          initialAlarm={editingAlarm}
          onClose={() => setEditorVisible(false)}
          onPickCustomAudio={pickCustomAudio}
          onSave={(input) => {
            if (editingAlarm) {
              void updateAlarm(editingAlarm.id, input);
            } else {
              void addAlarm(input);
            }
            setEditorVisible(false);
          }}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  rootLight: {
    backgroundColor: palette.pearlLight,
  },
  rootDark: {
    backgroundColor: palette.obsidian,
  },
  content: {
    paddingBottom: 110,
    gap: spacing.md,
  },
  hero: {
    marginTop: spacing.md,
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  heading: {
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: 1.6,
  },
  subheading: {
    fontSize: 14,
    lineHeight: 22,
    maxWidth: 460,
    fontWeight: '500',
  },
  textLight: {
    color: palette.snow,
  },
  textDark: {
    color: palette.ink,
  },
  subLight: {
    color: palette.graphite,
  },
  subDark: {
    color: '#A9BAD8',
  },
  callout: {
    borderRadius: radius.md,
    backgroundColor: 'rgba(255,127,106,0.2)',
    borderColor: 'rgba(255,127,106,0.4)',
    borderWidth: 1,
    padding: spacing.sm,
  },
  calloutText: {
    color: '#FFE1DB',
    fontWeight: '700',
    fontSize: 12,
  },
  addButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: palette.violetInk,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(150,183,255,0.45)',
  },
  addButtonText: {
    color: palette.snow,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  emptyCard: {
    marginTop: spacing.md,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  cardLight: {
    backgroundColor: palette.glassLight,
  },
  cardDark: {
    backgroundColor: palette.glassDark,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '800',
  },
  emptySub: {
    fontSize: 13,
  },
  quickCreateBtn: {
    marginTop: spacing.sm,
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    backgroundColor: palette.indigo,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  quickCreateText: {
    color: '#FFF',
    fontWeight: '700',
  },
  list: {
    gap: spacing.md,
    marginTop: spacing.sm,
  },
});
