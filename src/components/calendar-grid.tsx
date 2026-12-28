import { CalendarTaskButton } from "@/components/calendar-task-button";
import { WEEKDAYS, getMonthWeeks } from "@/lib/calendar";
import type { CalendarMonth } from "@/lib/calendar";
import type { Task } from "@/types/task";

interface CalendarGridProps {
  month: CalendarMonth;
  /** Today's date as "YYYY-MM-DD". */
  today: string;
  /** ID of the heading that names the month. */
  labelledBy: string;
  tasksByDate: ReadonlyMap<string, readonly Task[]>;
  onEditTask: (id: string) => void;
}

/**
 * One month as a table, with weeks starting on Sunday. Phones show how many
 * tasks each day has, and wider screens show the tasks.
 */
export function CalendarGrid({
  month,
  today,
  labelledBy,
  tasksByDate,
  onEditTask,
}: CalendarGridProps) {
  return (
    <table
      aria-labelledby={labelledBy}
      className="mt-4 w-full table-fixed border-collapse"
    >
      <thead>
        <tr>
          {WEEKDAYS.map((weekday) => (
            <th
              key={weekday}
              scope="col"
              className="pb-2 text-xs font-medium text-muted"
            >
              <span aria-hidden="true">{weekday.slice(0, 3)}</span>
              <span className="sr-only">{weekday}</span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {getMonthWeeks(month).map((week, weekIndex) => (
          <tr key={weekIndex}>
            {week.map((date, dayIndex) =>
              date === null ? (
                <td
                  key={dayIndex}
                  className="border border-border bg-background"
                />
              ) : (
                <CalendarDay
                  key={dayIndex}
                  date={date}
                  isToday={date === today}
                  tasks={tasksByDate.get(date) ?? []}
                  onEditTask={onEditTask}
                />
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

interface CalendarDayProps {
  /** The day's date as "YYYY-MM-DD". */
  date: string;
  isToday: boolean;
  tasks: readonly Task[];
  onEditTask: (id: string) => void;
}

function CalendarDay({ date, isToday, tasks, onEditTask }: CalendarDayProps) {
  return (
    <td className="h-14 border border-border p-0.5 align-top sm:h-24">
      <time
        dateTime={date}
        aria-current={isToday ? "date" : undefined}
        className={`mx-auto flex size-6 items-center justify-center text-xs sm:mx-0 ${isToday ? "rounded-full bg-primary font-bold text-white" : ""}`}
      >
        {Number(date.slice(8))}
      </time>
      {tasks.length > 0 && (
        <>
          <p className="mx-auto mt-0.5 w-fit min-w-5 rounded bg-indigo-100 px-0.5 text-center text-xs font-semibold text-indigo-800 sm:hidden">
            {tasks.length}
            <span className="sr-only">
              {tasks.length === 1 ? " task" : " tasks"}
            </span>
          </p>
          <ul className="mt-1 hidden space-y-1 sm:block">
            {tasks.map((task) => (
              <li key={task.id}>
                <CalendarTaskButton task={task} isCompact onEdit={onEditTask} />
              </li>
            ))}
          </ul>
        </>
      )}
    </td>
  );
}
