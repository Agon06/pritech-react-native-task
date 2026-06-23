import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ArrowLeft, FileText, Sparkles } from "lucide-react-native";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { useTaskStore } from "../store/useTaskStore";
import { RootStackParamList } from "../types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "AddTask">;

export const AddTaskScreen = ({ navigation }: Props) => {
  const addTask = useTaskStore((state) => state.addTask);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [titleError, setTitleError] = useState("");
  const [descriptionError, setDescriptionError] = useState("");

  const handleSubmit = () => {
    let hasError = false;

    if (!title.trim()) {
      setTitleError("Title is required.");
      hasError = true;
    }

    if (!description.trim()) {
      setDescriptionError("Description is required.");
      hasError = true;
    }

    if (hasError) {
      return;
    }

    addTask({ title, description });
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1"
    >
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 20 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="mb-4 flex-row items-center justify-between">
          <Pressable
            className="h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm"
            onPress={() => navigation.goBack()}
          >
            <ArrowLeft color="#0F172A" size={18} />
          </Pressable>
          <Text className="text-base font-semibold text-slate-900">New task</Text>
          <View className="h-11 w-11" />
        </View>

        <View className="mb-6 rounded-[28px] bg-slate-900 p-5">
          <View className="mb-4 h-12 w-12 items-center justify-center rounded-full bg-white/10">
            <Sparkles color="#FFFFFF" size={20} />
          </View>
          <Text className="text-2xl font-semibold text-white">Create a new task</Text>
          <Text className="mt-2 text-sm leading-6 text-slate-300">
            Add a short, clear title and any useful context for follow-up.
          </Text>
        </View>

        <Input
          label="Title"
          value={title}
          placeholder="Prepare sprint planning notes"
          error={titleError}
          onChangeText={(value) => {
            setTitle(value);
            if (titleError) {
              setTitleError("");
            }
          }}
        />

        <Input
          label="Description"
          value={description}
          placeholder="Add any context, next steps, or subtasks..."
          multiline
          error={descriptionError}
          onChangeText={(value) => {
            setDescription(value);
            if (descriptionError) {
              setDescriptionError("");
            }
          }}
        />

        <View className="mt-4 flex-row">
          <View className="mr-3 flex-1">
            <Button
              title="Cancel"
              variant="outline"
              onPress={() => navigation.goBack()}
            />
          </View>
          <View className="flex-1">
            <Button
              title="Create task"
              icon={<FileText color="#FFFFFF" size={16} />}
              onPress={handleSubmit}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
