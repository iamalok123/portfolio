'use client'
import { useEffect, useRef, useState, type PointerEvent } from 'react'

const CELL = 10
const STEP = 13
type Props = { first: number; start: string; levels: string; counts: number[]; months: { col: number; name: string }[]; label: string }

/** Drawn as five paths. The day under the pointer is worked out from its position. */
export function Calendar({ first, start, levels, counts, months, label }: Props) {
  const scroller = useRef<HTMLDivElement>(null)
  const [tip, setTip] = useState<{ x: number; y: number; text: string } | null>(null)
  useEffect(() => { const el = scroller.current; if (el) el.scrollLeft = el.scrollWidth }, [])
  const paths = ['', '', '', '', '']
  ;[...levels].forEach((l, i) => { const s = i + first; paths[Number(l)] += `M${Math.floor(s / 7) * STEP + 2.5} ${(s % 7) * STEP}h5a2.5 2.5 0 0 1 2.5 2.5v5a2.5 2.5 0 0 1-2.5 2.5h-5a2.5 2.5 0 0 1-2.5-2.5v-5a2.5 2.5 0 0 1 2.5-2.5z` })
  const width = Math.ceil((levels.length + first) / 7) * STEP - 3
  const hover = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const scale = r.width / width
    const col = Math.floor((e.clientX - r.left) / scale / STEP)
    const row = Math.floor((e.clientY - r.top) / scale / STEP)
    const i = col * 7 + row - first
    if (row > 6 || i < 0 || i >= counts.length) return setTip(null)
    const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(Date.parse(start) + i * 864e5))
    const n = counts[i] ?? 0
    setTip({ x: (col * STEP + CELL / 2) * scale, y: row * STEP * scale, text: `${n || 'No'} contribution${n === 1 ? '' : 's'}, ${day}` })
  }
  return (
    <div className="relative">
      <div ref={scroller} tabIndex={0} role="group" aria-label="Activity calendar, scrolls sideways" className="overflow-x-auto [scrollbar-width:none]">
        <svg viewBox={`0 0 ${width} 106`} className="block h-auto w-full min-w-[640px] sm:min-w-0" role="img" aria-label={label} onPointerMove={hover} onPointerLeave={() => setTip(null)}>
          {paths.map((d, i) => <path key={i} d={d} fill={`var(--cell-${i})`} />)}
          {months.map((m) => <text key={m.col} x={m.col * STEP} y="104" fontSize="10.5" fill="var(--ink-faint)">{m.name}</text>)}
        </svg>
      </div>
      {tip && <span aria-hidden="true" className="nums pointer-events-none absolute z-10 rounded-md bg-ink px-2 py-1 text-13 whitespace-nowrap text-page max-sm:hidden" style={{ left: `clamp(80px, ${tip.x}px, calc(100% - 80px))`, top: tip.y - 8, transform: 'translate(-50%, -100%)' }}>{tip.text}</span>}
    </div>
  )
}
