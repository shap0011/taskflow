import { useRef } from "react";
import { flushSync } from "react-dom";
import { ModalDialog } from "@/components/modal-dialog";
import { TaskForm } from "@/components/task-form";
import type { TaskDraft } from "@/lib/tasks";
import type { Task } from "@/types/task";

interface EditTaskDialogProps {
  task: Task;
  onSave: (draft: TaskDraft) => void;
  onClose: () => void;
}

export function EditTaskDialog({ task, onSave, onClose }: EditTaskDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function closeDialog() {
    dialogRef.current?.close();
  }

  function handleSubmit(draft: TaskDraft) {
    // Show the re-sorted list first, so focus returns to the task's new position.
    flushSync(() => onSave(draft));
    closeDialog();
    // Closing returns focus to the Edit button, but does not scroll to it.
    document.activeElement?.scrollIntoView({ block: "nearest" });
  }

  return (
    <ModalDialog dialogRef={dialogRef} title="Edit task" onClose={onClose}>
      <TaskForm
        initialValues={task}
        submitLabel="Save changes"
        onSubmit={handleSubmit}
        onCancel={closeDialog}
      />
    </ModalDialog>
  );
}
