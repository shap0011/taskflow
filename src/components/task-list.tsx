import { useRef } from "react";
import { TaskItem } from "@/components/task-item";
import type { Task } from "@/types/task";

interface TaskListProps {
  /** The tasks to show, already filtered and sorted. */
  tasks: Task[];
  /** Whether toggling a task removes it from this list. */
  removesToggledTask: boolean;
  /** Called before the only task leaves, while it still has focus. */
  onLastTaskLeaving: () => void;
  onToggleTask: (id: string) => void;
  onEditTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export function TaskList({
  tasks,
  removesToggledTask,
  onLastTaskLeaving,
  onToggleTask,
  onEditTask,
  onDeleteTask,
}: TaskListProps) {
  const checkboxesRef = useRef(new Map<string, HTMLInputElement>());

  function handleToggle(id: string) {
    if (removesToggledTask) {
      // Move focus first: removing the focused checkbox would lose it.
      const index = tasks.findIndex((task) => task.id === id);
      const neighbor = tasks[index + 1] ?? tasks[index - 1];
      if (neighbor) {
        checkboxesRef.current.get(neighbor.id)?.focus();
      } else {
        onLastTaskLeaving();
      }
    }
    onToggleTask(id);
  }

  return (
    <ul className="mt-3 space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          checkboxRef={(checkbox) => {
            const checkboxes = checkboxesRef.current;
            if (checkbox) {
              checkboxes.set(task.id, checkbox);
            }
            return () => {
              checkboxes.delete(task.id);
            };
          }}
          onToggle={handleToggle}
          onEdit={onEditTask}
          onDelete={onDeleteTask}
        />
      ))}
    </ul>
  );
}
