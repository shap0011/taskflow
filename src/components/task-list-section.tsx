import { useRef } from "react";
import { TaskForm } from "@/components/task-form";
import { TaskList } from "@/components/task-list";
import type { TaskDraft } from "@/lib/tasks";
import type { Task } from "@/types/task";

interface TaskListSectionProps {
  tasks: Task[];
  onCreateTask: (draft: TaskDraft) => void;
  onToggleTask: (id: string) => void;
  onEditTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export function TaskListSection({
  tasks,
  onCreateTask,
  onToggleTask,
  onEditTask,
  onDeleteTask,
}: TaskListSectionProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  function handleDeleteTask(id: string) {
    onDeleteTask(id);
    // The Delete button is gone, so give focus a sensible new place.
    headingRef.current?.focus();
  }

  return (
    <section
      aria-labelledby="tasks-heading"
      className="rounded-xl border border-border bg-surface p-4 shadow-sm sm:p-6"
    >
      <h2
        ref={headingRef}
        id="tasks-heading"
        tabIndex={-1}
        className="w-fit scroll-my-4 rounded-sm text-lg font-semibold focus:outline-2 focus:outline-offset-4 focus:outline-primary"
      >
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
        onDeleteTask={handleDeleteTask}
      />
    </section>
  );
}
