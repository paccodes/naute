import type { MouseEvent } from "react";

const NAMED_PROPS_PREFIX = "user-content-";

const decodeFragment = (fragment: string): string => {
  try {
    return decodeURIComponent(fragment);
  } catch {
    return fragment;
  }
};

export const handleAnchorClick = (event: MouseEvent<HTMLElement>) => {
  const href = (event.target as Element)
    .closest('a[href^="#"]:not([href="#"])')
    ?.getAttribute("href");

  if (!href) {
    return;
  }

  const id = `${NAMED_PROPS_PREFIX}${decodeFragment(href.slice(1))}`;
  const target = event.currentTarget.querySelector(`#${CSS.escape(id)}`);

  if (!target) {
    return;
  }

  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
};
