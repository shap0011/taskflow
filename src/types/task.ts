/** How important a task is. New tasks default to "medium". */
export type TaskPriority = "low" | "medium" | "high";

/** Whether a task is finished. New tasks default to "pending". */
export type TaskStatus = "pending" | "completed";

/** A single TaskFlow task, as defined in docs/MVP.md section 3. */
export interface Task {
  /** Unique identifier. Never changes after creation. */
  readonly id: string;

  /** 1–120 characters after trimming spaces. */
  title: string;

  /** Up to 500 characters, or null when there is no description. */
  description: string | null;

  priority: TaskPriority;

  /**
   * Calendar date as "YYYY-MM-DD", or null when there is no due date.
   * Never convert to or from UTC, and never pass to `new Date(string)`.
   */
  dueDate: string | null;

  status: TaskStatus;

  /** Creation time as a UTC ISO 8601 string. Never changes after creation. */
  readonly createdAt: string;
}
