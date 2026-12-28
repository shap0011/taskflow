import { useRef } from "react";
import { StorageNotice } from "@/components/storage-notice";
import { TaskForm } from "@/components/task-form";
import { TaskList } from "@/components/task-list";
import type { SaveStatus } from "@/hooks/use-stored-tasks";
import type { ReplaceResult } from "@/lib/task-storage";
import type { TaskDraft } from "@/lib/tasks";
import type { Task } from "@/types/task";

interface TaskListSectionProps {
  tasks: Task[];
  saveStatus: SaveStatus;
  onCreateTask: (draft: TaskDraft) => void;
  onToggleTask: (id: string) => void;
  onEditTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onReplaceTasks: () => ReplaceResult;
}

export function TaskListSection({
  tasks,
  saveStatus,
  onCreateTask,
  onToggleTask,
  onEditTask,
  onDeleteTask,
  onReplaceTasks,
}: TaskListSectionProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  function handleDeleteTask(id: string) {
    onDeleteTask(id);
    // The Delete button is gone, so give focus a sensible new place.
    headingRef.current?.focus();
  }

  function handleReplaceTasks(): ReplaceResult {
    const result = onReplaceTasks();
    if (result === "replaced" || result === "changed") {
      // The Replace button is gone, so give focus a sensible new place.
      headingRef.current?.focus();
    }
    return result;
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
      <StorageNotice
        saveStatus={saveStatus}
        taskCount={tasks.length}
        onReplaceTasks={handleReplaceTasks}
      />
      <TaskForm submitLabel="Add task" onSubmit={onCreateTask} />
      <TaskList
        tasks={tasks}
        onToggleTask={onToggleTask}
        onEditTask={onEditTask}
        onDeleteTask={handleDeleteTask}
      />
    </section>
  );
}
