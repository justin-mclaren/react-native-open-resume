import { Text, View } from "react-native";

export default function ResumeImportRoute() {
  return (
    <View className="flex-1 bg-white p-4 gap-3">
      <Text className="text-2xl font-bold">Resume import</Text>
      <Text className="text-base text-gray-700">
        Wire up `expo-document-picker` or cloud sources here to import an existing resume and
        hydrate the Redux store.
      </Text>
    </View>
  );
}
