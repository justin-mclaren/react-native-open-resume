import type { ExpoConfig } from "expo/config";

const defineConfig = ({ config }: { config: ExpoConfig }): ExpoConfig => ({
  ...config,
  name: "OpenResume Native",
  slug: "open-resume-native",
  scheme: "open-resume-native",
  version: "1.0.0",
  orientation: "portrait",
  userInterfaceStyle: "light",
  assetBundlePatterns: ["**/*"],
  ios: {
    supportsTablet: true,
  },
  plugins: ["expo-router"],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    apiBaseUrl: process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000",
  },
});

export default defineConfig;
