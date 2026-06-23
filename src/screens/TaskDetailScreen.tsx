import { Pressable, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ArrowLeft, CalendarDays, CheckCircle2, Trash2 } from "lucide-react-native";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { useTaskStore } from "../store/useTaskStore";
import { RootStackParamList } from "../types/navigation";
import { formatTaskDate } from "../utils/date";

type Props = NativeStackScreenProps<RootStackParamList, "TaskDetail">;

export const TaskDetailScreen = ({ navigation, route }: Props) => {
  const task = useTaskStore((state) => state.getTaskById(route.params.taskId));
  const toggleTaskStatus = useTaskStore((state) => state.toggleTaskStatus);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  if (!task) {
    return (
      <View className="flex-1 items-center justify-center px-8">
        <Text className="text-lg font-semibold text-slate-900">Task not found</Text>
        <Text className="mt-2 text-center text-sm text-slate-500">
          This task may have been deleted from the list.
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-slate-50 px-5 py-6">
      <View className="mb-4 flex-row items-center justify-between">
        <Pressable
          className="h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm"
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft color="#0F172A" size={18} />
        </Pressable>
        <Text className="text-base font-semibold text-slate-900">Task details</Text>
        <View className="h-11 w-11" />
      </View>

      <View className="rounded-[28px] bg-slate-900 p-5">
        <Text className="text-sm font-medium uppercase tracking-wide text-slate-400">
          Task overview
        </Text>
        <Text className="mt-3 text-3xl font-semibold leading-10 text-white">
          {task.title}
        </Text>
        <View className="mt-4">
          <Badge status={task.status} />
        </View>
      </View>

      <View className="mt-4 rounded-[28px] bg-white p-5 shadow-sm">
        <View className="mb-3 flex-row items-center">
          <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-blue-50">
            <CalendarDays color="#2563EB" size={18} />
          </View>
          <View>
            <Text className="text-sm font-medium text-slate-500">Created</Text>
            <Text className="mt-1 text-base text-slate-900">
              {formatTaskDate(task.createdAt)}
            </Text>
          </View>
        </View>
      </View>

      <View className="mt-4 rounded-[28px] bg-white p-5 shadow-sm">
        <Text className="text-sm font-medium uppercase tracking-wide text-slate-400">
          Description
        </Text>
        <Text className="mt-3 text-base leading-7 text-slate-800">
          {task.description || "No description provided."}
        </Text>
      </View>

      <View className="mt-5 flex-row">
        <View className="mr-3 flex-1">
          <Button
            title={task.status === "completed" ? "Mark pending" : "Mark complete"}
            icon={<CheckCircle2 color="#FFFFFF" size={16} />}
            onPress={() => toggleTaskStatus(task.id)}
          />
        </View>
        <View className="flex-1">
          <Button
            title="Delete task"
            variant="danger"
            icon={<Trash2 color="#FFFFFF" size={16} />}
            onPress={() => {
              deleteTask(task.id);
              navigation.goBack();
            }}
          />
        </View>
      </View>

      <View className="mt-6">
        <Text className="text-xs font-medium uppercase tracking-wide text-slate-400">
          Status
        </Text>
        <View className="mt-3">
          <Badge status={task.status} />
        </View>
      </View>
    </View>
  );
};
