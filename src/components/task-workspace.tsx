"use client";

import { useState } from "react";
import { CalendarSection } from "@/components/calendar-section";
import { TaskListSection } from "@/components/task-list-section";
import { createTask, toggleTaskStatus } from "@/lib/tasks";
import type { TaskDraft } from "@/lib/tasks";
import type { Task } from "@/types/task";

export function TaskWorkspace() {
  const [tasks, setTasks] = useState<Task[]>([]);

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

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <TaskListSection
        tasks={tasks}
        onCreateTask={handleCreateTask}
        onToggleTask={handleToggleTask}
      />
      <CalendarSection />
    </div>
  );
}
