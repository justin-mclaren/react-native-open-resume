import { ScrollView, Text, View } from "react-native";
import { PdfActions } from "./PdfActions";
import { ResumeForm } from "./ResumeForm";
import { ResumePreview } from "./ResumePreview";

export const ResumeBuilderScreen = () => {
  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-4 gap-6">
        <View className="gap-2">
          <Text className="text-2xl font-bold">Resume builder</Text>
          <Text className="text-base text-gray-700">
            Fill out your profile, preview the mobile-friendly layout, and request a PDF
            rendered by the backend.
          </Text>
        </View>
        <ResumeForm />
        <ResumePreview />
        <PdfActions />
      </View>
    </ScrollView>
  );
};
