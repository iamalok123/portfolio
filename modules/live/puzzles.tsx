'use client'
import { Shuffle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { usePlayer } from '@/lib/player'
import { queenSteps, windowSteps } from '@/lib/steps'
import { Bars } from '@/ui/bars'
import { Board, sayQueens } from '@/ui/board'
import { Shell } from './shell'

export function Queens() {
  const steps = useMemo(() => queenSteps(5), [])
  const { box, at } = usePlayer(steps.length, { ms: 440, auto: true, loop: true })
  const undone = steps.slice(0, at + 1).filter((s) => s.kind === 'back').length
  return (
    <Shell box={box} label="Five queens finding their places">
      <p className="flex justify-between"><span className="font-semibold">Five queens</span><span className="nums text-13 text-soft">Backed up {undone} {undone === 1 ? 'time' : 'times'}</span></p>
      <div className="mx-auto my-4 w-[208px] max-w-full"><Board n={5} step={steps[at]!} /></div>
      <p className="min-h-10 text-13 leading-snug text-soft">{sayQueens(steps[at]!)}</p>
    </Shell>
  )
}

export function Window() {
  const [a, setA] = useState([4, 2, 7, 1, 3, 9, 5, 6, 2, 8])
  const steps = useMemo(() => windowSteps(a, 3), [a])
  const { box, at, restart } = usePlayer(steps.length, { ms: 900, auto: true, loop: true })
  const s = steps[at]!
  return (
    <Shell box={box} label="The largest number in a moving window">
      <p className="font-semibold">Largest of each three</p>
      <div className="mt-3"><Bars a={a} k={3} step={s} small /></div>
      <p className="nums mt-3 min-h-10 text-13 leading-snug text-soft">{a[s.i]} arrives.{s.dropped.length ? ` ${s.dropped.map((i) => a[i]).join(' and ')} can’t win any more.` : ''}</p>
      <p role="img" className="nums flex min-h-7 flex-wrap gap-1.5" aria-label={`Answers so far: ${s.best.join(', ') || 'none'}`}>{s.best.map((b, i) => <span key={i} aria-hidden="true" className="live-in grid size-7 place-items-center rounded-md bg-wash text-13 font-medium">{b}</span>)}</p>
      <button type="button" onClick={() => { setA(Array.from({ length: 10 }, () => 1 + Math.floor(Math.random() * 9))); restart() }} className="btn btn-line mt-4 w-full"><Shuffle size={15} aria-hidden="true" />New numbers</button>
    </Shell>
  )
}
