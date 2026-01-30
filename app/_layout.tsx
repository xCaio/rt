import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index/index" options={{ headerShown: false }} />
      <Stack.Screen name="rat/index" options={{ headerShown: false }} />
    </Stack>
  );
}
