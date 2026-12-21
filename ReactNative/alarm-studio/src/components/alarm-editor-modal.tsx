import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";

import { SOFT_AUDIO_PRESETS } from "@/constants/audio-presets";
import { palette, radius, spacing } from "@/constants/design-system";
import { ALL_REPEAT_DAYS } from "@/context/alarm-context";
import type { Alarm, AlarmAudio } from "@/types/alarm";

const DAYS = ["S", "M", "T", "W", "T", "F", "S"];
const SNOOZE_OPTIONS = [5, 10, 15, 20];
const WEEKDAY_SET = [1, 2, 3, 4, 5];
const WEEKEND_SET = [0, 6];

function sameDays(left: number[], right: number[]) {
  if (left.length !== right.length) {
    return false;
  }

  return left.every((value, index) => value === right[index]);
}

type AlarmEditorModalProps = {
  visible: boolean;
  dark: boolean;
  initialAlarm?: Alarm;
  onClose: () => void;
  onPickCustomAudio: () => Promise<AlarmAudio | null>;
  onSave: (input: {
    title: string;
    hour: number;
    minute: number;
    repeatDays: number[];
    snoozeMinutes: number;
    enabled: boolean;
    audio: AlarmAudio;
  }) => void;
};

export function AlarmEditorModal({
  visible,
  dark,
  initialAlarm,
  onClose,
  onPickCustomAudio,
  onSave,
}: AlarmEditorModalProps) {
  const [label, setLabel] = useState(initialAlarm?.title ?? "My Alarm");
  const [date, setDate] = useState(() => {
    const date = new Date();
    date.setSeconds(0, 0);

    if (initialAlarm) {
      date.setHours(initialAlarm.hour);
      date.setMinutes(initialAlarm.minute);
    }

    return date;
  });
  const [enabled, setEnabled] = useState(initialAlarm?.enabled ?? true);
  const [repeatDays, setRepeatDays] = useState<number[]>(
    initialAlarm?.repeatDays?.length
      ? initialAlarm.repeatDays
      : ALL_REPEAT_DAYS,
  );
  const [snoozeMinutes, setSnoozeMinutes] = useState<number>(
    initialAlarm?.snoozeMinutes ?? 10,
  );
  const [customSnoozeInput, setCustomSnoozeInput] = useState<string>(
    String(initialAlarm?.snoozeMinutes ?? 10),
  );
  const [audio, setAudio] = useState<AlarmAudio>(
    initialAlarm?.audio ?? SOFT_AUDIO_PRESETS[0],
  );

  const isEveryday = sameDays(repeatDays, ALL_REPEAT_DAYS);
  const isWeekdays = sameDays(repeatDays, WEEKDAY_SET);
  const isWeekend = sameDays(repeatDays, WEEKEND_SET);

  const applyCustomSnooze = () => {
    const parsed = Number.parseInt(customSnoozeInput, 10);
    if (Number.isNaN(parsed)) {
      setCustomSnoozeInput(String(snoozeMinutes));
      return;
    }

    const clamped = Math.max(1, Math.min(60, parsed));
    setSnoozeMinutes(clamped);
    setCustomSnoozeInput(String(clamped));
  };

  const handlePickCustom = async () => {
    const selection = await onPickCustomAudio();
    if (selection) {
      setAudio(selection);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType='slide'
      onRequestClose={onClose}
      transparent
    >
      <View style={styles.overlay}>
        <View
          style={[styles.sheet, dark ? styles.sheetDark : styles.sheetLight]}
        >
          <View style={styles.header}>
            <Text
              style={[
                styles.headerTitle,
                dark ? styles.darkText : styles.lightText,
              ]}
            >
              {initialAlarm ? "Edit Alarm" : "Create Alarm"}
            </Text>
            <Pressable onPress={onClose}>
              <Text style={styles.closeBtn}>Close</Text>
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.section}>
              <Text
                style={[styles.label, dark ? styles.subDark : styles.subLight]}
              >
                Alarm name
              </Text>
              <TextInput
                value={label}
                onChangeText={setLabel}
                placeholder='Morning Reset'
                placeholderTextColor={dark ? "#7B8DB3" : "#8A93A3"}
                style={[
                  styles.input,
                  dark ? styles.inputDark : styles.inputLight,
                  dark ? styles.darkText : styles.lightText,
                ]}
              />
            </View>

            <View style={styles.section}>
              <Text
                style={[styles.label, dark ? styles.subDark : styles.subLight]}
              >
                Time
              </Text>
              <View style={styles.timeRow}>
                <DateTimePicker
                  mode='time'
                  value={date}
                  display={Platform.OS === "ios" ? "spinner" : "default"}
                  onValueChange={(_, value) => {
                    setDate(value);
                  }}
                />
              </View>
            </View>

            <View style={styles.sectionInline}>
              <Text
                style={[styles.label, dark ? styles.subDark : styles.subLight]}
              >
                Enabled
              </Text>
              <Switch value={enabled} onValueChange={setEnabled} />
            </View>

            <View style={styles.section}>
              <Text
                style={[styles.label, dark ? styles.subDark : styles.subLight]}
              >
                Repeat days
              </Text>
              <View style={styles.presetGrid}>
                <Pressable
                  style={[
                    styles.preset,
                    dark ? styles.presetDark : styles.presetLight,
                    isEveryday && styles.presetSelected,
                  ]}
                  onPress={() => setRepeatDays(ALL_REPEAT_DAYS)}
                >
                  <Text
                    style={[
                      styles.presetText,
                      dark ? styles.darkText : styles.lightText,
                    ]}
                  >
                    Every day
                  </Text>
                </Pressable>
                <Pressable
                  style={[
                    styles.preset,
                    dark ? styles.presetDark : styles.presetLight,
                    isWeekdays && styles.presetSelected,
                  ]}
                  onPress={() => setRepeatDays(WEEKDAY_SET)}
                >
                  <Text
                    style={[
                      styles.presetText,
                      dark ? styles.darkText : styles.lightText,
                    ]}
                  >
                    Weekdays
                  </Text>
                </Pressable>
                <Pressable
                  style={[
                    styles.preset,
                    dark ? styles.presetDark : styles.presetLight,
                    isWeekend && styles.presetSelected,
                  ]}
                  onPress={() => setRepeatDays(WEEKEND_SET)}
                >
                  <Text
                    style={[
                      styles.presetText,
                      dark ? styles.darkText : styles.lightText,
                    ]}
                  >
                    Weekend
                  </Text>
                </Pressable>
              </View>
              <View style={styles.presetGrid}>
                {DAYS.map((day, index) => {
                  const selected = repeatDays.includes(index);
                  return (
                    <Pressable
                      key={`${day}-${index}`}
                      style={[
                        styles.dayChip,
                        dark ? styles.presetDark : styles.presetLight,
                        selected && styles.presetSelected,
                      ]}
                      onPress={() => {
                        if (selected) {
                          const next = repeatDays.filter(
                            (value) => value !== index,
                          );
                          if (next.length > 0) {
                            setRepeatDays(next);
                          }
                          return;
                        }

                        setRepeatDays(
                          [...repeatDays, index].sort((a, b) => a - b),
                        );
                      }}
                    >
                      <Text
                        style={[
                          styles.presetText,
                          dark ? styles.darkText : styles.lightText,
                        ]}
                      >
                        {day}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.section}>
              <Text
                style={[styles.label, dark ? styles.subDark : styles.subLight]}
              >
                Snooze interval
              </Text>
              <View style={styles.presetGrid}>
                {SNOOZE_OPTIONS.map((option) => {
                  const selected = snoozeMinutes === option;
                  return (
                    <Pressable
                      key={`snooze-${option}`}
                      style={[
                        styles.snoozeChip,
                        dark ? styles.presetDark : styles.presetLight,
                        selected && styles.presetSelected,
                      ]}
                      onPress={() => {
                        setSnoozeMinutes(option);
                        setCustomSnoozeInput(String(option));
                      }}
                    >
                      <Text
                        style={[
                          styles.presetText,
                          dark ? styles.darkText : styles.lightText,
                        ]}
                      >
                        {option}m
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              <View style={styles.customSnoozeWrap}>
                <Text
                  style={[
                    styles.customSnoozeText,
                    dark ? styles.subDark : styles.subLight,
                  ]}
                >
                  Custom (1-60 min)
                </Text>
                <TextInput
                  value={customSnoozeInput}
                  onChangeText={(value) =>
                    setCustomSnoozeInput(value.replace(/[^0-9]/g, ""))
                  }
                  onEndEditing={applyCustomSnooze}
                  keyboardType='number-pad'
                  maxLength={2}
                  style={[
                    styles.customSnoozeInput,
                    dark ? styles.inputDark : styles.inputLight,
                    dark ? styles.darkText : styles.lightText,
                  ]}
                />
              </View>
            </View>

            <View style={styles.section}>
              <Text
                style={[styles.label, dark ? styles.subDark : styles.subLight]}
              >
                Soft music presets
              </Text>
              <View style={styles.presetGrid}>
                {SOFT_AUDIO_PRESETS.map((preset) => {
                  const selected = audio.id === preset.id;
                  return (
                    <Pressable
                      key={preset.id}
                      style={[
                        styles.preset,
                        dark ? styles.presetDark : styles.presetLight,
                        selected && styles.presetSelected,
                      ]}
                      onPress={() => setAudio(preset)}
                    >
                      <Text
                        style={[
                          styles.presetText,
                          dark ? styles.darkText : styles.lightText,
                        ]}
                      >
                        {preset.name}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.section}>
              <Text
                style={[styles.label, dark ? styles.subDark : styles.subLight]}
              >
                Custom audio file
              </Text>
              <Pressable
                style={[
                  styles.pickBtn,
                  dark ? styles.pickDark : styles.pickLight,
                ]}
                onPress={handlePickCustom}
              >
                <Text
                  style={[
                    styles.pickText,
                    dark ? styles.darkText : styles.lightText,
                  ]}
                >
                  Select from device
                </Text>
              </Pressable>
              <Text
                style={[
                  styles.currentAudio,
                  dark ? styles.subDark : styles.subLight,
                ]}
              >
                Selected: {audio.name}
              </Text>
            </View>
          </ScrollView>

          <Pressable
            style={styles.saveBtn}
            onPress={() =>
              onSave({
                title: label.trim() || "Alarm",
                hour: date.getHours(),
                minute: date.getMinutes(),
                repeatDays,
                snoozeMinutes: Math.max(1, Math.min(60, snoozeMinutes)),
                enabled,
                audio,
              })
            }
          >
            <Text style={styles.saveText}>Save Alarm</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.36)",
  },
  sheet: {
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    maxHeight: "86%",
    paddingBottom: spacing.lg,
  },
  sheetLight: {
    backgroundColor: "#F8FCFF",
  },
  sheetDark: {
    backgroundColor: "#091327",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
  },
  closeBtn: {
    color: palette.coral,
    fontWeight: "700",
  },
  content: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.md,
  },
  section: {
    gap: spacing.sm,
  },
  sectionInline: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    fontWeight: "700",
  },
  input: {
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    fontSize: 16,
    fontWeight: "600",
  },
  inputLight: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
  },
  inputDark: {
    backgroundColor: "#111F3B",
    borderColor: "#253860",
  },
  timeRow: {
    alignItems: "flex-start",
  },
  presetGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  preset: {
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
  },
  dayChip: {
    minWidth: 42,
    alignItems: "center",
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
  },
  snoozeChip: {
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    minWidth: 58,
    alignItems: "center",
  },
  customSnoozeWrap: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  customSnoozeText: {
    fontSize: 12,
    fontWeight: "600",
  },
  customSnoozeInput: {
    width: 72,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    textAlign: "center",
    fontSize: 15,
    fontWeight: "700",
  },
  presetLight: {
    borderColor: "#D1D5DB",
    backgroundColor: "#FFFFFF",
  },
  presetDark: {
    borderColor: "#355389",
    backgroundColor: "#101D37",
  },
  presetSelected: {
    borderColor: palette.indigo,
    borderWidth: 2,
  },
  presetText: {
    fontSize: 13,
    fontWeight: "700",
  },
  pickBtn: {
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: "center",
  },
  pickLight: {
    backgroundColor: "#EAEEFF",
  },
  pickDark: {
    backgroundColor: "#1D2B51",
  },
  pickText: {
    fontWeight: "700",
  },
  currentAudio: {
    fontSize: 12,
  },
  saveBtn: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: palette.indigo,
    paddingVertical: spacing.md,
    alignItems: "center",
  },
  saveText: {
    color: "#FFF",
    fontWeight: "800",
    fontSize: 16,
  },
  darkText: {
    color: palette.snow,
  },
  lightText: {
    color: palette.ink,
  },
  subDark: {
    color: "#A9BAD8",
  },
  subLight: {
    color: palette.graphite,
  },
});
