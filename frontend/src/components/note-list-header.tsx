import { SORT_ORDER_LABELS } from "../constants";
import type { SortField, SortOrder } from "../types";
import { cn } from "../utils";

interface Props {
  hasFilters: boolean;
  noteCount: number;
  order: SortOrder;
  searchQuery: string;
  selectedTagNames: string[];
  sort: SortField;
  totalNoteCount: number;
  onFiltersClear: () => void;
  onSearchClear: () => void;
  onTagRemove: (tagName: string) => void;
}

export const NoteListHeader = ({
  hasFilters,
  noteCount,
  order,
  searchQuery,
  selectedTagNames,
  sort,
  totalNoteCount,
  onFiltersClear,
  onSearchClear,
  onTagRemove,
}: Props) => {
  const handleTagRemoveFactory = (tagName: string) => () => {
    onTagRemove(tagName);
  };

  const chipClassName = cn(
    "flex items-center gap-1 rounded-full py-0.5 pl-2.5 pr-1",
    "bg-active/15 text-ink text-sm",
  );

  const chipButtonClassName = cn(
    "flex size-5 items-center justify-center rounded-full",
    "text-ink-muted hover:bg-active/25 hover:text-ink transition-colors",
  );

  return (
    <div className="mb-4 flex flex-col gap-2.5">
      <p className="text-ink-muted text-sm">
        <span className="text-ink font-medium tabular-nums">
          {hasFilters ? `${noteCount} of ${totalNoteCount}` : noteCount}
        </span>{" "}
        {totalNoteCount === 1 ? "note" : "notes"}
        <span className="text-ink-faint"> · </span>
        {SORT_ORDER_LABELS[sort][order]}
      </p>
      {hasFilters && (
        <ul className="flex flex-wrap items-center gap-1.5">
          {searchQuery && (
            <li className={chipClassName}>
              <span className="material-icons-outlined text-ink-muted text-sm">
                search
              </span>
              <span className="max-w-60 truncate">
                &ldquo;{searchQuery}&rdquo;
              </span>
              <button
                onClick={onSearchClear}
                className={chipButtonClassName}
                aria-label="Clear search"
              >
                <span className="material-icons-outlined text-sm">close</span>
              </button>
            </li>
          )}
          {selectedTagNames.map((tagName) => (
            <li key={tagName} className={chipClassName}>
              <span className="material-icons-outlined text-ink-muted text-sm">
                sell
              </span>
              {tagName}
              <button
                onClick={handleTagRemoveFactory(tagName)}
                className={chipButtonClassName}
                aria-label={`Remove tag filter ${tagName}`}
              >
                <span className="material-icons-outlined text-sm">close</span>
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={onFiltersClear}
              className="text-accent ml-1 text-sm font-medium hover:underline"
            >
              Clear all
            </button>
          </li>
        </ul>
      )}
    </div>
  );
};
