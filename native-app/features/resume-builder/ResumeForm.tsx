import { Text, TextInput, View } from "react-native";
import { useAppDispatch, useAppSelector } from "../../state/hooks";
import type { RootState } from "../../state/store";
import { changeProfile } from "../../src/app/lib/redux/resumeSlice";

const selectProfile = (state: RootState) => state.resume.profile;

const fields: { key: keyof ReturnType<typeof selectProfile>; label: string; placeholder: string }[] = [
  { key: "name", label: "Full name", placeholder: "Ada Lovelace" },
  { key: "summary", label: "Summary", placeholder: "3-5 sentence career summary" },
  { key: "email", label: "Email", placeholder: "ada@example.com" },
  { key: "phone", label: "Phone", placeholder: "+1 (555) 555-5555" },
  { key: "location", label: "Location", placeholder: "London, UK" },
  { key: "url", label: "Portfolio/LinkedIn", placeholder: "https://" },
];

export const ResumeForm = () => {
  const profile = useAppSelector(selectProfile);
  const dispatch = useAppDispatch();

  return (
    <View className="gap-3">
      <Text className="text-xl font-semibold">Profile</Text>
      {fields.map(({ key, label, placeholder }) => (
        <View key={key.toString()} className="gap-2">
          <Text className="text-base text-gray-900">{label}</Text>
          <TextInput
            className="border border-gray-200 rounded-xl px-3 py-3 text-base"
            placeholder={placeholder}
            value={(profile as any)[key]}
            multiline={key === "summary"}
            onChangeText={(value) =>
              dispatch(changeProfile({ field: key as any, value }))
            }
          />
        </View>
      ))}
    </View>
  );
};
