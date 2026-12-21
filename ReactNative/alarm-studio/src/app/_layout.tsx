import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';

import AppTabs from '@/components/app-tabs';
import { AlarmProvider, useAlarmContext } from '@/context/alarm-context';

function LayoutWithTheme() {
  const { resolvedTheme } = useAlarmContext();

  return (
    <ThemeProvider value={resolvedTheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AppTabs />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AlarmProvider>
      <LayoutWithTheme />
    </AlarmProvider>
  );
}
