import { useId } from "react";
import type { RefObject } from "react";
import { TASK_FILTERS } from "@/lib/tasks";
import type { TaskFilter } from "@/lib/tasks";

const FILTER_LABELS: Record<TaskFilter, string> = {
  all: "All",
  pending: "Pending",
  completed: "Completed",
};

interface TaskFilterGroupProps {
  selected: TaskFilter;
  /** Always points to the selected radio button. */
  selectedRef: RefObject<HTMLInputElement | null>;
  onSelect: (filter: TaskFilter) => void;
}

export function TaskFilterGroup({
  selected,
  selectedRef,
  onSelect,
}: TaskFilterGroupProps) {
  const groupName = useId();

  return (
    <fieldset className="mt-6">
      <legend className="text-sm font-medium">Show tasks</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {TASK_FILTERS.map((filter) => (
          <label
            key={filter}
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-muted px-3 py-1.5 text-sm hover:bg-background has-checked:border-primary has-checked:bg-indigo-50 has-checked:font-semibold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary"
          >
            <input
              ref={filter === selected ? selectedRef : undefined}
              type="radio"
              name={groupName}
              value={filter}
              checked={filter === selected}
              onChange={() => onSelect(filter)}
              className="size-4 cursor-pointer accent-primary outline-none"
            />
            {FILTER_LABELS[filter]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
