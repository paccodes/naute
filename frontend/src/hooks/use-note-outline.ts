import { type RefObject, useEffect, useMemo, useRef, useState } from "react";

import type { OutlineHeading } from "../types";

const MIN_HEADING_COUNT = 3;
const ACTIVE_HEADING_OFFSET = 80;

interface ReturnValue {
  activeHeadingId: string | null;
  headings: OutlineHeading[];
  scrollRef: RefObject<HTMLDivElement | null>;
  handleHeadingClickFactory: (id: string) => () => void;
}

const extractHeadings = (html: string): OutlineHeading[] => {
  const document = new DOMParser().parseFromString(html, "text/html");
  const headings = Array.from(
    document.querySelectorAll<HTMLHeadingElement>("h2[id], h3[id]"),
    (heading): OutlineHeading => ({
      id: heading.id,
      level: heading.tagName === "H2" ? 2 : 3,
      text: heading.textContent?.trim() ?? "",
    }),
  );

  return headings.length >= MIN_HEADING_COUNT ? headings : [];
};

export const useNoteOutline = (html: string): ReturnValue => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeHeadingId, setActiveHeadingId] = useState<string | null>(null);

  const headings = useMemo<OutlineHeading[]>(
    () => extractHeadings(html),
    [html],
  );

  useEffect(() => {
    const container = scrollRef.current;

    if (!container || headings.length === 0) {
      return;
    }

    const elements = headings.flatMap((heading) => {
      const element = container.querySelector(`#${CSS.escape(heading.id)}`);

      return element ? [element] : [];
    });

    const handleScroll = () => {
      const isAtBottom =
        container.scrollTop > 0 &&
        container.scrollTop + container.clientHeight >=
          container.scrollHeight - 1;

      if (isAtBottom) {
        setActiveHeadingId(elements.at(-1)?.id ?? null);

        return;
      }

      const threshold =
        container.getBoundingClientRect().top + ACTIVE_HEADING_OFFSET;
      const passedElements = elements.filter(
        (element) => element.getBoundingClientRect().top <= threshold,
      );

      setActiveHeadingId((passedElements.at(-1) ?? elements.at(0))?.id ?? null);
    };

    handleScroll();
    container.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      container.removeEventListener("scroll", handleScroll);
    };
  }, [headings]);

  const handleHeadingClickFactory = (id: string) => () => {
    scrollRef.current
      ?.querySelector(`#${CSS.escape(id)}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return {
    activeHeadingId,
    headings,
    scrollRef,
    handleHeadingClickFactory,
  };
};
