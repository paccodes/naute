import type { SortField, SortOrder } from "./types";

export const SORT_ORDER_LABELS: Record<SortField, Record<SortOrder, string>> = {
  createdAt: { asc: "oldest first", desc: "newest first" },
  updatedAt: {
    asc: "least recently modified first",
    desc: "recently modified first",
  },
  title: { asc: "title A to Z", desc: "title Z to A" },
};
