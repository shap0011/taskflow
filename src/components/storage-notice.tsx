import type { SaveStatus } from "@/hooks/use-stored-tasks";

const REASONS: Record<Exclude<SaveStatus, "saved">, string> = {
  failed:
    "The browser could not save them, for example because its storage is full. TaskFlow will try again after your next change.",
  unreadable:
    "Your previously saved tasks could not be read, and have been left unchanged.",
  unavailable: "TaskFlow cannot use this browser's storage.",
};

interface StorageNoticeProps {
  saveStatus: SaveStatus;
}

/** Warns the user while changes are not being saved. */
export function StorageNotice({ saveStatus }: StorageNoticeProps) {
  if (saveStatus === "saved") {
    return null;
  }
  return (
    <p
      role="alert"
      className="mt-4 rounded-lg border border-red-700 bg-red-50 p-4 text-sm"
    >
      <strong className="font-semibold">Your changes are not being saved</strong>{" "}
      and will be lost if you close or reload this page. {REASONS[saveStatus]}
    </p>
  );
}
