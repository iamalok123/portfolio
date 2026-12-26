'use client'
import { Pause, Play } from 'lucide-react'
import { useId } from 'react'
import { usePlayer } from '@/lib/player'
import { Shell } from './shell'

export type Point = { t: number; rating: number }
const month = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })

/** Every contest rating so far, played back in order. Drag along the line to stop at one. */
export function Climb({ history }: { history: Point[] }) {
  const id = useId()
  const { box, at, go, toggle, playing } = usePlayer(history.length, { ms: 130, auto: true, loop: true })
  const all = history.map((h) => h.rating)
  const lo = Math.min(...all)
  const hi = Math.max(...all)
  const x = (i: number) => 6 + (i / Math.max(1, history.length - 1)) * 288
  const y = (r: number) => 118 - ((r - lo) / Math.max(1, hi - lo)) * 100
  const line = (to: number) => `M${all.slice(0, to + 1).map((r, i) => `${x(i).toFixed(1)} ${y(r).toFixed(1)}`).join('L')}`
  const now = all[at]!
  const change = at ? now - all[at - 1]! : 0
  const say = now === lo ? 'The lowest it went' : now === hi ? 'The best so far' : at === history.length - 1 ? 'Where it stands now' : month.format(new Date(history[at]!.t * 1000))
  return (
    <Shell box={box} label="My contest rating, one contest at a time" pop="var(--cell-3)">
      <div className="flex items-start justify-between gap-3">
        <div><p className="text-13 text-soft">LeetCode contest rating</p><p className="mt-1 flex items-center gap-2.5"><span className="nums text-40 font-semibold tracking-tight">{now.toLocaleString('en')}</span><span className={`nums text-15 font-medium ${change < 0 ? 'text-hard' : 'text-live'}`}>{change ? `${change > 0 ? '+' : '−'}${Math.abs(change)}` : ''}</span></p></div>
        <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="-mt-1 -mr-1 grid size-11 shrink-0 place-items-center rounded-full bg-wash">{playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}</button>
      </div>
      <div className="relative mt-3 rounded-lg has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-ink">
        <svg viewBox="0 0 300 128" aria-hidden="true" className="block w-full overflow-visible">
          <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--cell-3)" stopOpacity=".3" /><stop offset="1" stopColor="var(--cell-3)" stopOpacity="0" /></linearGradient></defs>
          <path d={line(history.length)} fill="none" stroke="var(--rule)" strokeWidth="2" strokeLinejoin="round" />
          <path d={`${line(at)}L${x(at).toFixed(1)} 128L6 128z`} fill={`url(#${id})`} />
          <path d={line(at)} fill="none" stroke="var(--cell-3)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx={x(at)} cy={y(now)} r="9" fill="var(--cell-3)" opacity=".22" /><circle cx={x(at)} cy={y(now)} r="4.500" fill="var(--cell-3)" stroke="var(--card)" strokeWidth="2" />
        </svg>
        <input type="range" min={0} max={history.length - 1} value={at} aria-label="Contest" aria-valuetext={`Contest ${at + 1}, rating ${now}`} onChange={(e) => go(Number(e.target.value))} className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
      </div>
      <p className="nums mt-3 flex justify-between gap-3 text-13 text-soft"><span className="font-medium text-ink">{say}</span><span>Contest {at + 1}</span></p>
    </Shell>
  )
}
