import { useId, useRef } from "react";
import type { ReactNode } from "react";
import { ModalDialog } from "@/components/modal-dialog";

interface ConfirmDialogProps {
  title: string;
  confirmLabel: string;
  onConfirm: () => void;
  /** Called after the dialog closes for any reason, including confirming. */
  onClose: () => void;
  /** The message, shown inside a paragraph. Say what will be lost. */
  children: ReactNode;
}

/** Asks before a permanent action. Opens when it is rendered. */
export function ConfirmDialog({
  title,
  confirmLabel,
  onConfirm,
  onClose,
  children,
}: ConfirmDialogProps) {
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
      title={title}
      alertMessageId={messageId}
      onClose={onClose}
    >
      <p id={messageId} className="mt-3 wrap-anywhere">
        {children}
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
          {confirmLabel}
        </button>
      </div>
    </ModalDialog>
  );
}
