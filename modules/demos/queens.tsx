'use client'
import { useMemo, useState } from 'react'
import { queenSteps } from '@/lib/steps'
import { Board, sayQueens } from '@/ui/board'
import { Controls } from './controls'
import { Frame } from './frame'
import { usePlayer } from '@/lib/player'

export function QueensDemo() {
  const [n, setN] = useState(6)
  const steps = useMemo(() => queenSteps(n), [n])
  const { box, ...p } = usePlayer(steps.length, { ms: n > 6 ? 70 : 160 })
  const step = steps[p.at]!
  const undone = steps.slice(0, p.at + 1).filter((s) => s.kind === 'back').length
  return (
    <Frame label="Demo: solving N-Queens step by step">
      <div ref={box} className="grid items-center gap-6 sm:grid-cols-[260px_1fr]">
        <Board n={n} step={step} />
        <div>
          <div role="group" aria-label="Board size" className="flex flex-wrap gap-2">{[4, 5, 6, 8].map((s) => <button key={s} type="button" aria-pressed={s === n} onClick={() => { setN(s); p.reset() }} className={`chip ${s === n ? 'chip-on' : ''}`}>{s} × {s}</button>)}</div>
          <p className="mt-5 min-h-13 text-15" aria-live={p.playing ? 'off' : 'polite'}>{sayQueens(step)}</p>
          <dl className="nums mt-2 flex gap-7 text-15"><div><dt className="text-13 text-soft">Step</dt><dd className="font-semibold">{p.at + 1} of {steps.length}</dd></div><div><dt className="text-13 text-soft">Times it backed up</dt><dd className="font-semibold">{undone}</dd></div></dl>
        </div>
      </div>
      <Controls p={p} label="Step" />
    </Frame>
  )
}
