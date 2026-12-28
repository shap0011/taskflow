import type { TaskFilter } from "@/lib/tasks";

interface EmptyMessage {
  title: string;
  hint: string;
}

const NO_TASKS: EmptyMessage = {
  title: "No tasks yet",
  hint: "Add your first task above.",
};

const NO_MATCHES: Record<TaskFilter, EmptyMessage> = {
  all: NO_TASKS,
  pending: {
    title: "No pending tasks",
    hint: "Every task is completed. Add a new task or view completed tasks.",
  },
  completed: {
    title: "No completed tasks",
    hint: "Switch to All or Pending and mark a task as completed.",
  },
};

interface TaskListEmptyProps {
  filter: TaskFilter;
  /** Whether any tasks exist, including tasks hidden by the filter. */
  hasTasks: boolean;
}

/** Explains why the list is empty. */
export function TaskListEmpty({ filter, hasTasks }: TaskListEmptyProps) {
  const { title, hint } = hasTasks ? NO_MATCHES[filter] : NO_TASKS;

  return (
    <div className="mt-3 rounded-lg border border-dashed border-border px-4 py-12 text-center">
      <p className="font-medium">{title}</p>
      <p className="mt-1 text-sm text-muted">{hint}</p>
    </div>
  );
}
