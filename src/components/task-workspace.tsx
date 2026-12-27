"use client";

import { useState } from "react";
import { CalendarSection } from "@/components/calendar-section";
import { EditTaskDialog } from "@/components/edit-task-dialog";
import { TaskListSection } from "@/components/task-list-section";
import { createTask, toggleTaskStatus, updateTask } from "@/lib/tasks";
import type { TaskDraft } from "@/lib/tasks";
import type { Task } from "@/types/task";

export function TaskWorkspace() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  const editingTask = tasks.find((task) => task.id === editingTaskId);

  function handleCreateTask(draft: TaskDraft) {
    const newTask = createTask(draft);
    setTasks((currentTasks) => [...currentTasks, newTask]);
  }

  function handleToggleTask(id: string) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? toggleTaskStatus(task) : task,
      ),
    );
  }

  function handleUpdateTask(id: string, draft: TaskDraft) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? updateTask(task, draft) : task,
      ),
    );
  }

  function handleDeleteTask(id: string) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <TaskListSection
        tasks={tasks}
        onCreateTask={handleCreateTask}
        onToggleTask={handleToggleTask}
        onEditTask={setEditingTaskId}
        onDeleteTask={handleDeleteTask}
      />
      <CalendarSection />
      {editingTask && (
        <EditTaskDialog
          task={editingTask}
          onSave={(draft) => handleUpdateTask(editingTask.id, draft)}
          onClose={() => setEditingTaskId(null)}
        />
      )}
    </div>
  );
}
