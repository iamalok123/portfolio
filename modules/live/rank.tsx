'use client'
import { useState } from 'react'
import { careScore } from '@/lib/care-score'
import { usePlayer } from '@/lib/player'
import { Roll } from '@/ui/roll'
import { Shell } from './shell'

const CHECKS = ['Network', 'Room', 'Cost', 'Departments', 'Critical care']
const HOSPITALS = [
  { name: 'Hospital A', note: 'Outside the network', parts: careScore({ network: 'outside', roomFits: true, costFits: true, departments: true, critical: true }) },
  { name: 'Hospital B', note: 'Cashless, but the room is over the limit', parts: careScore({ network: 'cashless', roomFits: false, costFits: true, departments: true, critical: false }) },
  { name: 'Hospital C', note: 'In network, pay first', parts: careScore({ network: 'reimbursement', roomFits: true, costFits: true, departments: true, critical: true }) },
]
const ROW = 74

/** Three hospitals change places as CareIQ's five checks come in. Tap a check to leave it out. */
export function Rank() {
  const { box, at, go, last } = usePlayer(12, { ms: 620, auto: true, loop: true })
  const [off, setOff] = useState<number[]>([])
  const counted = (i: number) => at >= (i + 1) * 2 - 1 && !off.includes(i)
  const rows = HOSPITALS.map((h) => ({ ...h, score: h.parts.reduce((n, p, i) => n + (counted(i) ? p.points : 0), 0) }))
  const places = rows.map((r, i) => rows.filter((o, j) => o.score > r.score || (o.score === r.score && j < i)).length)
  return (
    <Shell box={box} label="Ranking three hospitals" pop="#00A86B">
      <p className="font-semibold">Where should I go?</p>
      <ol className="relative mt-3" style={{ height: ROW * rows.length }}>
        {rows.map((r, i) => (
          <li key={r.name} className="absolute inset-x-0 top-0 transition-transform duration-500 ease-out" style={{ transform: `translateY(${places[i]! * ROW}px)`, height: ROW }}>
            <span className="flex items-center gap-3"><span className="min-w-0 flex-1 leading-snug"><span className="block font-medium">{r.name}</span><span className="block truncate text-13 text-soft">{r.note}</span></span><Roll value={r.score} className="text-20 font-semibold" /></span>
            <span aria-hidden="true" className="mt-2 block h-1.5 overflow-hidden rounded-full bg-wash"><span className={`block h-full rounded-full transition-[width,background-color] duration-500 ease-out ${places[i] ? 'bg-faint' : 'bg-[var(--pop)]'}`} style={{ width: `${r.score}%` }} /></span>
          </li>
        ))}
      </ol>
      <div role="group" aria-label="Checks that count" className="mt-1.5 flex flex-wrap gap-1.5">
        {CHECKS.map((c, i) => <button key={c} type="button" aria-pressed={!off.includes(i)} onClick={() => { go(last); setOff(off.includes(i) ? off.filter((x) => x !== i) : [...off, i]) }} className={`min-h-9 rounded-full px-3 text-13 font-medium transition-colors ${counted(i) ? 'bg-ink text-page' : 'bg-wash text-soft'} ${off.includes(i) ? 'line-through' : ''}`}>{c}</button>)}
      </div>
      <p className="mt-3 text-13 text-soft">Tap a check to leave it out.</p>
    </Shell>
  )
}
