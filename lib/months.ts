const name = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })

/** Adds days up into the last twelve calendar months. A half month at the start is left out. */
export function byMonth(days: { date: string; count: number }[]) {
  const sums = new Map<string, number>()
  for (const d of days) { const key = d.date.slice(0, 7); sums.set(key, (sums.get(key) ?? 0) + d.count) }
  return [...sums].sort(([a], [b]) => a.localeCompare(b)).slice(-12).map(([key, count]) => ({ key, name: name.format(new Date(`${key}-01T00:00:00Z`)), count }))
}
