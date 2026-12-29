import { useId, useRef, useState } from "react";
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
  /** The task being edited. Leave out to create a new task. */
  initialValues?: TaskDraft;
  submitLabel: string;
  onSubmit: (draft: TaskDraft) => void;
  /** Shows a Cancel button when provided. */
  onCancel?: () => void;
}

export function TaskForm({
  initialValues,
  submitLabel,
  onSubmit,
  onCancel,
}: TaskFormProps) {
  const formId = useId();
  const titleId = `${formId}-title`;
  const descriptionId = `${formId}-description`;
  const priorityId = `${formId}-priority`;
  const dueDateId = `${formId}-due-date`;

  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [description, setDescription] = useState(
    initialValues?.description ?? "",
  );
  const [priority, setPriority] = useState<TaskPriority>(
    initialValues?.priority ?? DEFAULT_PRIORITY,
  );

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
      dueDate: blankToNull(dueDateRef.current?.value ?? ""),
    });

    // After an edit the form closes, so only a new-task form needs a reset.
    if (initialValues) {
      return;
    }

    setTitle("");
    setDescription("");
    setPriority(DEFAULT_PRIORITY);
    if (dueDateRef.current) {
      dueDateRef.current.value = "";
    }
    titleRef.current?.focus();
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
      <div>
        <label htmlFor={titleId} className={LABEL_CLASSES}>
          Task title
        </label>
        <input
          ref={titleRef}
          id={titleId}
          type="text"
          required
          autoComplete="off"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            setTitleError(null);
          }}
          aria-invalid={titleError !== null}
          aria-describedby={titleError ? `${titleId}-error` : undefined}
          className={FIELD_CLASSES}
        />
        <FieldError id={`${titleId}-error`} message={titleError} />
      </div>

      <div>
        <label htmlFor={descriptionId} className={LABEL_CLASSES}>
          Description (optional)
        </label>
        <textarea
          ref={descriptionRef}
          id={descriptionId}
          rows={3}
          value={description}
          onChange={(event) => {
            setDescription(event.target.value);
            setDescriptionError(null);
          }}
          aria-invalid={descriptionError !== null}
          aria-describedby={
            descriptionError ? `${descriptionId}-error` : undefined
          }
          className={FIELD_CLASSES}
        />
        <FieldError id={`${descriptionId}-error`} message={descriptionError} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <div>
          <label htmlFor={priorityId} className={LABEL_CLASSES}>
            Priority
          </label>
          <select
            id={priorityId}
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
          <label htmlFor={dueDateId} className={LABEL_CLASSES}>
            Due date (optional)
          </label>
          <input
            ref={dueDateRef}
            id={dueDateId}
            type="date"
            max="9999-12-31"
            // Not controlled by React: updating the value while the user types
            // makes Firefox forget that an incomplete date is invalid.
            defaultValue={initialValues?.dueDate ?? ""}
            onChange={() => setDueDateError(null)}
            aria-invalid={dueDateError !== null}
            aria-describedby={dueDateError ? `${dueDateId}-error` : undefined}
            className={FIELD_CLASSES}
          />
          <FieldError id={`${dueDateId}-error`} message={dueDateError} />
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-primary px-4 py-2 font-medium text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-lg border border-muted px-4 py-2 font-medium hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
