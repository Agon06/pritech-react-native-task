import { Text, TextInput, View } from "react-native";

type InputProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  multiline?: boolean;
  error?: string;
};

export const Input = ({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  error
}: InputProps) => {
  return (
    <View className="mb-4">
      <Text className="mb-2 text-sm font-medium text-slate-700">{label}</Text>
      <TextInput
        className={`rounded-2xl border bg-white px-4 py-3.5 text-base text-slate-900 ${
          multiline ? "min-h-[112px]" : ""
        } ${error ? "border-rose-500" : "border-slate-200"} shadow-sm`}
        style={
          {
            outlineStyle: "none"
          } as any
        }
        multiline={multiline}
        placeholder={placeholder}
        placeholderTextColor="#94A3B8"
        textAlignVertical={multiline ? "top" : "center"}
        value={value}
        onChangeText={onChangeText}
      />
      {error ? <Text className="mt-2 text-sm text-rose-500">{error}</Text> : null}
    </View>
  );
};
