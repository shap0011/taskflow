import { useState } from "react";
import { ConfirmDialog } from "@/components/confirm-dialog";
import type { ReplaceResult } from "@/lib/task-storage";

/** Problems the user can try again after. The others remove this component. */
const ERRORS: Partial<Record<ReplaceResult, string>> = {
  failed:
    "Your saved tasks could not be replaced, so nothing was overwritten. You can try again.",
  unchecked:
    "TaskFlow could not check whether your saved tasks have changed, so nothing was overwritten. You can try again.",
};

interface ReplaceSavedTasksProps {
  /** How many tasks are in the current list. */
  taskCount: number;
  onReplace: () => ReplaceResult;
}

function describeCurrentList(taskCount: number): string {
  if (taskCount === 0) {
    return "an empty task list, because you have no tasks right now";
  }
  return taskCount === 1
    ? "the 1 task in your current list"
    : `the ${taskCount} tasks in your current list`;
}

/** Lets the user overwrite unreadable data, after confirming. */
export function ReplaceSavedTasks({
  taskCount,
  onReplace,
}: ReplaceSavedTasksProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const [result, setResult] = useState<ReplaceResult | null>(null);
  const error = result && ERRORS[result];

  function handleOpen() {
    // Clear the old message, so that a repeated problem is announced again.
    setResult(null);
    setIsConfirming(true);
  }

  return (
    <>
      {/* Always present, because screen readers announce changes inside it. */}
      <div role="alert">
        {error && (
          <p className="mt-3 text-sm font-semibold text-red-700">{error}</p>
        )}
      </div>
      <button
        type="button"
        onClick={handleOpen}
        className="mt-3 scroll-my-4 cursor-pointer rounded-lg border border-red-700 bg-surface px-3 py-1 text-sm font-medium text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Replace saved tasks
      </button>
      {isConfirming && (
        <ConfirmDialog
          title="Replace saved tasks?"
          confirmLabel="Replace saved tasks"
          onConfirm={() => setResult(onReplace())}
          onClose={() => setIsConfirming(false)}
        >
          The saved data that TaskFlow could not read will be permanently
          overwritten with {describeCurrentList(taskCount)}. This cannot be
          undone.
        </ConfirmDialog>
      )}
    </>
  );
}
