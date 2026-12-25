const TEN_HOURS = 10 * 60 * 60 * 1000
export const quoteSlot = (now: number) => Math.floor(now / TEN_HOURS)

/** The same shuffled order for everyone: a fresh shuffle each time the whole list has been shown. */
function shuffled(count: number, seed: number) {
  let s = (seed + 1) * 0x9e3779b9
  const random = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32 }
  const order = Array.from({ length: count }, (_, i) => i)
  for (let i = count - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [order[i], order[j]] = [order[j]!, order[i]!] }
  return order
}
/** A random number from 0 to count - 1 for this 10-hour slot. */
export const pickQuote = (count: number, slot: number) => shuffled(count, Math.floor(slot / count))[slot % count]!
