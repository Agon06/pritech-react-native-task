export type TaskStatus = "completed" | "pending";

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string;
};

export type TaskFilter = "all" | TaskStatus;

export type CreateTaskInput = {
  title: string;
  description?: string;
};
