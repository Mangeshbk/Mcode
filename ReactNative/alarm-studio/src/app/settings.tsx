import Slider from '@react-native-community/slider';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AmbientScene } from '@/components/ambient-scene';
import { SettingRow } from '@/components/setting-row';
import { palette, radius, spacing } from '@/constants/design-system';
import { useAlarmContext } from '@/context/alarm-context';
import type { ThemeMode } from '@/types/alarm';

const themeOptions: ThemeMode[] = ['system', 'light', 'dark'];

export default function SettingsScreen() {
  const { settings, updateSettings, resolvedTheme } = useAlarmContext();
  const dark = resolvedTheme === 'dark';

  return (
    <View style={[styles.root, dark ? styles.rootDark : styles.rootLight]}>
      <AmbientScene dark={dark} motionEnabled={settings.ambientMotion} />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={[styles.heading, dark ? styles.textLight : styles.textDark]}>Design and Behavior</Text>
          <Text style={[styles.subtitle, dark ? styles.subDark : styles.subLight]}>
            Control theme, alarm loudness, motion, and vibration behavior.
          </Text>

          <View style={styles.themeChooserWrap}>
            <Text style={[styles.sectionLabel, dark ? styles.subDark : styles.subLight]}>Theme mode</Text>
            <View style={[styles.themePills, dark ? styles.cardDark : styles.cardLight]}>
              {themeOptions.map((option) => {
                const selected = settings.themeMode === option;
                return (
                  <Pressable
                    key={option}
                    style={[styles.themePill, selected && styles.themePillSelected]}
                    onPress={() => {
                      void updateSettings({ themeMode: option });
                    }}>
                    <Text style={styles.themePillText}>{option.toUpperCase()}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <SettingRow
            title="Alarm volume"
            subtitle={`Current level: ${Math.round(settings.alarmVolume * 100)}%`}
            dark={dark}
            rightNode={
              <View style={styles.sliderWrap}>
                <Slider
                  minimumValue={0.1}
                  maximumValue={1}
                  value={settings.alarmVolume}
                  minimumTrackTintColor={palette.cyan}
                  maximumTrackTintColor={dark ? '#3D4F79' : '#C7D2E5'}
                  thumbTintColor={dark ? '#FFFFFF' : palette.indigo}
                  onSlidingComplete={(value) => {
                    void updateSettings({ alarmVolume: value });
                  }}
                  style={styles.slider}
                />
              </View>
            }
          />

          <SettingRow
            title="Ambient 3D motion"
            subtitle="Animated floating layers on dashboard"
            dark={dark}
            rightNode={
              <Switch
                value={settings.ambientMotion}
                onValueChange={(ambientMotion) => {
                  void updateSettings({ ambientMotion });
                }}
              />
            }
          />

          <SettingRow
            title="Notification vibration"
            subtitle="Vibrate when scheduled alarm notification appears"
            dark={dark}
            rightNode={
              <Switch
                value={settings.vibration}
                onValueChange={(vibration) => {
                  void updateSettings({ vibration });
                }}
              />
            }
          />

          <View style={[styles.noteCard, dark ? styles.cardDark : styles.cardLight]}>
            <Text style={[styles.noteTitle, dark ? styles.textLight : styles.textDark]}>Call-aware playback</Text>
            <Text style={[styles.noteBody, dark ? styles.subDark : styles.subLight]}>
              When a call is active, due alarms are queued. Playback starts automatically once the call ends.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  rootLight: {
    backgroundColor: palette.pearlLight,
  },
  rootDark: {
    backgroundColor: palette.obsidian,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  content: {
    paddingTop: spacing.md,
    paddingBottom: 110,
    gap: spacing.md,
  },
  heading: {
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    maxWidth: 520,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
  },
  themeChooserWrap: {
    marginTop: spacing.sm,
  },
  themePills: {
    borderRadius: radius.lg,
    padding: spacing.sm,
    flexDirection: 'row',
    gap: spacing.sm,
  },
  themePill: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: 'rgba(63,93,255,0.16)',
  },
  themePillSelected: {
    backgroundColor: palette.indigo,
  },
  themePillText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 0.7,
  },
  sliderWrap: {
    minWidth: 170,
    maxWidth: 220,
  },
  slider: {
    width: '100%',
    height: 30,
  },
  noteCard: {
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  noteBody: {
    fontSize: 13,
    lineHeight: 19,
  },
  textLight: {
    color: '#fff',
  },
  textDark: {
    color: palette.ink,
  },
  subDark: {
    color: '#A9BAD8',
  },
  subLight: {
    color: palette.graphite,
  },
  cardLight: {
    backgroundColor: palette.glassLight,
  },
  cardDark: {
    backgroundColor: palette.glassDark,
  },
});
