import { useRef, useState } from "react";
import type { SubmitEvent } from "react";
import { getTitleError } from "@/lib/tasks";
import type { TaskDraft } from "@/lib/tasks";

interface TaskFormProps {
  onSubmit: (draft: TaskDraft) => void;
}

export function TaskForm({ onSubmit }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [titleError, setTitleError] = useState<string | null>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const error = getTitleError(title);
    setTitleError(error);
    if (error) {
      titleInputRef.current?.focus();
      return;
    }

    onSubmit({
      title: title.trim(),
      description: null,
      priority: "medium",
      dueDate: null,
    });
    setTitle("");
    titleInputRef.current?.focus();
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-4">
      <label htmlFor="task-title" className="block text-sm font-medium">
        Task title
      </label>
      <div className="mt-1 flex flex-col gap-3 sm:flex-row">
        <input
          ref={titleInputRef}
          id="task-title"
          type="text"
          required
          autoComplete="off"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            setTitleError(null);
          }}
          aria-invalid={titleError !== null}
          aria-describedby={titleError ? "task-title-error" : undefined}
          className="min-w-0 flex-1 rounded-lg border border-muted bg-surface px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-invalid:border-red-700"
        />
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-primary px-4 py-2 font-medium text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Add task
        </button>
      </div>
      {titleError && (
        <p
          id="task-title-error"
          role="alert"
          className="mt-2 text-sm text-red-700"
        >
          {titleError}
        </p>
      )}
    </form>
  );
}
