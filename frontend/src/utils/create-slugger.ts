const slugify = (text: string): string =>
  text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, "")
    .replace(/ /g, "-");

export const createSlugger = (): ((text: string) => string) => {
  const occurrences = new Map<string, number>();

  return (text: string): string => {
    const slug = slugify(text);
    const count = occurrences.get(slug) ?? 0;

    occurrences.set(slug, count + 1);

    return count === 0 ? slug : `${slug}-${count}`;
  };
};
