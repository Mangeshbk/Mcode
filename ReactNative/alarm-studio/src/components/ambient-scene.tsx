import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

import { palette } from '@/constants/design-system';

type AmbientSceneProps = {
  dark: boolean;
  motionEnabled: boolean;
};

export function AmbientScene({ dark, motionEnabled }: AmbientSceneProps) {
  const drift = useSharedValue(0);

  useEffect(() => {
    if (!motionEnabled) {
      drift.value = 0;
      return;
    }

    drift.value = withRepeat(withTiming(1, { duration: 7600 }), -1, true);
  }, [drift, motionEnabled]);

  const layerOne = useAnimatedStyle(() => ({
    transform: [
      { translateX: -35 + drift.value * 70 },
      { translateY: 30 - drift.value * 45 },
      { scale: 0.96 + drift.value * 0.08 },
    ],
  }));

  const layerTwo = useAnimatedStyle(() => ({
    transform: [
      { translateX: 20 - drift.value * 60 },
      { translateY: -15 + drift.value * 50 },
      { scale: 1.08 - drift.value * 0.1 },
    ],
  }));

  const gradientColors = dark
    ? (['#050A15', '#0B1A36', '#112E55', '#0A1C32'] as const)
    : (['#F6FCFF', '#EAF4FF', '#DDF5F1', '#FFF4EA'] as const);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LinearGradient colors={gradientColors} style={StyleSheet.absoluteFill} />

      <Animated.View style={[styles.orb, styles.orbOne, layerOne, dark ? styles.orbOneDark : styles.orbOneLight]} />
      <Animated.View style={[styles.orb, styles.orbTwo, layerTwo, dark ? styles.orbTwoDark : styles.orbTwoLight]} />
    </View>
  );
}

const styles = StyleSheet.create({
  orb: {
    position: 'absolute',
    borderRadius: 999,
  },
  orbOne: {
    width: 320,
    height: 320,
    top: -60,
    left: -110,
  },
  orbTwo: {
    width: 270,
    height: 270,
    bottom: -30,
    right: -95,
  },
  orbOneDark: {
    backgroundColor: palette.indigo,
    opacity: 0.34,
  },
  orbOneLight: {
    backgroundColor: palette.cyan,
    opacity: 0.26,
  },
  orbTwoDark: {
    backgroundColor: palette.coral,
    opacity: 0.2,
  },
  orbTwoLight: {
    backgroundColor: palette.teal,
    opacity: 0.22,
  },
});
