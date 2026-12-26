import type { Task } from "@/types/task";

const TITLE_MAX_LENGTH = 120;

/** The parts of a task that the user provides. */
export type TaskDraft = Pick<
  Task,
  "title" | "description" | "priority" | "dueDate"
>;

/** Returns an error message, or null when the title is valid. */
export function getTitleError(title: string): string | null {
  const length = title.trim().length;

  if (length === 0) {
    return "Enter a task title.";
  }
  if (length > TITLE_MAX_LENGTH) {
    return `Title must be ${TITLE_MAX_LENGTH} characters or fewer. It is now ${length}.`;
  }
  return null;
}

export function createTask(draft: TaskDraft): Task {
  return {
    ...draft,
    id: crypto.randomUUID(),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
}
