import { useImperativeHandle, useRef, useState } from "react";
import type { Ref } from "react";
import { CalendarAgenda } from "@/components/calendar-agenda";
import { CalendarGrid } from "@/components/calendar-grid";
import { useToday } from "@/hooks/use-today";
import {
  formatMonth,
  getAdjacentMonth,
  getMonthDates,
  getMonthOfDate,
  getToday,
  groupTasksByDate,
} from "@/lib/calendar";
import { formatDueDate } from "@/lib/tasks";
import type { Task } from "@/types/task";

const NAV_BUTTON_CLASSES =
  "cursor-pointer rounded-lg border border-muted px-3 py-1.5 text-sm font-medium hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50";

/** Explains why an edited task is no longer in the displayed month. */
function describeDeparture({ title, dueDate }: Task): string {
  return dueDate === null
    ? `“${title}” no longer has a due date. It is still in your task list.`
    : `“${title}” moved to ${formatDueDate(dueDate)}.`;
}

export interface CalendarHandle {
  /** Call after the user edits a task that they opened from the calendar. */
  restoreFocus: (taskId: string) => void;
}

interface CalendarSectionProps {
  ref: Ref<CalendarHandle>;
  /** Every task, including those the task list's filter hides. */
  tasks: readonly Task[];
  onEditTask: (id: string) => void;
}

/** Runs only in the browser, because the server cannot know the user's date. */
export function CalendarSection({
  ref,
  tasks,
  onEditTask,
}: CalendarSectionProps) {
  const today = useToday();
  // Set once, so that the month does not change by itself after midnight.
  const [month, setMonth] = useState(() => getMonthOfDate(today));
  // The task as it was when a calendar edit moved it out of the displayed month.
  const [departedTask, setDepartedTask] = useState<Task | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const monthHeadingRef = useRef<HTMLHeadingElement>(null);

  const tasksByDate = groupTasksByDate(tasks);
  const datesWithTasks = getMonthDates(month).filter((date) =>
    tasksByDate.has(date),
  );
  // Every change to a task creates a new object, so a later edit, completion or
  // deletion of this task ends the message for good.
  const isDepartureCurrent =
    departedTask !== null && tasks.includes(departedTask);

  useImperativeHandle(ref, () => ({
    restoreFocus(taskId) {
      const buttons = sectionRef.current?.querySelectorAll<HTMLButtonElement>(
        "button[data-task-id]",
      );
      // Each task has a button in the grid and one in the agenda, and the
      // screen width decides which one is visible.
      const taskButton = Array.from(buttons ?? []).find(
        (button) =>
          button.dataset.taskId === taskId && button.checkVisibility(),
      );
      const target = taskButton ?? monthHeadingRef.current;
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "nearest" });
      setDepartedTask(
        taskButton ? null : (tasks.find((task) => task.id === taskId) ?? null),
      );
    },
  }));

  function showAdjacentMonth(direction: "previous" | "next") {
    const newMonth = getAdjacentMonth(month, direction);
    if (newMonth && getAdjacentMonth(newMonth, direction) === null) {
      // The clicked button is about to be disabled, which would lose its focus.
      monthHeadingRef.current?.focus();
    }
    setMonth(
      (currentMonth) =>
        getAdjacentMonth(currentMonth, direction) ?? currentMonth,
    );
    setDepartedTask(null);
  }

  function showCurrentMonth() {
    // Read the clock again, because `today` can be up to a minute old.
    setMonth(getMonthOfDate(getToday()));
    setDepartedTask(null);
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="calendar-heading"
      className="rounded-xl border border-border bg-surface p-4 shadow-sm sm:p-6"
    >
      <h2 id="calendar-heading" className="text-lg font-semibold">
        Calendar
      </h2>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        {/* Screen readers announce the new month after it changes. */}
        <h3
          ref={monthHeadingRef}
          id="calendar-month"
          tabIndex={-1}
          aria-live="polite"
          className="scroll-my-4 rounded-sm font-semibold focus:outline-2 focus:outline-offset-4 focus:outline-primary"
        >
          {formatMonth(month)}
        </h3>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={getAdjacentMonth(month, "previous") === null}
            onClick={() => showAdjacentMonth("previous")}
            className={NAV_BUTTON_CLASSES}
          >
            Previous<span className="sr-only"> month</span>
          </button>
          <button
            type="button"
            onClick={showCurrentMonth}
            className={NAV_BUTTON_CLASSES}
          >
            Today
          </button>
          <button
            type="button"
            disabled={getAdjacentMonth(month, "next") === null}
            onClick={() => showAdjacentMonth("next")}
            className={NAV_BUTTON_CLASSES}
          >
            Next<span className="sr-only"> month</span>
          </button>
        </div>
      </div>
      {/* Always present, because screen readers announce changes inside it. */}
      <div role="status" className="text-sm wrap-anywhere">
        {isDepartureCurrent && (
          <p className="mt-3">{describeDeparture(departedTask)}</p>
        )}
      </div>
      <CalendarGrid
        month={month}
        today={today}
        labelledBy="calendar-month"
        tasksByDate={tasksByDate}
        onEditTask={onEditTask}
      />
      {datesWithTasks.length === 0 ? (
        <p className="mt-4 text-sm text-muted">No tasks are due this month.</p>
      ) : (
        <CalendarAgenda
          dates={datesWithTasks}
          tasksByDate={tasksByDate}
          onEditTask={onEditTask}
        />
      )}
    </section>
  );
}
