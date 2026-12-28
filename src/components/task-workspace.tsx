"use client";

import { Suspense, use, useRef, useState } from "react";
import { browser } from "react-dom";
import { CalendarSection } from "@/components/calendar-section";
import type { CalendarHandle } from "@/components/calendar-section";
import { EditTaskDialog } from "@/components/edit-task-dialog";
import { TaskListSection } from "@/components/task-list-section";
import { useStoredTasks } from "@/hooks/use-stored-tasks";
import { createTask, toggleTaskStatus, updateTask } from "@/lib/tasks";
import type { TaskDraft } from "@/lib/tasks";

const LAYOUT_CLASSES =
  "mt-6 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]";
const LOADING_CARD_CLASSES =
  "min-h-160 rounded-xl border border-border bg-surface p-4 shadow-sm sm:p-6";

interface EditingTask {
  id: string;
  openedFrom: "list" | "calendar";
}

export function TaskWorkspace() {
  return (
    <Suspense fallback={<LoadingWorkspace />}>
      <BrowserTaskWorkspace />
    </Suspense>
  );
}

/**
 * Included in the server's HTML and shown until the browser takes over, because
 * the server knows neither the saved tasks nor the user's current date.
 */
function LoadingWorkspace() {
  return (
    <div className={LAYOUT_CLASSES}>
      <section className={LOADING_CARD_CLASSES}>
        <h2 className="text-lg font-semibold">Tasks</h2>
        <p className="mt-4 text-sm text-muted">Loading tasks…</p>
      </section>
      <section className={LOADING_CARD_CLASSES}>
        <h2 className="text-lg font-semibold">Calendar</h2>
        <p className="mt-4 text-sm text-muted">Loading calendar…</p>
      </section>
    </div>
  );
}

function BrowserTaskWorkspace() {
  use(browser("Saved tasks are in localStorage."));

  const { tasks, saveStatus, updateTasks, replaceUnreadableTasks } =
    useStoredTasks();
  const [editing, setEditing] = useState<EditingTask | null>(null);
  const calendarRef = useRef<CalendarHandle>(null);

  const editingTask = tasks.find((task) => task.id === editing?.id);

  function handleCreateTask(draft: TaskDraft) {
    const newTask = createTask(draft);
    updateTasks((currentTasks) => [...currentTasks, newTask]);
  }

  function handleToggleTask(id: string) {
    updateTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? toggleTaskStatus(task) : task,
      ),
    );
  }

  function handleUpdateTask(id: string, draft: TaskDraft) {
    updateTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? updateTask(task, draft) : task,
      ),
    );
  }

  function handleDeleteTask(id: string) {
    updateTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id),
    );
  }

  function handleCloseEditor() {
    setEditing(null);
    // Closing returns focus to the button that opened the dialog. A calendar
    // button can be gone by then, if the due date or the layout changed.
    if (editing?.openedFrom === "calendar") {
      calendarRef.current?.restoreFocus(editing.id);
    }
  }

  return (
    <div className={LAYOUT_CLASSES}>
      <TaskListSection
        tasks={tasks}
        saveStatus={saveStatus}
        onCreateTask={handleCreateTask}
        onToggleTask={handleToggleTask}
        onEditTask={(id) => setEditing({ id, openedFrom: "list" })}
        onDeleteTask={handleDeleteTask}
        onReplaceTasks={replaceUnreadableTasks}
      />
      <CalendarSection
        ref={calendarRef}
        tasks={tasks}
        onEditTask={(id) => setEditing({ id, openedFrom: "calendar" })}
      />
      {editingTask && (
        <EditTaskDialog
          task={editingTask}
          onSave={(draft) => handleUpdateTask(editingTask.id, draft)}
          onClose={handleCloseEditor}
        />
      )}
    </div>
  );
}
