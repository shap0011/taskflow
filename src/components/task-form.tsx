import { useRef, useState } from "react";
import type { SubmitEvent } from "react";
import {
  PRIORITY_LABELS,
  TASK_PRIORITIES,
  blankToNull,
  getDescriptionError,
  getTitleError,
  isTaskPriority,
} from "@/lib/tasks";
import type { TaskDraft } from "@/lib/tasks";
import type { TaskPriority } from "@/types/task";

const DEFAULT_PRIORITY: TaskPriority = "medium";

const LABEL_CLASSES = "block text-sm font-medium";
const FIELD_CLASSES =
  "mt-1 w-full min-w-0 rounded-lg border border-muted bg-surface px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-invalid:border-red-700";

interface FieldErrorProps {
  id: string;
  message: string | null;
}

function FieldError({ id, message }: FieldErrorProps) {
  if (message === null) {
    return null;
  }
  return (
    <p id={id} role="alert" className="mt-2 text-sm text-red-700">
      {message}
    </p>
  );
}

interface TaskFormProps {
  onSubmit: (draft: TaskDraft) => void;
}

export function TaskForm({ onSubmit }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>(DEFAULT_PRIORITY);
  const [dueDate, setDueDate] = useState("");

  const [titleError, setTitleError] = useState<string | null>(null);
  const [descriptionError, setDescriptionError] = useState<string | null>(null);
  const [dueDateError, setDueDateError] = useState<string | null>(null);

  const titleRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const dueDateRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const newTitleError = getTitleError(title);
    const newDescriptionError = getDescriptionError(description);
    // An incomplete date has an empty value, so ask the browser about it.
    const newDueDateError =
      dueDateRef.current?.validity.valid === false
        ? "Enter a complete, valid date, or clear the field."
        : null;

    setTitleError(newTitleError);
    setDescriptionError(newDescriptionError);
    setDueDateError(newDueDateError);

    // Move focus to the first field that needs attention.
    if (newTitleError) {
      titleRef.current?.focus();
      return;
    }
    if (newDescriptionError) {
      descriptionRef.current?.focus();
      return;
    }
    if (newDueDateError) {
      dueDateRef.current?.focus();
      return;
    }

    onSubmit({
      title: title.trim(),
      description: blankToNull(description),
      priority,
      dueDate: blankToNull(dueDate),
    });

    setTitle("");
    setDescription("");
    setPriority(DEFAULT_PRIORITY);
    setDueDate("");
    titleRef.current?.focus();
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
      <div>
        <label htmlFor="task-title" className={LABEL_CLASSES}>
          Task title
        </label>
        <input
          ref={titleRef}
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
          className={FIELD_CLASSES}
        />
        <FieldError id="task-title-error" message={titleError} />
      </div>

      <div>
        <label htmlFor="task-description" className={LABEL_CLASSES}>
          Description (optional)
        </label>
        <textarea
          ref={descriptionRef}
          id="task-description"
          rows={3}
          value={description}
          onChange={(event) => {
            setDescription(event.target.value);
            setDescriptionError(null);
          }}
          aria-invalid={descriptionError !== null}
          aria-describedby={
            descriptionError ? "task-description-error" : undefined
          }
          className={FIELD_CLASSES}
        />
        <FieldError id="task-description-error" message={descriptionError} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <div>
          <label htmlFor="task-priority" className={LABEL_CLASSES}>
            Priority
          </label>
          <select
            id="task-priority"
            value={priority}
            onChange={(event) => {
              if (isTaskPriority(event.target.value)) {
                setPriority(event.target.value);
              }
            }}
            className={FIELD_CLASSES}
          >
            {TASK_PRIORITIES.map((option) => (
              <option key={option} value={option}>
                {PRIORITY_LABELS[option]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="task-due-date" className={LABEL_CLASSES}>
            Due date (optional)
          </label>
          <input
            ref={dueDateRef}
            id="task-due-date"
            type="date"
            max="9999-12-31"
            value={dueDate}
            onChange={(event) => {
              setDueDate(event.target.value);
              setDueDateError(null);
            }}
            aria-invalid={dueDateError !== null}
            aria-describedby={dueDateError ? "task-due-date-error" : undefined}
            className={FIELD_CLASSES}
          />
          <FieldError id="task-due-date-error" message={dueDateError} />
        </div>
      </div>

      <button
        type="submit"
        className="w-full cursor-pointer rounded-lg bg-primary px-4 py-2 font-medium text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
      >
        Add task
      </button>
    </form>
  );
}
