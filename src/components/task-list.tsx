import { PRIORITY_LABELS, formatDueDate, sortTasks } from "@/lib/tasks";
import type { Task, TaskPriority, TaskStatus } from "@/types/task";

const STATUS_LABELS: Record<TaskStatus, string> = {
  pending: "Pending",
  completed: "Completed",
};

const PRIORITY_BADGE_CLASSES: Record<TaskPriority, string> = {
  low: "bg-slate-100 text-slate-700",
  medium: "bg-amber-100 text-amber-800",
  high: "bg-red-100 text-red-800",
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
      {sortTasks(tasks).map((task) => (
        <li key={task.id} className="rounded-lg border border-border p-4">
          <p className="font-medium wrap-anywhere">{task.title}</p>
          {task.description !== null && (
            <p className="mt-1 text-sm whitespace-pre-wrap wrap-anywhere">
              {task.description}
            </p>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
            <span
              className={`rounded-full px-2.5 py-0.5 font-medium ${PRIORITY_BADGE_CLASSES[task.priority]}`}
            >
              {PRIORITY_LABELS[task.priority]} priority
            </span>
            {task.dueDate !== null && (
              <span>
                Due{" "}
                <time dateTime={task.dueDate}>
                  {formatDueDate(task.dueDate)}
                </time>
              </span>
            )}
            <span>{STATUS_LABELS[task.status]}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
