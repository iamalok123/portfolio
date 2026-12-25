'use client'
import { Crown } from 'lucide-react'
import { useMemo, useState } from 'react'
import { queenSteps, type QueenStep } from '@/lib/steps'
import { Controls } from './controls'
import { Frame } from './frame'
import { usePlayer } from './player'

const say = (s: QueenStep) => ({ place: `Row ${s.row + 1}: column ${s.col + 1} is safe. Place a queen.`, clash: `Row ${s.row + 1}: column ${s.col + 1} is attacked. Try the next one.`, back: `Dead end below. Take the queen off row ${s.row + 1}.`, done: 'Every row has a queen. Solved.' })[s.kind]

function Board({ n, step }: { n: number; step: QueenStep }) {
  return (
    <div className="grid aspect-square w-full overflow-hidden rounded-[10px] border border-rule" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }} aria-hidden="true">
      {Array.from({ length: n * n }, (_, i) => {
        const r = Math.floor(i / n)
        const c = i % n
        const here = step.row === r && step.col === c
        const queen = step.queens[r] === c
        const tone = here && step.kind === 'clash' ? 'bg-hard/80' : here && step.kind === 'back' ? 'bg-medium/80' : queen ? (step.kind === 'done' ? 'bg-easy' : 'bg-[#ffd166]') : (r + c) % 2 ? 'bg-ink/10' : 'bg-page'
        return <span key={i} className={`grid place-items-center transition-colors duration-150 ${tone}`}>{queen && <Crown className="size-[58%] text-black" fill="currentColor" strokeWidth={1.5} />}</span>
      })}
    </div>
  )
}

export function QueensMini() {
  const steps = useMemo(() => queenSteps(5), [])
  const { box, ...p } = usePlayer(steps.length, { ms: 420, auto: true, loop: true })
  return <div ref={box} className="mx-auto w-44"><Board n={5} step={steps[p.at]!} /></div>
}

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
          <p className="mt-5 min-h-13 text-15" aria-live={p.playing ? 'off' : 'polite'}>{say(step)}</p>
          <dl className="nums mt-2 flex gap-7 text-15"><div><dt className="text-13 text-soft">Step</dt><dd className="font-semibold">{p.at + 1} of {steps.length}</dd></div><div><dt className="text-13 text-soft">Times it backed up</dt><dd className="font-semibold">{undone}</dd></div></dl>
        </div>
      </div>
      <Controls p={p} label="Step" />
    </Frame>
  )
}
