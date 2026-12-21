export type ThemeMode = 'system' | 'light' | 'dark';

export type AudioSourceType = 'preset' | 'custom';

export type AlarmAudio = {
  id: string;
  name: string;
  uri: string;
  type: AudioSourceType;
  estimatedDurationMs?: number;
};

export type Alarm = {
  id: string;
  title: string;
  hour: number;
  minute: number;
  repeatDays: number[];
  snoozeMinutes: number;
  enabled: boolean;
  audio: AlarmAudio;
  createdAt: number;
  lastFiredMinuteKey?: string;
  lastTriggeredAt?: number;
};

export type AlarmSettings = {
  themeMode: ThemeMode;
  alarmVolume: number;
  ambientMotion: boolean;
  vibration: boolean;
};
