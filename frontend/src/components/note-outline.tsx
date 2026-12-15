import type { OutlineHeading } from "../types";
import { cn } from "../utils";

interface Props {
  activeHeadingId: string | null;
  headings: OutlineHeading[];
  onHeadingClickFactory: (id: string) => () => void;
}

export const NoteOutline = ({
  activeHeadingId,
  headings,
  onHeadingClickFactory,
}: Props) => (
  <nav
    className={cn(
      "hidden w-80 shrink-0 flex-col gap-3 overflow-y-auto xl:flex",
      "border-l border-edge px-4 py-6",
    )}
  >
    <span className="text-ink-faint text-xs font-semibold uppercase tracking-wider">
      On this page
    </span>
    <ul className="border-edge flex flex-col border-l">
      {headings.map((heading) => (
        <li key={heading.id}>
          <button
            onClick={onHeadingClickFactory(heading.id)}
            className={cn(
              "-ml-px block w-full border-l-2 py-1 pr-2 text-left text-sm",
              "transition-colors",
              heading.level === 3 ? "pl-6" : "pl-3",
              heading.id === activeHeadingId
                ? "border-accent font-medium text-accent"
                : "border-transparent text-ink-muted hover:text-ink",
            )}
          >
            {heading.text}
          </button>
        </li>
      ))}
    </ul>
  </nav>
);
