import { Link } from "expo-router";
import { Text, View } from "react-native";

const LinkCard = ({ href, title, description }: { href: string; title: string; description: string }) => (
  <Link href={href} asChild>
    <View className="border border-gray-200 rounded-2xl p-4 gap-2 bg-white">
      <Text className="text-lg font-semibold text-gray-900">{title}</Text>
      <Text className="text-sm text-gray-700">{description}</Text>
    </View>
  </Link>
);

export default function Index() {
  return (
    <View className="flex-1 bg-gray-50 p-4 gap-4">
      <View className="gap-2">
        <Text className="text-3xl font-bold">OpenResume mobile</Text>
        <Text className="text-base text-gray-700">
          Expo Router entry point that reuses the existing Redux state and PDF renderer.
        </Text>
      </View>
      <View className="gap-3">
        <LinkCard
          href="/resume-builder"
          title="Resume builder"
          description="Enter profile fields, preview, and request a PDF."
        />
        <LinkCard
          href="/resume-import"
          title="Resume import"
          description="Hook up document picker based imports for existing resumes."
        />
        <LinkCard
          href="/resume-parser"
          title="Resume parser"
          description="Placeholder for parser onboarding and results."
        />
      </View>
    </View>
  );
}
