// Turns "A -> B: label" lines into positions for a small top-to-bottom diagram.
export type Box = { x: number; y: number; lines: string[] }
export type Arrow = { points: [number, number][]; label?: { x: number; y: number; text: string } }
export type Plan = { left: number; width: number; height: number; boxes: Box[]; arrows: Arrow[]; words: string }

export const BOX = { w: 150, h: 64 }
const COL = 174
const ROW = 128

const wrap = (text: string) => {
  const lines = ['']
  for (const word of text.split(' ')) {
    const last = lines[lines.length - 1]!
    if (last && last.length + word.length > 14) lines.push(word)
    else lines[lines.length - 1] = last ? `${last} ${word}` : word
  }
  return lines
}

export function layout(source: string): Plan {
  type Edge = { from: string; to: string; label?: string }
  const edges: Edge[] = []
  const names: string[] = []
  for (const line of source.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const [path, label, ...extra] = line.split(/:\s+/)
    const steps = path!.split(/\s*->\s*/)
    if (steps.length < 2 || steps.some((s) => !s) || extra.length) throw new Error(`write each line as "A -> B" or "A -> B: label", not "${line}"`)
    if (label && label.length > 22) throw new Error(`keep arrow labels under 23 letters: "${label}"`)
    for (const s of steps) {
      if (wrap(s).length > 2 || wrap(s).some((w) => w.length > 16)) throw new Error(`"${s}" is too long for a box: use up to about 28 letters`)
      if (!names.includes(s)) names.push(s)
    }
    steps.slice(1).forEach((to, i) => edges.push({ from: steps[i]!, to, label: i === steps.length - 2 ? label : undefined }))
  }
  if (!edges.length) throw new Error('it is empty')

  // Row: one below the lowest thing pointing here.
  const row = new Map(names.map((n) => [n, 0]))
  for (let pass = 0; ; pass++) {
    let moved = false
    for (const e of edges) if (row.get(e.to)! <= row.get(e.from)!) { row.set(e.to, row.get(e.from)! + 1); moved = true }
    if (!moved) break
    if (pass > names.length) throw new Error('arrows can’t loop back: say that part in a sentence')
  }

  // A long arrow holds a free slot in each row it passes, so it never crosses a box.
  const rows: string[][] = []
  for (const n of names) (rows[row.get(n)!] ??= []).push(n)
  const parents = new Map<string, string[]>()
  const via = edges.map((e, i) => {
    const stops = [e.from]
    for (let r = row.get(e.from)! + 1; r < row.get(e.to)!; r++) { const slot = `\0${i}.${r}`; rows[r]!.push(slot); stops.push(slot) }
    stops.push(e.to)
    stops.slice(1).forEach((s, k) => parents.set(s, [...(parents.get(s) ?? []), stops[k]!]))
    return stops
  })
  const x = new Map<string, number>()
  for (const line of rows) {
    if (line.filter((n) => names.includes(n)).length > 3) throw new Error('at most three boxes side by side: split it into two diagrams')
    const pull = (n: string) => { const p = parents.get(n) ?? []; return p.length ? p.reduce((sum, q) => sum + x.get(q)!, 0) / p.length : 0 }
    const order = line.map((n) => [n, pull(n)] as const).sort((a, b) => a[1] - b[1])
    order.forEach(([n], i) => x.set(n, (i - (order.length - 1) / 2) * COL))
  }

  const top = (n: string) => row.get(n)! * ROW + 4
  const arrows = edges.map((e, i): Arrow => {
    const stops = via[i]!
    const points: [number, number][] = [[x.get(e.from)!, top(e.from) + BOX.h]]
    stops.slice(1).forEach((s, k) => {
      const [px, py] = points[points.length - 1]!
      const nx = x.get(s)!
      const y = (row.get(e.from)! + k + 1) * ROW + 4
      if (nx !== px) { const mid = k ? py + 14 : y - 40; points.push([px, mid], [nx, mid]) }
      points.push([nx, s === e.to ? y - 3 : y + BOX.h])
    })
    // Beside the end of the arrow, or beside its start where several arrows meet.
    const shared = parents.get(e.to)!.length > 1
    const label = e.label ? { x: (shared ? x.get(e.from)! : x.get(e.to)!) + 9, y: shared ? top(e.from) + BOX.h + 20 : top(e.to) - 14, text: e.label } : undefined
    return { points, label }
  })
  const boxes = names.map((n) => ({ x: x.get(n)! - BOX.w / 2, y: top(n), lines: wrap(n) }))
  const left = Math.min(...boxes.map((b) => b.x), ...[...x.values()]) - 6
  const right = Math.max(...boxes.map((b) => b.x + BOX.w), ...[...x.values()], ...arrows.map((a) => (a.label ? a.label.x + a.label.text.length * 8.6 : -Infinity))) + 6
  return {
    left, width: right - left, height: (rows.length - 1) * ROW + BOX.h + 10, boxes, arrows,
    words: edges.map((e) => `${e.from} leads to ${e.to}${e.label ? ` (${e.label})` : ''}`).join('. '),
  }
}
