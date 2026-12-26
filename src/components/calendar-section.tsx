export function CalendarSection() {
  return (
    <section
      aria-labelledby="calendar-heading"
      className="rounded-xl border border-border bg-surface p-4 shadow-sm sm:p-6"
    >
      <h2 id="calendar-heading" className="text-lg font-semibold">
        Calendar
      </h2>
      <div className="mt-4 rounded-lg border border-dashed border-border px-4 py-12 text-center">
        <p className="font-medium">Calendar coming soon</p>
        <p className="mt-1 text-sm text-muted">
          Your monthly calendar will appear here.
        </p>
      </div>
    </section>
  );
}
