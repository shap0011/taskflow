import { sortTasks } from "@/lib/tasks";
import type { Task } from "@/types/task";

// These functions trust their input, because the task form and storage already
// check every due date. Dates must be real "YYYY-MM-DD" dates, and years must
// be from 1 to 9999. Other values give meaningless results, not errors.

/** The range of years that a task's due date can have. */
const MIN_YEAR = 1;
const MAX_YEAR = 9999;

export const WEEKDAYS: readonly string[] = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * A month of one year. Create it with `getMonthOfDate` or `getAdjacentMonth`,
 * which keep both numbers in range.
 */
export interface CalendarMonth {
  /** A whole number from 1 to 9999. */
  year: number;
  /** 1 for January to 12 for December, unlike JavaScript's Date. */
  month: number;
}

/** `month` must be a whole number from 1 to 12. */
export function getDaysInMonth(year: number, month: number): number {
  if (month === 2) {
    const isLeapYear =
      (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    return isLeapYear ? 29 : 28;
  }
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

/** Joins numbers into a "YYYY-MM-DD" date, like a task's due date. */
function toDateText(year: number, month: number, day: number): string {
  const yearText = String(year).padStart(4, "0");
  const monthText = String(month).padStart(2, "0");
  const dayText = String(day).padStart(2, "0");
  return `${yearText}-${monthText}-${dayText}`;
}

/** Returns the user's current date as "YYYY-MM-DD". Call in the browser only. */
export function getToday(): string {
  const now = new Date();
  // These methods use the browser's time zone. toISOString() would use UTC.
  return toDateText(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

/** `date` must be a real "YYYY-MM-DD" date, such as a task's due date. */
export function getMonthOfDate(date: string): CalendarMonth {
  const [year, month] = date.split("-").map(Number);
  return { year, month };
}

/** Returns the next or previous month, or null outside the supported years. */
export function getAdjacentMonth(
  { year, month }: CalendarMonth,
  direction: "previous" | "next",
): CalendarMonth | null {
  if (direction === "next") {
    if (month < 12) {
      return { year, month: month + 1 };
    }
    return year < MAX_YEAR ? { year: year + 1, month: 1 } : null;
  }
  if (month > 1) {
    return { year, month: month - 1 };
  }
  return year > MIN_YEAR ? { year: year - 1, month: 12 } : null;
}

/** Formats a valid month as "January 2027". */
export function formatMonth({ year, month }: CalendarMonth): string {
  return `${MONTH_NAMES[month - 1]} ${String(year).padStart(4, "0")}`;
}

/** Returns 0 for Sunday to 6 for Saturday. */
function getFirstWeekday({ year, month }: CalendarMonth): number {
  // Setting and reading in UTC keeps the browser's time zone out of it.
  // Date.UTC() is not used because it treats years 0 to 99 as 1900 to 1999.
  const firstDay = new Date(0);
  firstDay.setUTCFullYear(year, month - 1, 1);
  return firstDay.getUTCDay();
}

/** Returns every date in a valid month, in order. */
export function getMonthDates({ year, month }: CalendarMonth): string[] {
  return Array.from({ length: getDaysInMonth(year, month) }, (_, index) =>
    toDateText(year, month, index + 1),
  );
}

/**
 * Returns a valid month as weeks of seven days, starting on Sunday. Each day is
 * a "YYYY-MM-DD" date, or null for a blank before or after the month.
 */
export function getMonthWeeks(month: CalendarMonth): (string | null)[][] {
  const dates = getMonthDates(month);
  const blankCount = getFirstWeekday(month);
  const weekCount = Math.ceil((blankCount + dates.length) / 7);

  return Array.from({ length: weekCount }, (_, week) =>
    Array.from(
      { length: 7 },
      (_, weekday) => dates[week * 7 + weekday - blankCount] ?? null,
    ),
  );
}

/**
 * Groups dated tasks by due date, in the task list's order. The result is
 * read-only, because changing it would not change the tasks themselves.
 */
export function groupTasksByDate(
  tasks: readonly Task[],
): ReadonlyMap<string, readonly Task[]> {
  const tasksByDate = new Map<string, Task[]>();
  for (const task of sortTasks(tasks)) {
    if (task.dueDate !== null) {
      const sameDay = tasksByDate.get(task.dueDate);
      if (sameDay) {
        sameDay.push(task);
      } else {
        tasksByDate.set(task.dueDate, [task]);
      }
    }
  }
  return tasksByDate;
}
