import { Text, View } from "react-native";

export default function ResumeParserRoute() {
  return (
    <View className="flex-1 bg-white p-4 gap-3">
      <Text className="text-2xl font-bold">Resume parser</Text>
      <Text className="text-base text-gray-700">
        Add parser onboarding or upload results here. This screen keeps routing parity with the
        web experience.
      </Text>
    </View>
  );
}
