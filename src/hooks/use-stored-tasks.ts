import { useRef, useState } from "react";
import { loadTasks, replaceIfUnchanged, saveTasks } from "@/lib/task-storage";
import type { ReplaceResult } from "@/lib/task-storage";
import type { Task } from "@/types/task";

/**
 * - "saved": the tasks shown match the saved tasks
 * - "failed": the last save failed; the next change tries again
 * - "unreadable": existing data could not be read, so saving is paused
 * - "changed": unreadable data changed elsewhere, so saving stays paused
 * - "unavailable": the browser blocks storage, so saving is paused
 */
export type SaveStatus =
  | "saved"
  | "failed"
  | "unreadable"
  | "changed"
  | "unavailable";

interface StoredTasks {
  tasks: Task[];
  saveStatus: SaveStatus;
  /** The exact unreadable data, or null when there is none to replace. */
  unreadableText: string | null;
}

function loadStoredTasks(): StoredTasks {
  const result = loadTasks();
  switch (result.status) {
    case "parsed":
      return { tasks: result.tasks, saveStatus: "saved", unreadableText: null };
    case "missing":
      return { tasks: [], saveStatus: "saved", unreadableText: null };
    case "unreadable":
      return {
        tasks: [],
        saveStatus: "unreadable",
        unreadableText: result.text,
      };
    case "unavailable":
      return { tasks: [], saveStatus: "unavailable", unreadableText: null };
  }
}

/** Keeps the tasks in state and saves every change. Runs only in the browser. */
export function useStoredTasks() {
  const [stored, setStored] = useState(loadStoredTasks);
  // Always holds the newest tasks, even before React renders them again.
  const latestRef = useRef(stored);

  function setLatest(newStored: StoredTasks) {
    latestRef.current = newStored;
    setStored(newStored);
  }

  /** Call from event handlers only, because it writes to localStorage. */
  function updateTasks(getNewTasks: (currentTasks: Task[]) => Task[]) {
    const { tasks, saveStatus, unreadableText } = latestRef.current;
    const newTasks = getNewTasks(tasks);
    // Every other status means that saving is paused.
    const canSave = saveStatus === "saved" || saveStatus === "failed";

    setLatest({
      tasks: newTasks,
      saveStatus: canSave ? saveTasks(newTasks).status : saveStatus,
      unreadableText,
    });
  }

  /**
   * Permanently overwrites unreadable data with the current tasks, and resumes
   * saving. Unless the result is "replaced", nothing was written and saving
   * stays paused. Call only after the user confirms.
   */
  function replaceUnreadableTasks(): ReplaceResult {
    const { tasks, unreadableText } = latestRef.current;
    if (unreadableText === null) {
      return "failed";
    }
    const result = replaceIfUnchanged(unreadableText, tasks);
    if (result === "replaced") {
      setLatest({ tasks, saveStatus: "saved", unreadableText: null });
    } else if (result === "changed") {
      setLatest({ tasks, saveStatus: "changed", unreadableText: null });
    }
    return result;
  }

  return {
    tasks: stored.tasks,
    saveStatus: stored.saveStatus,
    updateTasks,
    replaceUnreadableTasks,
  };
}
