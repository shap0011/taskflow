import { ConfirmDialog } from "@/components/confirm-dialog";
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
  return (
    <ConfirmDialog
      title="Delete task?"
      confirmLabel="Delete task"
      onConfirm={onConfirm}
      onClose={onClose}
    >
      <strong className="font-semibold">{task.title}</strong> will be
      permanently deleted. This cannot be undone.
    </ConfirmDialog>
  );
}
