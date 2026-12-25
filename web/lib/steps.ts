// The algorithms behind the step-through demos. Each returns every step as data,
// so the page only has to draw them, and the tests can check the answers.
export type QueenStep = { queens: number[]; row: number; col: number; kind: 'place' | 'clash' | 'back' | 'done' }

/** N-Queens by backtracking, up to the first solution. */
export function queenSteps(n: number): QueenStep[] {
  const steps: QueenStep[] = []
  const queens: number[] = []
  const safe = (row: number, col: number) => queens.every((c, r) => c !== col && Math.abs(c - col) !== row - r)
  const solve = (row: number): boolean => {
    if (row === n) { steps.push({ queens: [...queens], row: -1, col: -1, kind: 'done' }); return true }
    for (let col = 0; col < n; col++) {
      if (!safe(row, col)) { steps.push({ queens: [...queens], row, col, kind: 'clash' }); continue }
      queens.push(col)
      steps.push({ queens: [...queens], row, col, kind: 'place' })
      if (solve(row + 1)) return true
      queens.pop()
      steps.push({ queens: [...queens], row, col, kind: 'back' })
    }
    return false
  }
  solve(0)
  return steps
}

export type WindowStep = { i: number; queue: number[]; dropped: number[]; expired: number | null; best: number[] }
/** Sliding window maximum: the queue keeps only positions that could still win. */
export function windowSteps(a: number[], k: number): WindowStep[] {
  const queue: number[] = []
  const best: number[] = []
  return a.map((x, i) => {
    const dropped: number[] = []
    while (queue.length && a[queue.at(-1)!]! <= x) dropped.push(queue.pop()!)
    queue.push(i)
    const expired = queue[0]! <= i - k ? queue.shift()! : null
    if (i >= k - 1) best.push(a[queue[0]!]!)
    return { i, queue: [...queue], dropped, expired, best: [...best] }
  })
}

export type Weather = 'fine' | 'slow' | 'down' | 'login'
export type Send = { minute: number; state: 'sent' | 'waiting' | 'failed' | 'login'; tries: number; next: number | null }
/** What the scheduler knows about one network at a given minute. Retries wait 2, 4, then 8 minutes. */
export function sendAt(weather: Weather, minute: number): Send {
  if (weather === 'fine') return { minute, state: 'sent', tries: 1, next: null }
  if (weather === 'login') return { minute, state: 'login', tries: 1, next: null }
  const times = [0, 2, 6, 14]
  const tries = times.filter((t) => t <= minute).length
  if (weather === 'slow' && tries >= 3) return { minute, state: 'sent', tries: 3, next: null }
  if (tries >= times.length) return { minute, state: 'failed', tries, next: null }
  return { minute, state: 'waiting', tries, next: times[tries]! }
}
