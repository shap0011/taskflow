import { TaskForm } from "@/components/task-form";
import { TaskList } from "@/components/task-list";
import type { TaskDraft } from "@/lib/tasks";
import type { Task } from "@/types/task";

interface TaskListSectionProps {
  tasks: Task[];
  onCreateTask: (draft: TaskDraft) => void;
  onToggleTask: (id: string) => void;
  onEditTask: (id: string) => void;
}

export function TaskListSection({
  tasks,
  onCreateTask,
  onToggleTask,
  onEditTask,
}: TaskListSectionProps) {
  return (
    <section
      aria-labelledby="tasks-heading"
      className="rounded-xl border border-border bg-surface p-4 shadow-sm sm:p-6"
    >
      <h2 id="tasks-heading" className="text-lg font-semibold">
        Tasks
      </h2>
      <TaskForm submitLabel="Add task" onSubmit={onCreateTask} />
      <p className="mt-3 text-sm text-muted">
        Tasks are kept only until you reload the page.
      </p>
      <TaskList
        tasks={tasks}
        onToggleTask={onToggleTask}
        onEditTask={onEditTask}
      />
    </section>
  );
}
