import { useEffect } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  useWindowDimensions,
  View
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { CheckCheck, CircleDot, ListTodo, Plus, Search } from "lucide-react-native";
import { TaskCard } from "../components/TaskCard";
import { useTaskStore } from "../store/useTaskStore";
import { RootStackParamList } from "../types/navigation";
import { TaskFilter } from "../types/task";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

const filters: TaskFilter[] = ["all", "completed", "pending"];

export const HomeScreen = ({ navigation }: Props) => {
  const { width } = useWindowDimensions();
  const {
    searchQuery,
    filter,
    tasks,
    isLoading,
    hasHydrated,
    fetchInitialTasks,
    setSearchQuery,
    setFilter,
    toggleTaskStatus,
    deleteTask,
    getFilteredTasks
  } = useTaskStore();

  const filteredTasks = getFilteredTasks();
  const completedCount = tasks.filter((task) => task.status === "completed").length;
  const pendingCount = tasks.length - completedCount;
  const isCompact = width < 1040;
  const isMobile = width < 640;

  useEffect(() => {
    if (hasHydrated) {
      fetchInitialTasks();
    }
  }, [fetchInitialTasks, hasHydrated]);

  return (
    <View className="flex-1 bg-slate-50">
      <View
        className="flex-1 self-center"
        style={{
          width: "100%",
          maxWidth: Platform.OS === "web" ? 1020 : undefined,
          paddingHorizontal: 20,
          paddingTop: 20
        }}
      >
        <View
          className="mb-6"
        >
          <Text className="text-3xl font-semibold text-slate-950">Tasks</Text>
          <Text className="mt-2 text-sm leading-6 text-slate-500">
            Track priorities, review progress, and keep every task visible.
          </Text>
        </View>

        <View
          className={`mb-5 ${isCompact ? "flex-col" : "flex-row"} justify-between`}
        >
          <View
            className={`rounded-3xl bg-slate-900 px-4 py-4 ${
              isCompact ? "mb-3" : "mr-3 flex-1"
            }`}
          >
            <View className="mb-3 h-10 w-10 items-center justify-center rounded-full bg-white/10">
              <ListTodo color="#FFFFFF" size={18} />
            </View>
            <Text className="text-2xl font-semibold text-white">{tasks.length}</Text>
            <Text className="mt-1 text-sm text-slate-300">All tasks</Text>
          </View>

          <View
            className={`rounded-3xl border border-slate-200 bg-white px-4 py-4 shadow-sm ${
              isCompact ? "mb-3" : "mr-3 flex-1"
            }`}
          >
            <View className="mb-3 h-10 w-10 items-center justify-center rounded-full bg-amber-50">
              <CircleDot color="#D97706" size={18} />
            </View>
            <Text className="text-2xl font-semibold text-slate-900">{pendingCount}</Text>
            <Text className="mt-1 text-sm text-slate-500">Pending</Text>
          </View>

          <View
            className={`rounded-3xl border border-slate-200 bg-white px-4 py-4 shadow-sm ${
              !isCompact ? "flex-1" : ""
            }`}
          >
            <View className="mb-3 h-10 w-10 items-center justify-center rounded-full bg-green-50">
              <CheckCheck color="#16A34A" size={18} />
            </View>
            <Text className="text-2xl font-semibold text-slate-900">{completedCount}</Text>
            <Text className="mt-1 text-sm text-slate-500">Completed</Text>
          </View>
        </View>

        <View className="mb-4 flex-row items-center rounded-3xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm">
          <Search color="#64748B" size={18} />
          <TextInput
            className="ml-3 flex-1 text-base text-slate-900"
            placeholder="Search tasks"
            placeholderTextColor="#94A3B8"
            style={
              {
                outlineStyle: "none"
              } as any
            }
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View className={`mb-5 ${isMobile ? "flex-col" : "flex-row"}`}>
          {filters.map((item) => {
            const active = item === filter;

            return (
              <Pressable
                key={item}
                className={`rounded-full border px-4 py-2.5 ${
                  active
                    ? "border-slate-900 bg-slate-900"
                    : "border-slate-200 bg-white"
                } ${isMobile ? "mb-2" : "mr-2"}`}
                onPress={() => setFilter(item)}
              >
                <Text
                  className={`text-sm font-medium capitalize ${
                    active ? "text-white" : "text-slate-600"
                  }`}
                >
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <ScrollView
          className="flex-1"
          style={
            Platform.OS === "web"
              ? ({
                  overflowY: "scroll",
                  paddingRight: 6
                } as any)
              : undefined
          }
          contentContainerStyle={{
            paddingBottom: 120
          }}
          showsVerticalScrollIndicator
        >
          {isLoading ? (
            <View className="min-h-[320px] items-center justify-center">
              <ActivityIndicator color="#2563EB" />
              <Text className="mt-3 text-sm text-slate-500">
                Loading starter tasks...
              </Text>
            </View>
          ) : filteredTasks.length === 0 ? (
            <View className="min-h-[320px] items-center justify-center rounded-[28px] border border-dashed border-slate-300 bg-white px-10">
              <View className="mb-4 h-16 w-16 items-center justify-center rounded-full bg-slate-200">
                <Search color="#475569" size={24} />
              </View>
              <Text className="text-lg font-semibold text-slate-900">No tasks found</Text>
              <Text className="mt-2 text-center text-sm leading-6 text-slate-500">
                Try a different search term, switch the filter, or add a new task.
              </Text>
            </View>
          ) : (
            <View>
              {filteredTasks.map((item) => (
                <TaskCard
                  key={item.id}
                  task={item}
                  onPress={() =>
                    navigation.navigate("TaskDetail", {
                      taskId: item.id
                    })
                  }
                  onToggle={() => toggleTaskStatus(item.id)}
                  onDelete={() => deleteTask(item.id)}
                />
              ))}
            </View>
          )}
        </ScrollView>
      </View>

      <Pressable
        className={`absolute flex-row items-center rounded-full bg-blue-600 px-5 py-4 shadow-lg ${
          isMobile ? "bottom-5 right-4 left-4 justify-center" : "bottom-8 right-5"
        }`}
        onPress={() => navigation.navigate("AddTask")}
      >
        <Plus color="#FFFFFF" size={18} />
        <Text className="ml-2 text-sm font-semibold text-white">Add task</Text>
      </Pressable>
    </View>
  );
};
