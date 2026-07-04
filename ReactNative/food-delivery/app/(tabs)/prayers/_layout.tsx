import { Stack } from "expo-router";

export default function PrayersLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "black" },
        headerTintColor: "white",
        headerBackTitleVisible: false,
      }}
    />
  );
}
