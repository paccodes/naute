import { cn, handleAnchorClick } from "../utils";

interface Props {
  className?: string;
  html: string;
}

export const MarkdownContent = ({ className, html }: Props) => (
  <div
    className={cn("markdown-preview", className)}
    onClick={handleAnchorClick}
    dangerouslySetInnerHTML={{ __html: html }}
  />
);
