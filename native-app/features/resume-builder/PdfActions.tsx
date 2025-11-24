import { useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { requestPdf } from "../../lib/pdf-service";
import { useAppSelector } from "../../state/hooks";

export const PdfActions = () => {
  const resume = useAppSelector((state) => state.resume);
  const settings = useAppSelector((state) => state.settings);
  const [status, setStatus] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    setStatus(null);
    try {
      const pdf = await requestPdf(resume, settings);
      setStatus(`Received PDF (${pdf.byteLength} bytes)`);
    } catch (error: unknown) {
      setStatus(error instanceof Error ? error.message : "Unable to generate PDF");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View className="gap-3">
      <Text className="text-lg font-semibold">PDF</Text>
      <Pressable
        className="bg-black rounded-xl px-4 py-3 flex-row items-center justify-center"
        onPress={handleGenerate}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <Text className="text-white text-base font-semibold">Generate PDF</Text>
        )}
      </Pressable>
      {status ? (
        <Text className="text-sm text-gray-700" selectable>
          {status}
        </Text>
      ) : null}
    </View>
  );
};
