// Keyword scoring ported from StudyFlow (backend/utils/bm25.ts), so the demo
// on the site runs the same maths as the product.
const STOP = new Set('a about an and are as at be by do does for from how i in is it my of on or that the this to was what when where which who why with you'.split(' '))

export const terms = (q: string) =>
  q.toLowerCase().replace(/[^\w\s\-.]/g, ' ').split(/\s+/).map((t) => t.replace(/^[.-]+|[.-]+$/g, '')).filter((t) => t.length >= 2 && !STOP.has(t))

const identifiers = (q: string) => [...new Set(q.match(/\b([A-Za-z]+-[A-Za-z0-9]+|[A-Z]{2,}|[a-zA-Z]+[0-9]+)\b/g) ?? [])]

export function keywordScore(query: string, chunk: string, k1 = 1.2, b = 0.75, avg = 600) {
  const q = terms(query)
  if (!q.length || !chunk) return 0
  const text = chunk.toLowerCase()
  let raw = 0
  let hits = 0
  for (const term of q) {
    const count = text.split(term).length - 1
    if (!count) continue
    hits++
    raw += (count * (k1 + 1)) / (count + k1 * (1 - b + b * (chunk.length / avg)))
  }
  if (!hits) return 0
  const phrase = query.trim().length > 5 && text.includes(query.trim().toLowerCase()) ? 0.35 : 0
  const exact = identifiers(query).filter((k) => chunk.includes(k)).length * 0.2
  return Math.min(1, Math.round(((raw / (raw + 2.5)) * 0.65 + (hits / q.length) * 0.35 + phrase + exact) * 1000) / 1000)
}

export const combine = (meaning: number, words: number, weight = 0.65) =>
  Math.min(1, Math.max(0, Math.round((meaning * weight + words * (1 - weight)) * 1000) / 1000))
