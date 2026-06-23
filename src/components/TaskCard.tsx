import { Pressable, Text, useWindowDimensions, View } from "react-native";
import { CheckCircle2, Circle, Trash2 } from "lucide-react-native";
import { Badge } from "./Badge";
import { Task } from "../types/task";
import { formatTaskDate } from "../utils/date";

type TaskCardProps = {
  task: Task;
  onPress: () => void;
  onToggle: () => void;
  onDelete: () => void;
};

export const TaskCard = ({
  task,
  onPress,
  onToggle,
  onDelete
}: TaskCardProps) => {
  const { width } = useWindowDimensions();
  const completed = task.status === "completed";
  const isCompact = width < 720;

  return (
    <Pressable
      className="mb-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
      onPress={onPress}
    >
      <View className="flex-row items-start">
        <Pressable
          className={`mr-3 mt-0.5 h-10 w-10 items-center justify-center rounded-full ${
            completed ? "bg-green-50" : "bg-slate-50"
          }`}
          hitSlop={8}
          onPress={onToggle}
        >
          {completed ? (
            <CheckCircle2 color="#16A34A" size={22} />
          ) : (
            <Circle color="#94A3B8" size={22} />
          )}
        </Pressable>

        <View className="flex-1">
          <View className="flex-row items-start justify-between">
            <Text
              className={`flex-1 pr-3 text-base font-semibold leading-7 ${
                completed ? "text-slate-400 line-through" : "text-slate-900"
              }`}
            >
              {task.title}
            </Text>

            <Pressable
              className="mt-0.5 h-10 w-10 items-center justify-center rounded-full bg-rose-50"
              hitSlop={8}
              onPress={onDelete}
            >
              <Trash2 color="#E11D48" size={20} />
            </Pressable>
          </View>

          <Text className="mt-1 text-sm leading-6 text-slate-500">
            Created {formatTaskDate(task.createdAt)}
          </Text>

          <View
            className={`mt-4 ${isCompact ? "items-start" : "flex-row items-center justify-between"}`}
          >
            <Badge status={task.status} />

            <Text
              className={`text-xs font-medium uppercase tracking-wide text-slate-400 ${
                isCompact ? "mt-3" : "ml-4"
              }`}
            >
              Open details
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};
