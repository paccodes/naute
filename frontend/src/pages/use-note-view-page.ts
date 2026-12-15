import type { Note } from "@naute/shared";
import type { RefObject } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useMarkdown, useNote, useNoteOutline } from "../hooks";
import type { OutlineHeading } from "../types";

interface ReturnValue {
  activeHeadingId: string | null;
  headings: OutlineHeading[];
  id: string | undefined;
  isLoading: boolean;
  markdownHtml: string;
  note: Note | null;
  scrollRef: RefObject<HTMLDivElement | null>;
  handleHeadingClickFactory: (id: string) => () => void;
  handleNavigateEdit: () => void;
  handleNavigateHome: () => void;
}

export const useNoteViewPage = (): ReturnValue => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { isLoading, note } = useNote(id);
  const markdownHtml = useMarkdown(note?.content ?? "");
  const { activeHeadingId, headings, scrollRef, handleHeadingClickFactory } =
    useNoteOutline(markdownHtml);

  const handleNavigateEdit = () => {
    navigate(`/notes/${id}/edit`);
  };

  const handleNavigateHome = () => {
    navigate("/notes");
  };

  return {
    activeHeadingId,
    headings,
    id,
    isLoading,
    markdownHtml,
    note,
    scrollRef,
    handleHeadingClickFactory,
    handleNavigateEdit,
    handleNavigateHome,
  };
};
