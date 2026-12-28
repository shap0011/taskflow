import { ReplaceSavedTasks } from "@/components/replace-saved-tasks";
import type { SaveStatus } from "@/hooks/use-stored-tasks";
import type { ReplaceResult } from "@/lib/task-storage";

const REASONS: Record<Exclude<SaveStatus, "saved">, string> = {
  failed:
    "The browser could not save them, for example because its storage is full. TaskFlow will try again after your next change.",
  unreadable:
    "Your previously saved tasks could not be read, and have been left unchanged.",
  changed:
    "Your saved tasks have changed since this page opened, probably in another tab, so they were not overwritten. To load them, first copy anything you need from this list, then reload this page.",
  unavailable: "TaskFlow cannot use this browser's storage.",
};

interface StorageNoticeProps {
  saveStatus: SaveStatus;
  taskCount: number;
  onReplaceTasks: () => ReplaceResult;
}

/** Warns the user while changes are not being saved. */
export function StorageNotice({
  saveStatus,
  taskCount,
  onReplaceTasks,
}: StorageNoticeProps) {
  if (saveStatus === "saved") {
    return null;
  }
  return (
    <div className="mt-4 rounded-lg border border-red-700 bg-red-50 p-4">
      <p role="alert" className="text-sm">
        <strong className="font-semibold">
          Your changes are not being saved
        </strong>{" "}
        and will be lost if you close or reload this page. {REASONS[saveStatus]}
      </p>
      {saveStatus === "unreadable" && (
        <ReplaceSavedTasks taskCount={taskCount} onReplace={onReplaceTasks} />
      )}
    </div>
  );
}
