import type { Task } from "@/types/task";

interface TaskListSectionProps {
  tasks: Task[];
}

export function TaskListSection({ tasks }: TaskListSectionProps) {
  return (
    <section
      aria-labelledby="tasks-heading"
      className="rounded-xl border border-border bg-surface p-4 shadow-sm sm:p-6"
    >
      <h2 id="tasks-heading" className="text-lg font-semibold">
        Tasks
      </h2>
      {tasks.length === 0 && (
        <div className="mt-4 rounded-lg border border-dashed border-border px-4 py-12 text-center">
          <p className="font-medium">No tasks yet</p>
          <p className="mt-1 text-sm text-muted">
            Adding tasks is not available yet.
          </p>
        </div>
      )}
    </section>
  );
}
