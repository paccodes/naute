import { useMemo } from "react";

import { cn, handleAnchorClick } from "../utils";

interface Props {
  className?: string;
  html: string;
}

export const MarkdownContent = ({ className, html }: Props) => {
  const innerHtml = useMemo<{ __html: string }>(
    () => ({ __html: html }),
    [html],
  );

  return (
    <div
      className={cn("markdown-preview", className)}
      onClick={handleAnchorClick}
      dangerouslySetInnerHTML={innerHtml}
    />
  );
};
