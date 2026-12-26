import type { Task, TaskStatus } from "@/types/task";

const STATUS_LABELS: Record<TaskStatus, string> = {
  pending: "Pending",
  completed: "Completed",
};

interface TaskListProps {
  tasks: Task[];
}

export function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="mt-4 rounded-lg border border-dashed border-border px-4 py-12 text-center">
        <p className="font-medium">No tasks yet</p>
        <p className="mt-1 text-sm text-muted">Add your first task above.</p>
      </div>
    );
  }

  return (
    <ul className="mt-4 space-y-3">
      {tasks.map((task) => (
        <li key={task.id} className="rounded-lg border border-border p-4">
          <p className="font-medium wrap-break-word">{task.title}</p>
          <p className="mt-1 text-sm text-muted">
            {STATUS_LABELS[task.status]}
          </p>
        </li>
      ))}
    </ul>
  );
}
