import { useRef, useState } from "react";
import { CalendarGrid } from "@/components/calendar-grid";
import { useToday } from "@/hooks/use-today";
import {
  formatMonth,
  getAdjacentMonth,
  getMonthOfDate,
  getToday,
} from "@/lib/calendar";

const NAV_BUTTON_CLASSES =
  "cursor-pointer rounded-lg border border-muted px-3 py-1.5 text-sm font-medium hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50";

/** Runs only in the browser, because the server cannot know the user's date. */
export function CalendarSection() {
  const today = useToday();
  // Set once, so that the month does not change by itself after midnight.
  const [month, setMonth] = useState(() => getMonthOfDate(today));
  const monthHeadingRef = useRef<HTMLHeadingElement>(null);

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
  }

  function showCurrentMonth() {
    // Read the clock again, because `today` can be up to a minute old.
    setMonth(getMonthOfDate(getToday()));
  }

  return (
    <section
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
      <CalendarGrid month={month} today={today} labelledBy="calendar-month" />
    </section>
  );
}
