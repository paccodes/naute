import type { NoteSummary } from "@naute/shared";
import { Link } from "react-router-dom";

import type { DateField } from "../types";
import { cn, getFullDateString, getRelativeTimeString } from "../utils";

interface Props {
  dateField: DateField;
  note: NoteSummary;
  selectedTagNames: string[];
  onTagToggle: (tagName: string) => void;
}

export const NoteCard = ({
  dateField,
  note,
  selectedTagNames,
  onTagToggle,
}: Props) => {
  const handleTagToggleFactory = (tagName: string) => () => {
    onTagToggle(tagName);
  };

  const dateLabel = dateField === "updatedAt" ? "Modified" : "Created";

  return (
    <div
      className={cn(
        "group relative rounded-xl border px-5 py-3.5",
        "border-edge bg-panel shadow-soft transition-all",
        "hover:border-accent/40 hover:shadow-elevated",
        "has-[a:focus-visible]:border-accent",
      )}
    >
      <Link
        to={`/notes/${note.id}/edit`}
        className={cn(
          "absolute right-3 top-3 z-10 flex size-8 items-center justify-center",
          "rounded-lg transition-all",
          "text-ink-muted hover:bg-highlight hover:text-ink",
          "md:opacity-0 md:focus-visible:opacity-100 md:group-hover:opacity-100",
        )}
        title="Edit note"
        aria-label={`Edit ${note.title}`}
      >
        <span className="material-icons-outlined text-lg">edit</span>
      </Link>
      <div className="flex flex-col gap-1.5">
        <h3
          className={cn(
            "text-ink pr-10 text-[clamp(1rem,0.5rem+2vw,1.125rem)]",
            "font-semibold leading-snug",
          )}
        >
          <Link
            to={`/notes/${note.id}`}
            className={cn(
              "after:absolute after:inset-0 after:rounded-xl",
              "focus-visible:outline-none",
            )}
          >
            {note.title}
          </Link>
        </h3>
        <div className="mt-1 flex items-center gap-3">
          {note.tags.length > 0 && (
            <ul className="flex min-w-0 flex-1 flex-wrap gap-1.5">
              {note.tags.map((tag) => {
                const isSelected = selectedTagNames.includes(tag);

                return (
                  <li key={tag} className="relative z-10 inline-flex">
                    <button
                      onClick={handleTagToggleFactory(tag)}
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-xs font-medium",
                        "transition-colors",
                        isSelected
                          ? "bg-active text-active-fg"
                          : "bg-tag text-tag-fg hover:bg-active/25",
                      )}
                      title={
                        isSelected
                          ? `Remove filter "${tag}"`
                          : `Filter by "${tag}"`
                      }
                    >
                      {tag}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          <time
            dateTime={note[dateField]}
            title={`${dateLabel} ${getFullDateString(note[dateField])}`}
            className="text-ink-faint relative z-10 ml-auto shrink-0 text-xs tabular-nums"
          >
            {getRelativeTimeString(note[dateField])}
          </time>
        </div>
      </div>
    </div>
  );
};
