import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StoreProvider } from "../providers/StoreProvider";

export default function RootLayout() {
  return (
    <StoreProvider>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <Stack>
          <Stack.Screen name="index" options={{ title: "OpenResume" }} />
          <Stack.Screen name="resume-builder" options={{ title: "Resume builder" }} />
          <Stack.Screen name="resume-import" options={{ title: "Resume import" }} />
          <Stack.Screen name="resume-parser" options={{ title: "Resume parser" }} />
        </Stack>
      </SafeAreaProvider>
    </StoreProvider>
  );
}
