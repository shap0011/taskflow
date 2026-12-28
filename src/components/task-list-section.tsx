import { useRef, useState } from "react";
import { StorageNotice } from "@/components/storage-notice";
import { TaskFilterGroup } from "@/components/task-filter-group";
import { TaskForm } from "@/components/task-form";
import { TaskList } from "@/components/task-list";
import { TaskListEmpty } from "@/components/task-list-empty";
import type { SaveStatus } from "@/hooks/use-stored-tasks";
import type { ReplaceResult } from "@/lib/task-storage";
import { filterTasks, sortTasks } from "@/lib/tasks";
import type { TaskDraft, TaskFilter } from "@/lib/tasks";
import type { Task } from "@/types/task";

interface TaskListSectionProps {
  /** Every task, including those the filter hides. */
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
  const [filter, setFilter] = useState<TaskFilter>("all");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const selectedFilterRef = useRef<HTMLInputElement>(null);

  const visibleTasks = sortTasks(filterTasks(tasks, filter));

  function handleCreateTask(draft: TaskDraft) {
    onCreateTask(draft);
    // New tasks are pending, so the Completed filter would hide this one.
    if (filter === "completed") {
      setFilter("all");
    }
  }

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
      <TaskForm submitLabel="Add task" onSubmit={handleCreateTask} />
      <TaskFilterGroup
        selected={filter}
        selectedRef={selectedFilterRef}
        onSelect={setFilter}
      />
      {/* Announces the new count after filtering or changing tasks. */}
      <p role="status" className="mt-3 text-sm text-muted">
        {tasks.length > 0 &&
          `Showing ${visibleTasks.length} of ${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`}
      </p>
      {visibleTasks.length === 0 ? (
        <TaskListEmpty filter={filter} hasTasks={tasks.length > 0} />
      ) : (
        <TaskList
          tasks={visibleTasks}
          removesToggledTask={filter !== "all"}
          onLastTaskLeaving={() => selectedFilterRef.current?.focus()}
          onToggleTask={onToggleTask}
          onEditTask={onEditTask}
          onDeleteTask={handleDeleteTask}
        />
      )}
    </section>
  );
}
