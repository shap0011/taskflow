import { getDescriptionError, getTitleError, isTaskPriority } from "@/lib/tasks";
import type { Task, TaskStatus } from "@/types/task";

/** The only localStorage key TaskFlow reads or writes. */
const STORAGE_KEY = "taskflow:tasks";

/** Increase this when the stored format changes. */
const STORAGE_VERSION = 1;

interface StoredData {
  version: typeof STORAGE_VERSION;
  tasks: readonly Task[];
}

/**
 * Why stored data could not be used:
 * - "malformed": not valid JSON, including empty text
 * - "incompatible": valid JSON, but not this format version
 * - "invalid": this version, but a task or the list breaks a rule
 */
export type UnreadableReason = "malformed" | "incompatible" | "invalid";

export type ParseResult =
  | { status: "parsed"; tasks: Task[] }
  | { status: "unreadable"; reason: UnreadableReason };

export type LoadResult =
  | ParseResult
  /** Nothing has been saved yet, so saving is safe. */
  | { status: "missing" }
  /** The browser refused access, so existing data cannot be ruled out. */
  | { status: "unavailable" };

export type SaveResult =
  | { status: "saved" }
  | { status: "failed"; reason: "full" | "other" };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTaskStatus(value: unknown): value is TaskStatus {
  return value === "pending" || value === "completed";
}

function getDaysInMonth(year: number, month: number): number {
  if (month === 2) {
    const isLeapYear =
      (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    return isLeapYear ? 29 : 28;
  }
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

/** Checks for a real "YYYY-MM-DD" date, from year 0001 to 9999. */
function isCalendarDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [year, month, day] = value.split("-").map(Number);
  return (
    year >= 1 &&
    month >= 1 &&
    month <= 12 &&
    day >= 1 &&
    day <= getDaysInMonth(year, month)
  );
}

/**
 * Checks for the exact format that `toISOString()` produces, with a four-digit
 * year. Longer years start with a sign, which would break sorting as text.
 */
function isUtcTimestamp(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-/.test(value)) {
    return false;
  }
  const date = new Date(value);
  // toISOString() throws an error for an invalid date, so check that first.
  return !Number.isNaN(date.getTime()) && date.toISOString() === value;
}

function isTask(value: unknown): value is Task {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    value.id.trim() !== "" &&
    typeof value.title === "string" &&
    getTitleError(value.title) === null &&
    (value.description === null ||
      (typeof value.description === "string" &&
        getDescriptionError(value.description) === null)) &&
    typeof value.priority === "string" &&
    isTaskPriority(value.priority) &&
    (value.dueDate === null || isCalendarDate(value.dueDate)) &&
    isTaskStatus(value.status) &&
    isUtcTimestamp(value.createdAt)
  );
}

function hasUniqueIds(tasks: readonly Task[]): boolean {
  return new Set(tasks.map((task) => task.id)).size === tasks.length;
}

export function serializeTasks(tasks: readonly Task[]): string {
  const data: StoredData = { version: STORAGE_VERSION, tasks };
  return JSON.stringify(data);
}

/** Accepts all of the stored tasks or none, so that none are lost unnoticed. */
export function parseTasks(text: string): ParseResult {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { status: "unreadable", reason: "malformed" };
  }

  if (!isRecord(data) || data.version !== STORAGE_VERSION) {
    return { status: "unreadable", reason: "incompatible" };
  }

  const tasks: unknown = data.tasks;
  if (!Array.isArray(tasks) || !tasks.every(isTask) || !hasUniqueIds(tasks)) {
    return { status: "unreadable", reason: "invalid" };
  }
  return { status: "parsed", tasks };
}

/** Reads the saved tasks. Never writes, so it cannot damage stored data. */
export function loadTasks(): LoadResult {
  let text: string | null;
  try {
    text = localStorage.getItem(STORAGE_KEY);
  } catch {
    return { status: "unavailable" };
  }
  // Only null means "missing". Empty text is existing, unreadable data.
  return text === null ? { status: "missing" } : parseTasks(text);
}

/**
 * Replaces the saved tasks. If this fails, the previous data stays as it was.
 *
 * Call only when loading succeeded or found nothing, or after the user confirms
 * replacing unreadable data. Open tabs are not synchronized: the last to save
 * wins, and can overwrite changes made in another tab.
 */
export function saveTasks(tasks: readonly Task[]): SaveResult {
  try {
    localStorage.setItem(STORAGE_KEY, serializeTasks(tasks));
    return { status: "saved" };
  } catch (error) {
    const isFull =
      error instanceof DOMException && error.name === "QuotaExceededError";
    return { status: "failed", reason: isFull ? "full" : "other" };
  }
}
