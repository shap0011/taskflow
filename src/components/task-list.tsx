import { TaskItem } from "@/components/task-item";
import { sortTasks } from "@/lib/tasks";
import type { Task } from "@/types/task";

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onEditTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export function TaskList({
  tasks,
  onToggleTask,
  onEditTask,
  onDeleteTask,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="mt-4 rounded-lg border border-dashed border-border px-4 py-12 text-center">
        <p className="font-medium">No tasks yet</p>
        <p className="mt-1 text-sm text-muted">Add your first task above.</p>
      </div>
    );
  }

  return (
    <ul className="mt-4 space-y-3">
      {sortTasks(tasks).map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggleTask}
          onEdit={onEditTask}
          onDelete={onDeleteTask}
        />
      ))}
    </ul>
  );
}
