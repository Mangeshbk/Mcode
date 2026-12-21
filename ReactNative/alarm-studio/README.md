# Alarm Studio

Alarm Studio is an Expo development-build app for iOS and Android.

## Features

- Schedule multiple alarms.
- Pick custom audio files from the device.
- Includes soft-music default presets.
- Alarm playback stops automatically when the selected track finishes.
- Recurring weekday selection per alarm.
- Snooze intervals per alarm.
- Missed-alarm recovery within a 15-minute grace window when app resumes.
- Queue behavior for overlapping alarms.
- If a phone call is active, alarm playback is delayed and resumes after the call ends.
- Theme customization: system, light, dark.
- Extra controls: alarm volume, vibration toggle, ambient motion toggle.
- Animated high-contrast UI with layered gradients and glass cards.

## Important behavior notes

- This app is configured for development builds, not Expo Go.
- Exact background behavior can differ by OS power modes, app lifecycle, and permissions.
- Native call-state detection is device and permission dependent.

## Setup

1. Install dependencies.

```bash
npm install
```

2. Generate native projects and run development build.

```bash
npm run ios:dev
```

```bash
npm run android:dev
```

3. Start Metro for iterative development.

```bash
npm run start
```

## EAS build profiles

1. Log in and configure EAS once.

```bash
npx eas login
npx eas build:configure
```

2. Development client builds.

```bash
npm run eas:build:ios:dev
```

```bash
npm run eas:build:android:dev
```

3. Preview and production builds.

```bash
npm run eas:build:ios:preview
```

```bash
npm run eas:build:android:preview
```

```bash
npm run eas:build:all:prod
```

## Validation

```bash
npm run lint
```

```bash
npx tsc --noEmit
```
