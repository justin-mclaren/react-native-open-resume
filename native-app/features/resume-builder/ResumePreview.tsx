import { Text, View } from "react-native";
import { useAppSelector } from "../../state/hooks";

export const ResumePreview = () => {
  const resume = useAppSelector((state) => state.resume);
  const settings = useAppSelector((state) => state.settings);

  return (
    <View className="bg-gray-50 border border-gray-200 rounded-2xl p-4 gap-2">
      <Text className="text-lg font-semibold text-gray-900">Preview</Text>
      <Text className="text-xl font-semibold" numberOfLines={1}>
        {resume.profile.name || "Your name"}
      </Text>
      <Text className="text-base text-gray-700" numberOfLines={3}>
        {resume.profile.summary || "Add a summary to see it here."}
      </Text>
      <View className="flex-row flex-wrap gap-2 mt-2">
        {resume.profile.email ? (
          <Text className="text-sm text-gray-600">{resume.profile.email}</Text>
        ) : null}
        {resume.profile.phone ? (
          <Text className="text-sm text-gray-600">{resume.profile.phone}</Text>
        ) : null}
        {resume.profile.location ? (
          <Text className="text-sm text-gray-600">{resume.profile.location}</Text>
        ) : null}
      </View>
      <Text className="text-sm text-gray-500 mt-4">
        Document size: {settings.documentSize} · Font: {settings.fontFamily}
      </Text>
    </View>
  );
};
