import { useEffect, useId } from "react";
import type { ReactNode, RefObject } from "react";

interface ModalDialogProps {
  /** Lets the parent close the dialog with `dialogRef.current?.close()`. */
  dialogRef: RefObject<HTMLDialogElement | null>;
  title: string;
  /** ID of an important message. Announces this as an alert dialog. */
  alertMessageId?: string;
  /** Called after the dialog closes for any reason, including Escape. */
  onClose: () => void;
  children: ReactNode;
}

/** A modal dialog that opens when it is rendered. */
export function ModalDialog({
  dialogRef,
  title,
  alertMessageId,
  onClose,
  children,
}: ModalDialogProps) {
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    // Strict Mode runs effects twice in development, so check first.
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [dialogRef]);

  return (
    <dialog
      ref={dialogRef}
      role={alertMessageId ? "alertdialog" : undefined}
      aria-labelledby={titleId}
      aria-describedby={alertMessageId}
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-lg overscroll-contain rounded-xl border border-border bg-surface p-4 text-foreground shadow-lg backdrop:bg-slate-900/50 sm:p-6"
    >
      <h2 id={titleId} className="text-lg font-semibold">
        {title}
      </h2>
      {children}
    </dialog>
  );
}
