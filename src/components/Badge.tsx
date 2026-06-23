import { Text, View } from "react-native";
import { TaskStatus } from "../types/task";

type BadgeProps = {
  status: TaskStatus;
};

export const Badge = ({ status }: BadgeProps) => {
  const isCompleted = status === "completed";

  return (
    <View
      className={`self-start rounded-full px-3 py-1 ${
        isCompleted ? "bg-green-100" : "bg-amber-100"
      }`}
    >
      <Text
        className={`text-xs font-semibold capitalize ${
          isCompleted ? "text-green-700" : "text-amber-700"
        }`}
      >
        {status}
      </Text>
    </View>
  );
};
