/** Anchor id for a case-study chapter, derived from its title. */
export function sectionId(title: string) {
  return (
    "s-" +
    title
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

export type TocItem = { id: string; num?: string; label: string; title: string };

/**
 * "On this page" entries, read from the <Section eyebrow title> tags in a
 * case study's MDX source (same order as on the page).
 */
export function extractToc(source: string): TocItem[] {
  const items: TocItem[] = [];
  for (const m of source.matchAll(/<Section\b([^>]*)>/g)) {
    const attrs = m[1];
    const title = attrs.match(/title="([^"]*)"/)?.[1];
    if (!title) continue;
    const eyebrow = attrs.match(/eyebrow="([^"]*)"/)?.[1] ?? "";
    const [num, label] = eyebrow.includes(" · ")
      ? eyebrow.split(" · ")
      : [undefined, eyebrow || title];
    items.push({ id: sectionId(title), num, label, title });
  }
  return items;
}
