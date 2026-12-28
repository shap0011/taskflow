import { useRef, useState } from "react";
import { loadTasks, saveTasks } from "@/lib/task-storage";
import type { Task } from "@/types/task";

/**
 * - "saved": the tasks shown match the saved tasks
 * - "failed": the last save failed; the next change tries again
 * - "unreadable": existing data could not be read, so saving is paused
 * - "unavailable": the browser blocks storage, so saving is paused
 */
export type SaveStatus = "saved" | "failed" | "unreadable" | "unavailable";

interface StoredTasks {
  tasks: Task[];
  saveStatus: SaveStatus;
}

function loadStoredTasks(): StoredTasks {
  const result = loadTasks();
  switch (result.status) {
    case "parsed":
      return { tasks: result.tasks, saveStatus: "saved" };
    case "missing":
      return { tasks: [], saveStatus: "saved" };
    case "unreadable":
    case "unavailable":
      return { tasks: [], saveStatus: result.status };
  }
}

/** Keeps the tasks in state and saves every change. Runs only in the browser. */
export function useStoredTasks() {
  const [stored, setStored] = useState(loadStoredTasks);
  // Always holds the newest tasks, even before React renders them again.
  const latestRef = useRef(stored);

  /** Call from event handlers only, because it writes to localStorage. */
  function updateTasks(getNewTasks: (currentTasks: Task[]) => Task[]) {
    const { tasks, saveStatus } = latestRef.current;
    const newTasks = getNewTasks(tasks);
    const isPaused =
      saveStatus === "unreadable" || saveStatus === "unavailable";

    const newStored: StoredTasks = {
      tasks: newTasks,
      saveStatus: isPaused ? saveStatus : saveTasks(newTasks).status,
    };
    latestRef.current = newStored;
    setStored(newStored);
  }

  return { tasks: stored.tasks, saveStatus: stored.saveStatus, updateTasks };
}
