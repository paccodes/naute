import {
  type ChangeEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useRef,
} from "react";
import { Link } from "react-router-dom";

import type { Tag, SortField, SortOrder } from "../types";
import { cn } from "../utils";

import { Dropdown } from "./dropdown";

const SECONDARY_BUTTON_CLASS_NAME = cn(
  "flex items-center justify-center gap-1.5",
  "h-10 rounded-lg border px-3 text-sm font-medium",
  "border-edge bg-panel text-ink-dim",
  "hover:bg-highlight hover:text-ink cursor-pointer transition-colors",
);

const getTagButtonClassName = (isSelected: boolean): string =>
  cn(
    "rounded-full border px-2.5 py-1 text-sm transition-colors",
    isSelected
      ? "border-active bg-active text-active-fg font-medium"
      : "border-edge text-ink-dim hover:bg-highlight",
  );

const getTagCountClassName = (isSelected: boolean): string =>
  cn(
    "ml-1.5 text-xs tabular-nums",
    isSelected ? "text-active-fg/80" : "text-ink-faint",
  );

const isEditableElement = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ["INPUT", "SELECT", "TEXTAREA"].includes(target.tagName));

interface Props {
  noteCount: number;
  order: SortOrder;
  searchQuery: string;
  selectedTagNames: string[];
  sort: SortField;
  tags: Tag[];
  onFormatClick: () => void;
  onGenerateClick: () => void;
  onOrderChange: (order: SortOrder) => void;
  onSearchChange: (query: string) => void;
  onSortChange: (sort: SortField) => void;
  onTagsClear: () => void;
  onTagToggle: (tagName: string) => void;
}

export const Sidebar = ({
  noteCount,
  order,
  searchQuery,
  selectedTagNames,
  sort,
  tags,
  onFormatClick,
  onGenerateClick,
  onOrderChange,
  onSearchChange,
  onSortChange,
  onTagsClear,
  onTagToggle,
}: Props) => {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const isSlashShortcut =
        event.key === "/" && !isEditableElement(event.target);
      const isCommandShortcut =
        event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey);

      if (isSlashShortcut || isCommandShortcut) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handler);

    return () => {
      document.removeEventListener("keydown", handler);
    };
  }, []);

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  const handleSearchKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      onSearchChange("");
      event.currentTarget.blur();
    }
  };

  const handleSearchClear = () => {
    onSearchChange("");
    searchInputRef.current?.focus();
  };

  const handleTagToggleFactory = (tagName: string) => () => {
    onTagToggle(tagName);
  };

  return (
    <div className="flex flex-col md:h-full md:min-h-0">
      <div className="flex shrink-0 flex-col gap-2 p-5 pb-4">
        <div className="grid grid-cols-2 gap-2">
          <Link
            to="/notes/new"
            className={cn(
              "col-span-2 flex items-center justify-center gap-1.5",
              "h-10 rounded-lg px-3 text-sm font-semibold",
              "bg-accent text-accent-fg shadow-soft",
              "hover:bg-accent-hover cursor-pointer transition-colors",
            )}
          >
            <span className="material-icons-outlined text-lg">edit_note</span>
            Write note
          </Link>
          <button
            onClick={onGenerateClick}
            className={SECONDARY_BUTTON_CLASS_NAME}
            title="Generate a note from a prompt"
          >
            <span className="material-icons-outlined text-accent text-lg">
              auto_awesome
            </span>
            Generate
          </button>
          <button
            onClick={onFormatClick}
            className={SECONDARY_BUTTON_CLASS_NAME}
            title="Turn raw text into a formatted note"
          >
            <span className="material-icons-outlined text-accent text-lg">
              auto_fix_high
            </span>
            Format
          </button>
        </div>
        <div className="relative">
          <span
            className={cn(
              "material-icons-outlined pointer-events-none absolute",
              "left-3 top-1/2 -translate-y-1/2 text-lg",
              "text-ink-faint",
            )}
          >
            search
          </span>
          <input
            ref={searchInputRef}
            type="search"
            placeholder="Search notes"
            aria-label="Search notes"
            value={searchQuery}
            onChange={handleSearchChange}
            onKeyDown={handleSearchKeyDown}
            className={cn(
              "h-10 w-full rounded-lg border pl-10 pr-10",
              "text-base transition-colors md:text-sm",
              "border-edge bg-panel text-ink placeholder:text-ink-faint",
              "focus:border-accent focus:outline-none",
              "[&::-webkit-search-cancel-button]:hidden",
            )}
          />
          {searchQuery ? (
            <button
              onClick={handleSearchClear}
              className={cn(
                "absolute right-2 top-1/2 -translate-y-1/2",
                "flex size-7 items-center justify-center rounded-md",
                "text-ink-faint hover:bg-highlight hover:text-ink",
                "transition-colors",
              )}
              title="Clear search"
              aria-label="Clear search"
            >
              <span className="material-icons-outlined text-lg">close</span>
            </button>
          ) : (
            <kbd
              className={cn(
                "pointer-events-none absolute right-3 top-1/2 -translate-y-1/2",
                "hidden rounded border px-1.5 font-sans text-xs md:block",
                "border-edge text-ink-faint",
              )}
            >
              /
            </kbd>
          )}
        </div>
        <Dropdown
          order={order}
          sort={sort}
          onOrderChange={onOrderChange}
          onSortChange={onSortChange}
        />
      </div>
      <div className="border-edge flex flex-col border-t p-5 pt-4 md:min-h-0 md:flex-1 md:overflow-y-auto">
        <div className="mb-3 flex items-center justify-between">
          <h2
            className={cn(
              "text-xs font-semibold uppercase tracking-wider",
              "text-ink-muted",
            )}
          >
            Tags
            <span className="text-ink-faint ml-1.5 font-normal tabular-nums">
              {tags.length}
            </span>
          </h2>
          {selectedTagNames.length > 0 && (
            <button
              onClick={onTagsClear}
              className="text-accent text-xs font-medium hover:underline"
            >
              Clear selection
            </button>
          )}
        </div>
        <ul className="flex flex-wrap gap-1.5">
          <li className="inline-flex">
            <button
              onClick={onTagsClear}
              className={getTagButtonClassName(selectedTagNames.length === 0)}
            >
              All notes
              <span
                className={getTagCountClassName(selectedTagNames.length === 0)}
              >
                {noteCount}
              </span>
            </button>
          </li>
          {tags.map((tag) => {
            const isSelected = selectedTagNames.includes(tag.tagName);

            return (
              <li key={tag.tagName} className="inline-flex">
                <button
                  onClick={handleTagToggleFactory(tag.tagName)}
                  className={getTagButtonClassName(isSelected)}
                  aria-pressed={isSelected}
                >
                  {tag.tagName}
                  <span className={getTagCountClassName(isSelected)}>
                    {tag.noteCount}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
