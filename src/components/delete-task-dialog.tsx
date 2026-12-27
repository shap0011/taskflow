import { useId, useRef } from "react";
import { ModalDialog } from "@/components/modal-dialog";
import type { Task } from "@/types/task";

interface DeleteTaskDialogProps {
  task: Task;
  onConfirm: () => void;
  onClose: () => void;
}

export function DeleteTaskDialog({
  task,
  onConfirm,
  onClose,
}: DeleteTaskDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const messageId = useId();

  function closeDialog() {
    dialogRef.current?.close();
  }

  function handleConfirm() {
    // Close first: nothing outside an open modal dialog can receive focus.
    closeDialog();
    onConfirm();
  }

  return (
    <ModalDialog
      dialogRef={dialogRef}
      title="Delete task?"
      alertMessageId={messageId}
      onClose={onClose}
    >
      <p id={messageId} className="mt-3 wrap-anywhere">
        <strong className="font-semibold">{task.title}</strong> will be
        permanently deleted. This cannot be undone.
      </p>
      {/* Cancel comes first because a dialog focuses its first control. */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={closeDialog}
          className="cursor-pointer rounded-lg border border-muted px-4 py-2 font-medium hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          className="cursor-pointer rounded-lg bg-red-700 px-4 py-2 font-medium text-white hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Delete task
        </button>
      </div>
    </ModalDialog>
  );
}
