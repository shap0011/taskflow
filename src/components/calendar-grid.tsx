import { WEEKDAYS, getMonthWeeks } from "@/lib/calendar";
import type { CalendarMonth } from "@/lib/calendar";

interface CalendarGridProps {
  month: CalendarMonth;
  /** Today's date as "YYYY-MM-DD". */
  today: string;
  /** ID of the heading that names the month. */
  labelledBy: string;
}

/** One month as a table, with weeks starting on Sunday. */
export function CalendarGrid({ month, today, labelledBy }: CalendarGridProps) {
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
}

function CalendarDay({ date, isToday }: CalendarDayProps) {
  return (
    <td className="h-14 border border-border p-0.5 align-top sm:h-24">
      <time
        dateTime={date}
        aria-current={isToday ? "date" : undefined}
        className={`mx-auto flex size-6 items-center justify-center text-xs sm:mx-0 ${isToday ? "rounded-full bg-primary font-bold text-white" : ""}`}
      >
        {Number(date.slice(8))}
      </time>
    </td>
  );
}
