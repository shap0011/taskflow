import { useState } from "react";
import type { Ref } from "react";
import { DeleteTaskDialog } from "@/components/delete-task-dialog";
import { PRIORITY_LABELS, formatDueDate } from "@/lib/tasks";
import type { Task, TaskPriority, TaskStatus } from "@/types/task";

export const STATUS_LABELS: Record<TaskStatus, string> = {
  pending: "Pending",
  completed: "Completed",
};

export const PRIORITY_BADGE_CLASSES: Record<TaskPriority, string> = {
  low: "bg-slate-100 text-slate-700",
  medium: "bg-amber-100 text-amber-800",
  high: "bg-red-100 text-red-800",
};

interface TaskItemProps {
  task: Task;
  checkboxRef: Ref<HTMLInputElement>;
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({
  task,
  checkboxRef,
  onToggle,
  onEdit,
  onDelete,
}: TaskItemProps) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const isCompleted = task.status === "completed";

  return (
    <li className="rounded-lg border border-border p-4">
      <label className="flex w-fit max-w-full cursor-pointer items-start gap-3">
        <input
          ref={checkboxRef}
          type="checkbox"
          checked={isCompleted}
          onChange={() => onToggle(task.id)}
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
        <span
          className={`min-w-0 font-medium wrap-anywhere ${isCompleted ? "text-muted line-through" : ""}`}
        >
          {task.title}
        </span>
      </label>
      <div className="pl-8">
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
              <time dateTime={task.dueDate}>{formatDueDate(task.dueDate)}</time>
            </span>
          )}
          <span>{STATUS_LABELS[task.status]}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-3">
          <button
            type="button"
            aria-label={`Edit ${task.title}`}
            onClick={() => onEdit(task.id)}
            className="scroll-my-2 cursor-pointer rounded-lg border border-muted px-3 py-1 text-sm font-medium hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Edit
          </button>
          <button
            type="button"
            aria-label={`Delete ${task.title}`}
            onClick={() => setIsConfirmingDelete(true)}
            className="cursor-pointer rounded-lg border border-red-700 px-3 py-1 text-sm font-medium text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Delete
          </button>
        </div>
      </div>
      {isConfirmingDelete && (
        <DeleteTaskDialog
          task={task}
          onConfirm={() => onDelete(task.id)}
          onClose={() => setIsConfirmingDelete(false)}
        />
      )}
    </li>
  );
}
