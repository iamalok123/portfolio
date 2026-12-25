export type SearchItem = { group: 'Pages' | 'Projects' | 'Blog' | 'Lab' | 'Books'; title: string; note?: string; href: string; words: string }

/** Every word typed must appear; matches in the title come first. */
export function searchItems(items: SearchItem[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return items
  return items
    .filter((i) => words.every((w) => i.words.toLowerCase().includes(w)))
    .map((i) => ({ i, rank: words.filter((w) => i.title.toLowerCase().includes(w)).length }))
    .sort((a, b) => b.rank - a.rank)
    .map(({ i }) => i)
}
