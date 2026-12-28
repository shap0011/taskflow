import { CalendarTaskButton } from "@/components/calendar-task-button";
import { formatDueDate } from "@/lib/tasks";
import type { Task } from "@/types/task";

interface CalendarAgendaProps {
  /** The displayed month's dates that have tasks. */
  dates: readonly string[];
  tasksByDate: ReadonlyMap<string, readonly Task[]>;
  onEditTask: (id: string) => void;
}

/** The month's tasks by day, for phones, where grid columns are too narrow. */
export function CalendarAgenda({
  dates,
  tasksByDate,
  onEditTask,
}: CalendarAgendaProps) {
  return (
    <div className="mt-6 space-y-4 sm:hidden">
      {dates.map((date) => (
        <div key={date}>
          <h4 className="text-sm font-semibold">{formatDueDate(date)}</h4>
          <ul className="mt-2 space-y-2">
            {tasksByDate.get(date)?.map((task) => (
              <li key={task.id}>
                <CalendarTaskButton task={task} onEdit={onEditTask} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
