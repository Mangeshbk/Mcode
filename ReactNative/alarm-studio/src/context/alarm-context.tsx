import AsyncStorage from "@react-native-async-storage/async-storage";
import { createAudioPlayer, setAudioModeAsync } from "expo-audio";
import * as DocumentPicker from "expo-document-picker";
import * as FileSystem from "expo-file-system/legacy";
import * as Notifications from "expo-notifications";
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ColorSchemeName, Platform, useColorScheme } from "react-native";

import { DEFAULT_PRESET, SOFT_AUDIO_PRESETS } from "@/constants/audio-presets";
import type {
  Alarm,
  AlarmAudio,
  AlarmSettings,
  ThemeMode,
} from "@/types/alarm";

const ALARMS_STORAGE_KEY = "alarm-studio/alarms";
const SETTINGS_STORAGE_KEY = "alarm-studio/settings";
const ALARM_FILE_DIRECTORY = `${FileSystem.documentDirectory}alarm-audio`;
const MISSED_RECOVERY_WINDOW_MS = 15 * 60 * 1000;

const defaultSettings: AlarmSettings = {
  themeMode: "system",
  alarmVolume: 0.85,
  ambientMotion: true,
  vibration: true,
};

const ALL_REPEAT_DAYS = [0, 1, 2, 3, 4, 5, 6];

type CallDetectorInstance = {
  dispose?: () => void;
};

type CallDetectorCtor = new (
  callback: (event: string) => void,
  readPhoneNumberAndroid?: boolean,
  permissionDeniedCallback?: (error: unknown) => void,
  permissionMessage?: {
    title: string;
    message: string;
  },
) => CallDetectorInstance;

function loadCallDetectorManager(): CallDetectorCtor | null {
  // This package is unstable on recent iOS RN runtimes; keep call detection disabled on iOS.
  if (Platform.OS === "ios") {
    return null;
  }

  try {
    const moduleValue = require("react-native-call-detection");
    const candidate =
      moduleValue?.default ?? moduleValue?.CallDetectorManager ?? moduleValue;

    return typeof candidate === "function"
      ? (candidate as CallDetectorCtor)
      : null;
  } catch {
    return null;
  }
}

type AlarmInput = Omit<
  Alarm,
  "id" | "createdAt" | "lastFiredMinuteKey" | "lastTriggeredAt"
>;

type AlarmContextValue = {
  alarms: Alarm[];
  settings: AlarmSettings;
  isInCall: boolean;
  activeAlarmId: string | null;
  resolvedTheme: Exclude<ColorSchemeName, null>;
  addAlarm: (alarm: AlarmInput) => Promise<void>;
  updateAlarm: (alarmId: string, patch: Partial<Alarm>) => Promise<void>;
  removeAlarm: (alarmId: string) => Promise<void>;
  playAlarmNow: (alarmId: string) => Promise<void>;
  stopActiveAlarm: () => Promise<void>;
  snoozeAlarm: (alarmId?: string) => Promise<void>;
  pickCustomAudio: () => Promise<AlarmAudio | null>;
  updateSettings: (patch: Partial<AlarmSettings>) => Promise<void>;
};

const AlarmContext = createContext<AlarmContextValue | null>(null);

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

function minuteKey(date: Date) {
  return [
    date.getFullYear(),
    date.getMonth() + 1,
    date.getDate(),
    date.getHours(),
    date.getMinutes(),
  ].join("-");
}

function createId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}-${Date.now().toString(36)}`;
}

function normalizeRepeatDays(input: unknown): number[] {
  if (!Array.isArray(input)) {
    return ALL_REPEAT_DAYS;
  }

  const days = input
    .map((value) => Number(value))
    .filter((value) => Number.isInteger(value) && value >= 0 && value <= 6);

  const unique = [...new Set(days)].sort((a, b) => a - b);
  return unique.length > 0 ? unique : ALL_REPEAT_DAYS;
}

function normalizeAlarm(raw: Partial<Alarm>): Alarm {
  return {
    id: raw.id ?? createId("alarm"),
    title: raw.title ?? "Alarm",
    hour: typeof raw.hour === "number" ? raw.hour : new Date().getHours(),
    minute:
      typeof raw.minute === "number" ? raw.minute : new Date().getMinutes(),
    repeatDays: normalizeRepeatDays(raw.repeatDays),
    snoozeMinutes: Math.max(1, Math.min(60, Number(raw.snoozeMinutes ?? 10))),
    enabled: raw.enabled ?? true,
    audio: raw.audio ?? DEFAULT_PRESET,
    createdAt: raw.createdAt ?? Date.now(),
    lastFiredMinuteKey: raw.lastFiredMinuteKey,
    lastTriggeredAt: raw.lastTriggeredAt,
  };
}

function scheduledDateForDay(alarm: Alarm, reference: Date) {
  const scheduled = new Date(reference);
  scheduled.setSeconds(0, 0);
  scheduled.setHours(alarm.hour);
  scheduled.setMinutes(alarm.minute);
  return scheduled;
}

function canRunOnDate(alarm: Alarm, date: Date) {
  return alarm.repeatDays.includes(date.getDay());
}

async function ensureAlarmAudioDir() {
  const dirInfo = await FileSystem.getInfoAsync(ALARM_FILE_DIRECTORY);
  if (!dirInfo.exists) {
    await FileSystem.makeDirectoryAsync(ALARM_FILE_DIRECTORY, {
      intermediates: true,
    });
  }
}

export function AlarmProvider({ children }: PropsWithChildren) {
  const systemScheme = useColorScheme();
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const [settings, setSettings] = useState<AlarmSettings>(defaultSettings);
  const [activeAlarmId, setActiveAlarmId] = useState<string | null>(null);
  const [isInCall, setIsInCall] = useState(false);

  const alarmsRef = useRef<Alarm[]>([]);
  const settingsRef = useRef<AlarmSettings>(defaultSettings);
  const activeAlarmIdRef = useRef<string | null>(null);
  const isInCallRef = useRef(false);

  const isBootstrappedRef = useRef(false);
  const activeSoundRef = useRef<ReturnType<typeof createAudioPlayer> | null>(
    null,
  );
  const activeSoundSubscriptionRef = useRef<{ remove: () => void } | null>(
    null,
  );
  const playbackQueueRef = useRef<string[]>([]);
  const callDetectorRef = useRef<CallDetectorInstance | null>(null);
  const tickerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const scheduledNotificationsRef = useRef<Map<string, string[]>>(new Map());
  const snoozeTimersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(
    new Map(),
  );
  const snoozeNotificationsRef = useRef<Map<string, string>>(new Map());

  const resolvedTheme: Exclude<ColorSchemeName, null> = useMemo(() => {
    if (settings.themeMode === "system") {
      return systemScheme ?? "light";
    }
    return settings.themeMode;
  }, [settings.themeMode, systemScheme]);

  useEffect(() => {
    alarmsRef.current = alarms;
  }, [alarms]);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    activeAlarmIdRef.current = activeAlarmId;
  }, [activeAlarmId]);

  useEffect(() => {
    isInCallRef.current = isInCall;
  }, [isInCall]);

  const clearPendingSnooze = useCallback(async (alarmId: string) => {
    const timer = snoozeTimersRef.current.get(alarmId);
    if (timer) {
      clearTimeout(timer);
      snoozeTimersRef.current.delete(alarmId);
    }

    const notificationId = snoozeNotificationsRef.current.get(alarmId);
    if (notificationId) {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
      snoozeNotificationsRef.current.delete(alarmId);
    }
  }, []);

  const stopActiveAlarm = useCallback(async () => {
    const sound = activeSoundRef.current;
    if (sound) {
      try {
        sound.pause();
      } catch {
        // Ignore stop errors for already-ended sounds.
      }

      activeSoundSubscriptionRef.current?.remove();
      activeSoundSubscriptionRef.current = null;
      sound.remove();
      activeSoundRef.current = null;
    }

    activeAlarmIdRef.current = null;
    setActiveAlarmId(null);
  }, []);

  const playAlarmNow = useCallback(
    async (alarmId: string) => {
      const alarm = alarmsRef.current.find((item) => item.id === alarmId);
      if (!alarm || !alarm.enabled) {
        return;
      }

      await clearPendingSnooze(alarmId);

      if (isInCallRef.current) {
        if (!playbackQueueRef.current.includes(alarmId)) {
          playbackQueueRef.current.push(alarmId);
        }
        return;
      }

      if (activeAlarmIdRef.current && activeAlarmIdRef.current !== alarmId) {
        if (!playbackQueueRef.current.includes(alarmId)) {
          playbackQueueRef.current.push(alarmId);
        }
        return;
      }

      await stopActiveAlarm();

      await setAudioModeAsync({
        allowsRecording: false,
        playsInSilentMode: true,
        shouldPlayInBackground: true,
        interruptionMode: "duckOthers",
        shouldRouteThroughEarpiece: false,
      });

      const sound = createAudioPlayer(
        { uri: alarm.audio.uri },
        { keepAudioSessionActive: true },
      );
      sound.loop = false;
      sound.volume = settingsRef.current.alarmVolume;

      activeSoundSubscriptionRef.current?.remove();
      activeSoundSubscriptionRef.current = sound.addListener(
        "playbackStatusUpdate",
        (status) => {
          if (status.isLoaded && status.didJustFinish) {
            void stopActiveAlarm();
          }
        },
      );

      sound.play();

      activeSoundRef.current = sound;
      activeAlarmIdRef.current = alarm.id;
      setActiveAlarmId(alarm.id);
    },
    [clearPendingSnooze, stopActiveAlarm],
  );

  const snoozeAlarm = useCallback(
    async (alarmId?: string) => {
      const targetAlarmId = alarmId ?? activeAlarmIdRef.current;
      if (!targetAlarmId) {
        return;
      }

      const alarm = alarmsRef.current.find((item) => item.id === targetAlarmId);
      if (!alarm || !alarm.enabled) {
        return;
      }

      await stopActiveAlarm();
      await clearPendingSnooze(targetAlarmId);

      const delayMs = alarm.snoozeMinutes * 60 * 1000;
      const timer = setTimeout(() => {
        void playAlarmNow(targetAlarmId);
      }, delayMs);
      snoozeTimersRef.current.set(targetAlarmId, timer);

      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: `${alarm.title} (Snoozed)`,
          body: `Snooze finished: ${alarm.snoozeMinutes} minute${alarm.snoozeMinutes === 1 ? "" : "s"}`,
          sound: false,
          data: { alarmId: targetAlarmId, snoozed: true },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: Date.now() + delayMs,
          channelId: Platform.OS === "android" ? "alarms" : undefined,
        },
      });

      snoozeNotificationsRef.current.set(targetAlarmId, notificationId);
    },
    [clearPendingSnooze, playAlarmNow, stopActiveAlarm],
  );

  const syncScheduledNotifications = useCallback(
    async (nextAlarms: Alarm[], vibration: boolean) => {
      for (const notificationIds of scheduledNotificationsRef.current.values()) {
        for (const id of notificationIds) {
          await Notifications.cancelScheduledNotificationAsync(id);
        }
      }
      scheduledNotificationsRef.current.clear();

      for (const alarm of nextAlarms) {
        if (!alarm.enabled || alarm.repeatDays.length === 0) {
          continue;
        }

        const ids: string[] = [];

        for (const day of alarm.repeatDays) {
          const weeklyDay = day + 1;
          const notificationId = await Notifications.scheduleNotificationAsync({
            content: {
              title: alarm.title,
              body: `Alarm for ${alarm.hour.toString().padStart(2, "0")}:${alarm.minute
                .toString()
                .padStart(2, "0")}`,
              sound: false,
              data: { alarmId: alarm.id },
            },
            trigger: {
              type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
              channelId: Platform.OS === "android" ? "alarms" : undefined,
              weekday: weeklyDay,
              hour: alarm.hour,
              minute: alarm.minute,
            },
          });

          ids.push(notificationId);
        }

        scheduledNotificationsRef.current.set(alarm.id, ids);
      }

      if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync("alarms", {
          name: "Alarm Alerts",
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: vibration ? [0, 250, 150, 250] : undefined,
          lockscreenVisibility:
            Notifications.AndroidNotificationVisibility.PUBLIC,
        });
      }
    },
    [],
  );

  useEffect(() => {
    const snoozeTimers = snoozeTimersRef.current;

    const bootstrap = async () => {
      if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync("alarms", {
          name: "Alarm Alerts",
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 150, 250],
          lockscreenVisibility:
            Notifications.AndroidNotificationVisibility.PUBLIC,
        });
      }

      await Notifications.requestPermissionsAsync();

      const storedValues = await AsyncStorage.multiGet([
        ALARMS_STORAGE_KEY,
        SETTINGS_STORAGE_KEY,
      ]);
      const storedMap = Object.fromEntries(storedValues);
      const storedAlarmsJson = storedMap[ALARMS_STORAGE_KEY];
      const storedSettingsJson = storedMap[SETTINGS_STORAGE_KEY];

      const nextAlarms = storedAlarmsJson
        ? (JSON.parse(storedAlarmsJson) as Partial<Alarm>[]).map(normalizeAlarm)
        : [];
      const nextSettings = storedSettingsJson
        ? ({
            ...defaultSettings,
            ...(JSON.parse(storedSettingsJson) as Partial<AlarmSettings>),
          } as AlarmSettings)
        : defaultSettings;

      setAlarms(nextAlarms);
      setSettings(nextSettings);

      const receivedSub = Notifications.addNotificationReceivedListener(
        (event) => {
          const alarmId = event.request.content.data?.alarmId;
          if (typeof alarmId === "string") {
            void playAlarmNow(alarmId);
          }
        },
      );

      const responseSub = Notifications.addNotificationResponseReceivedListener(
        (response) => {
          const alarmId = response.notification.request.content.data?.alarmId;
          if (typeof alarmId === "string") {
            void playAlarmNow(alarmId);
          }
        },
      );

      try {
        const CallDetectorManager = loadCallDetectorManager();

        if (CallDetectorManager) {
          callDetectorRef.current = new CallDetectorManager((event: string) => {
            const lowered = event.toLowerCase();
            const nextCallState =
              lowered.includes("incoming") ||
              lowered.includes("offhook") ||
              lowered.includes("connected") ||
              lowered.includes("dialing");

            setIsInCall(nextCallState);
          });
        }
      } catch {
        // Call detection may not be available in all environments.
      }

      tickerRef.current = setInterval(() => {
        const now = new Date();

        setAlarms((prev) => {
          let changed = false;

          const updated = prev.map((alarm) => {
            if (!alarm.enabled || !canRunOnDate(alarm, now)) {
              return alarm;
            }

            const scheduled = scheduledDateForDay(alarm, now);
            const scheduledKey = minuteKey(scheduled);

            const isExactDue =
              alarm.hour === now.getHours() &&
              alarm.minute === now.getMinutes() &&
              alarm.lastFiredMinuteKey !== scheduledKey;

            const diffMs = now.getTime() - scheduled.getTime();
            const isMissedRecoverable =
              diffMs >= 60 * 1000 &&
              diffMs <= MISSED_RECOVERY_WINDOW_MS &&
              alarm.lastFiredMinuteKey !== scheduledKey;

            if (!isExactDue && !isMissedRecoverable) {
              return alarm;
            }

            changed = true;
            void playAlarmNow(alarm.id);

            return {
              ...alarm,
              lastFiredMinuteKey: scheduledKey,
              lastTriggeredAt: Date.now(),
            };
          });

          return changed ? updated : prev;
        });
      }, 1000);

      isBootstrappedRef.current = true;

      return () => {
        receivedSub.remove();
        responseSub.remove();
      };
    };

    let releaseListeners: (() => void) | undefined;

    void bootstrap().then((cleanup) => {
      releaseListeners = cleanup;
    });

    return () => {
      if (tickerRef.current) {
        clearInterval(tickerRef.current);
      }

      for (const timer of snoozeTimers.values()) {
        clearTimeout(timer);
      }

      releaseListeners?.();
      callDetectorRef.current?.dispose?.();
      void stopActiveAlarm();
    };
  }, [playAlarmNow, stopActiveAlarm]);

  useEffect(() => {
    if (!isBootstrappedRef.current) {
      return;
    }

    if (
      activeAlarmId === null &&
      !isInCall &&
      playbackQueueRef.current.length > 0
    ) {
      const next = playbackQueueRef.current.shift();
      if (next) {
        void playAlarmNow(next);
      }
    }
  }, [activeAlarmId, isInCall, playAlarmNow]);

  useEffect(() => {
    if (!isBootstrappedRef.current) {
      return;
    }

    void AsyncStorage.multiSet([
      [ALARMS_STORAGE_KEY, JSON.stringify(alarms)],
      [SETTINGS_STORAGE_KEY, JSON.stringify(settings)],
    ]);

    void syncScheduledNotifications(alarms, settings.vibration);
  }, [alarms, settings, syncScheduledNotifications]);

  const addAlarm = useCallback(async (alarmInput: AlarmInput) => {
    const nextAlarm: Alarm = {
      ...alarmInput,
      id: createId("alarm"),
      createdAt: Date.now(),
    };

    setAlarms((prev) => [nextAlarm, ...prev]);
  }, []);

  const updateAlarm = useCallback(
    async (alarmId: string, patch: Partial<Alarm>) => {
      setAlarms((prev) =>
        prev.map((alarm) => {
          if (alarm.id !== alarmId) {
            return alarm;
          }

          return normalizeAlarm({ ...alarm, ...patch });
        }),
      );
    },
    [],
  );

  const removeAlarm = useCallback(
    async (alarmId: string) => {
      const notificationIds =
        scheduledNotificationsRef.current.get(alarmId) ?? [];
      for (const id of notificationIds) {
        await Notifications.cancelScheduledNotificationAsync(id);
      }

      await clearPendingSnooze(alarmId);

      scheduledNotificationsRef.current.delete(alarmId);
      setAlarms((prev) => prev.filter((alarm) => alarm.id !== alarmId));

      if (activeAlarmIdRef.current === alarmId) {
        await stopActiveAlarm();
      }
    },
    [clearPendingSnooze, stopActiveAlarm],
  );

  const pickCustomAudio = useCallback(async () => {
    const result = await DocumentPicker.getDocumentAsync({
      copyToCacheDirectory: true,
      multiple: false,
      type: ["audio/*"],
    });

    if (result.canceled || !result.assets[0]) {
      return null;
    }

    const asset = result.assets[0];
    await ensureAlarmAudioDir();

    const safeFileName = asset.name.replace(/[^a-zA-Z0-9_.-]/g, "-");
    const localUri = `${ALARM_FILE_DIRECTORY}/${Date.now()}-${safeFileName}`;

    await FileSystem.copyAsync({ from: asset.uri, to: localUri });

    return {
      id: createId("custom-audio"),
      name: asset.name,
      uri: localUri,
      type: "custom",
      estimatedDurationMs: undefined,
    } satisfies AlarmAudio;
  }, []);

  const updateSettings = useCallback(async (patch: Partial<AlarmSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const value = useMemo<AlarmContextValue>(
    () => ({
      alarms,
      settings,
      isInCall,
      activeAlarmId,
      resolvedTheme,
      addAlarm,
      updateAlarm,
      removeAlarm,
      playAlarmNow,
      stopActiveAlarm,
      snoozeAlarm,
      pickCustomAudio,
      updateSettings,
    }),
    [
      activeAlarmId,
      addAlarm,
      alarms,
      isInCall,
      pickCustomAudio,
      playAlarmNow,
      removeAlarm,
      resolvedTheme,
      settings,
      snoozeAlarm,
      stopActiveAlarm,
      updateAlarm,
      updateSettings,
    ],
  );

  return (
    <AlarmContext.Provider value={value}>{children}</AlarmContext.Provider>
  );
}

export function useAlarmContext() {
  const value = useContext(AlarmContext);
  if (!value) {
    throw new Error("useAlarmContext must be used inside AlarmProvider");
  }
  return value;
}

export function usePreferredThemeMode(
  mode: ThemeMode,
  systemScheme: ColorSchemeName,
): "light" | "dark" {
  if (mode === "system") {
    return systemScheme === "dark" ? "dark" : "light";
  }
  return mode;
}

export function makeDefaultAlarm() {
  const now = new Date();
  now.setMinutes(now.getMinutes() + 2);

  return {
    title: "Focus Break",
    hour: now.getHours(),
    minute: now.getMinutes(),
    repeatDays: ALL_REPEAT_DAYS,
    snoozeMinutes: 10,
    enabled: true,
    audio: DEFAULT_PRESET,
  } satisfies AlarmInput;
}

export { ALL_REPEAT_DAYS, SOFT_AUDIO_PRESETS };
