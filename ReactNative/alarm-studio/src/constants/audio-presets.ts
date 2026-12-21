import type { AlarmAudio } from '@/types/alarm';

export const SOFT_AUDIO_PRESETS: AlarmAudio[] = [
  {
    id: 'preset-calm-waves',
    name: 'Calm Waves',
    type: 'preset',
    uri: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0bb7f4f0c.mp3?filename=relaxing-mountains-rivers-13093.mp3',
  },
  {
    id: 'preset-zen-breeze',
    name: 'Zen Breeze',
    type: 'preset',
    uri: 'https://cdn.pixabay.com/download/audio/2022/10/25/audio_1a2e9db2e6.mp3?filename=calm-meditation-ambient-124008.mp3',
  },
  {
    id: 'preset-gentle-piano',
    name: 'Gentle Piano',
    type: 'preset',
    uri: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=calm-meditation-112191.mp3',
  },
];

export const DEFAULT_PRESET = SOFT_AUDIO_PRESETS[0];
