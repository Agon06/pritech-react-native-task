import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { CreateTaskInput, Task, TaskFilter, TaskStatus } from "../types/task";

type TaskStore = {
  tasks: Task[];
  isLoading: boolean;
  hasHydrated: boolean;
  searchQuery: string;
  filter: TaskFilter;
  fetchInitialTasks: () => Promise<void>;
  addTask: (input: CreateTaskInput) => void;
  toggleTaskStatus: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
  setSearchQuery: (value: string) => void;
  setFilter: (value: TaskFilter) => void;
  getFilteredTasks: () => Task[];
  getTaskById: (taskId: string) => Task | undefined;
  setHasHydrated: (value: boolean) => void;
};

type RemoteTodo = {
  id: number;
  title: string;
  completed: boolean;
};

const TASKS_URL = "https://jsonplaceholder.typicode.com/todos?_limit=5";

const buildTaskFromApi = (todo: RemoteTodo): Task => ({
  id: `remote-${todo.id}`,
  title: todo.title.charAt(0).toUpperCase() + todo.title.slice(1),
  description: "Imported from JSONPlaceholder as starter content.",
  status: todo.completed ? "completed" : "pending",
  createdAt: new Date().toISOString()
});

const matchesFilter = (taskStatus: TaskStatus, filter: TaskFilter) =>
  filter === "all" ? true : taskStatus === filter;

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [],
      isLoading: false,
      hasHydrated: false,
      searchQuery: "",
      filter: "all",

      fetchInitialTasks: async () => {
        const { tasks } = get();
        if (tasks.length > 0) {
          return;
        }

        set({ isLoading: true });

        try {
          const response = await axios.get<RemoteTodo[]>(TASKS_URL);
          const remoteTasks = response.data.slice(0, 5).map(buildTaskFromApi);
          set({ tasks: remoteTasks, isLoading: false });
        } catch {
          set({ isLoading: false });
        }
      },

      addTask: (input) => {
        const nextTask: Task = {
          id: Date.now().toString(),
          title: input.title.trim(),
          description: input.description?.trim() ?? "",
          status: "pending",
          createdAt: new Date().toISOString()
        };

        set((state) => ({
          tasks: [nextTask, ...state.tasks]
        }));
      },

      toggleTaskStatus: (taskId) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId
              ? {
                  ...task,
                  status: task.status === "completed" ? "pending" : "completed"
                }
              : task
          )
        }));
      },

      deleteTask: (taskId) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== taskId)
        }));
      },

      setSearchQuery: (value) => set({ searchQuery: value }),
      setFilter: (value) => set({ filter: value }),

      getFilteredTasks: () => {
        const { tasks, searchQuery, filter } = get();
        const normalizedQuery = searchQuery.trim().toLowerCase();

        return tasks.filter((task) => {
          const matchesSearch =
            normalizedQuery.length === 0 ||
            task.title.toLowerCase().includes(normalizedQuery);

          return matchesSearch && matchesFilter(task.status, filter);
        });
      },

      getTaskById: (taskId) => get().tasks.find((task) => task.id === taskId),
      setHasHydrated: (value) => set({ hasHydrated: value })
    }),
    {
      name: "pritech-task-store",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        tasks: state.tasks,
        searchQuery: state.searchQuery,
        filter: state.filter
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      }
    }
  )
);
