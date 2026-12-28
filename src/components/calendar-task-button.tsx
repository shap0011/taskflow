import { PRIORITY_BADGE_CLASSES, STATUS_LABELS } from "@/components/task-item";
import { PRIORITY_LABELS, formatDueDate } from "@/lib/tasks";
import type { Task } from "@/types/task";

interface CalendarTaskButtonProps {
  task: Task;
  /** Shows less text, for the narrow columns of the month grid. */
  isCompact?: boolean;
  onEdit: (id: string) => void;
}

/** A task in the calendar. Selecting it opens it for editing. */
export function CalendarTaskButton({
  task,
  isCompact = false,
  onEdit,
}: CalendarTaskButtonProps) {
  const isCompleted = task.status === "completed";
  const priority = PRIORITY_LABELS[task.priority];
  // "Completed" is wider than the narrowest calendar column.
  const status =
    isCompact && isCompleted ? "Done" : STATUS_LABELS[task.status];

  // Includes the full title and the date, which the grid can cut off or omit.
  const labelParts = [`Edit ${task.title}`, `${priority} priority`, status];
  if (task.dueDate !== null) {
    labelParts.push(`due ${formatDueDate(task.dueDate)}`);
  }

  return (
    <button
      type="button"
      data-task-id={task.id}
      aria-label={labelParts.join(", ")}
      onClick={() => onEdit(task.id)}
      className={`block w-full cursor-pointer scroll-my-4 rounded border border-border bg-surface text-left hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary ${isCompact ? "p-1 text-xs" : "px-3 py-2 text-sm"}`}
    >
      <span
        className={`font-medium wrap-anywhere ${isCompact ? "line-clamp-3" : "block"} ${isCompleted ? "text-muted line-through" : ""}`}
      >
        {task.title}
      </span>
      <span
        className={`mt-1 flex flex-wrap items-center text-muted ${isCompact ? "gap-x-1" : "gap-x-3 gap-y-1"}`}
      >
        <span
          className={`rounded-full font-medium ${PRIORITY_BADGE_CLASSES[task.priority]} ${isCompact ? "px-1" : "px-2.5 py-0.5"}`}
        >
          {isCompact ? priority : `${priority} priority`}
        </span>
        <span>{status}</span>
      </span>
    </button>
  );
}
