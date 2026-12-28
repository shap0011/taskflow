import type { Task, TaskPriority, TaskStatus } from "@/types/task";

const TITLE_MAX_LENGTH = 120;
const DESCRIPTION_MAX_LENGTH = 500;

export const TASK_PRIORITIES: readonly TaskPriority[] = [
  "low",
  "medium",
  "high",
];

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

/** Which tasks the list shows: every task, or those with one status. */
export type TaskFilter = "all" | TaskStatus;

export const TASK_FILTERS: readonly TaskFilter[] = [
  "all",
  "pending",
  "completed",
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** The parts of a task that the user provides. */
export type TaskDraft = Pick<
  Task,
  "title" | "description" | "priority" | "dueDate"
>;

export function isTaskPriority(value: string): value is TaskPriority {
  return TASK_PRIORITIES.some((priority) => priority === value);
}

/** Trims text and converts a blank result to null. */
export function blankToNull(text: string): string | null {
  const trimmed = text.trim();
  return trimmed === "" ? null : trimmed;
}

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

/** Returns an error message, or null when the description is valid. */
export function getDescriptionError(description: string): string | null {
  const length = description.trim().length;

  return length > DESCRIPTION_MAX_LENGTH
    ? `Description must be ${DESCRIPTION_MAX_LENGTH} characters or fewer. It is now ${length}.`
    : null;
}

/** Formats "2027-01-15" as "Jan 15, 2027" without using Date or UTC. */
export function formatDueDate(dueDate: string): string {
  const [year, month, day] = dueDate.split("-");
  return `${MONTHS[Number(month) - 1]} ${Number(day)}, ${year}`;
}

function compareText(a: string, b: string): number {
  if (a === b) {
    return 0;
  }
  return a < b ? -1 : 1;
}

/** Orders by due date, then creation time. Undated tasks come last. */
function compareTasks(a: Task, b: Task): number {
  if (a.dueDate !== b.dueDate) {
    if (a.dueDate === null) {
      return 1;
    }
    if (b.dueDate === null) {
      return -1;
    }
    return compareText(a.dueDate, b.dueDate);
  }
  return compareText(a.createdAt, b.createdAt);
}

/** Returns a new array in display order without changing the original. */
export function sortTasks(tasks: readonly Task[]): Task[] {
  return tasks.toSorted(compareTasks);
}

/** Returns a new array of matching tasks without changing the original. */
export function filterTasks(
  tasks: readonly Task[],
  filter: TaskFilter,
): Task[] {
  return tasks.filter((task) => filter === "all" || task.status === filter);
}

/** Returns a copy of the task with the opposite completion status. */
export function toggleTaskStatus(task: Task): Task {
  return {
    ...task,
    status: task.status === "pending" ? "completed" : "pending",
  };
}

/** Returns a copy of the task with the user's edits applied. */
export function updateTask(task: Task, draft: TaskDraft): Task {
  return { ...task, ...draft };
}

export function createTask(draft: TaskDraft): Task {
  return {
    ...draft,
    id: crypto.randomUUID(),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
}
