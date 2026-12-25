import { BOX, layout } from '@/lib/diagram'

// The same drawing every build: the wobble comes from the position, not from chance.
const wobble = (seed: number) => { let s = Math.abs(Math.round(seed * 97)) + 1; return () => { s = (s * 16807) % 2147483647; return ((s % 1000) / 1000 - 0.5) * 2.6 } }

function box(x: number, y: number, seed: number) {
  const j = wobble(seed)
  const { w, h } = BOX
  const r = 9
  return `M${x + r + j()} ${y + j()}Q${x + w / 2} ${y + j()} ${x + w - r} ${y + j()}Q${x + w} ${y} ${x + w + j()} ${y + r}Q${x + w + j()} ${y + h / 2} ${x + w + j()} ${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h + j()}Q${x + w / 2} ${y + h + j()} ${x + r} ${y + h + j()}Q${x} ${y + h} ${x + j()} ${y + h - r}Q${x + j()} ${y + h / 2} ${x + j()} ${y + r}Q${x} ${y} ${x + r + 5} ${y + j()}`
}

/** Corners are rounded, then the last point gets an open arrowhead. */
function arrow(points: [number, number][]) {
  let d = `M${points[0]!.join(' ')}`
  points.slice(1, -1).forEach(([x, y], i) => {
    const [ax, ay] = points[i]!
    const [bx, by] = points[i + 2]!
    const r = 11
    d += `L${x - Math.sign(x - ax) * r} ${y - Math.sign(y - ay) * r}Q${x} ${y} ${x + Math.sign(bx - x) * r} ${y + Math.sign(by - y) * r}`
  })
  const [x, y] = points[points.length - 1]!
  return `${d}L${x} ${y}M${x - 6} ${y - 12}L${x} ${y}L${x + 6.5} ${y - 11}`
}

/** A hand-drawn chart made from the text of a ```diagram block. */
export function Diagram({ source }: { source: string }) {
  const plan = layout(source)
  return (
    <svg className="diagram" viewBox={`${plan.left} 0 ${plan.width} ${plan.height}`} style={{ maxWidth: plan.width * 1.12 }} role="img" aria-label={`Diagram. ${plan.words}.`}>
      {plan.arrows.map((a, i) => <path key={i} d={arrow(a.points)} />)}
      {plan.boxes.map((b, i) => (
        <g key={i}>
          <path className="diagram-box" d={box(b.x, b.y, b.x + b.y + i)} /><path className="diagram-again" d={box(b.x, b.y, b.x * 3 + b.y + i + 7)} />
          {b.lines.map((l, k) => <text key={k} x={b.x + BOX.w / 2} y={b.y + BOX.h / 2 + 7 + (k - (b.lines.length - 1) / 2) * 23} textAnchor="middle">{l}</text>)}
        </g>
      ))}
      {plan.arrows.map((a, i) => a.label && <text key={i} className="diagram-label" x={a.label.x} y={a.label.y}>{a.label.text}</text>)}
    </svg>
  )
}
