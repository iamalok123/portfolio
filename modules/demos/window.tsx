'use client'
import { Shuffle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { windowSteps, type WindowStep } from '@/lib/steps'
import { Controls } from './controls'
import { Frame } from './frame'
import { usePlayer } from './player'

const START = [4, 2, 7, 1, 3, 9, 5, 6, 2, 8]

function Bars({ a, k, step, small }: { a: number[]; k: number; step: WindowStep; small?: boolean }) {
  const top = step.queue[0]
  return (
    <div aria-hidden="true" className={`flex items-end gap-1.5 ${small ? 'h-32' : 'h-44'}`}>
      {a.map((v, i) => {
        const inside = i <= step.i && i > step.i - k
        const tone = i === top && step.i >= k - 1 ? 'bg-easy' : step.dropped.includes(i) ? 'bg-hard' : step.queue.includes(i) ? 'bg-[#3d7bff]' : 'bg-ink/15'
        return (
          <span key={i} className={`flex h-full flex-1 flex-col justify-end rounded-lg p-1 transition-colors duration-200 ${inside ? 'bg-wash' : ''}`}>
            {!small && <span className="nums mb-1 text-center text-13">{v}</span>}
            <span className={`block rounded-[5px] transition-colors duration-200 ${tone}`} style={{ height: `${v * (small ? 9.5 : 8.4)}%` }} />
          </span>
        )
      })}
    </div>
  )
}

export function WindowMini() {
  const steps = useMemo(() => windowSteps(START, 3), [])
  const { box, ...p } = usePlayer(steps.length, { ms: 850, auto: true, loop: true })
  return <div ref={box} className="w-full"><Bars a={START} k={3} step={steps[p.at]!} small /></div>
}

export function WindowDemo() {
  const [a, setA] = useState(START)
  const [k, setK] = useState(3)
  const steps = useMemo(() => windowSteps(a, k), [a, k])
  const { box, ...p } = usePlayer(steps.length, { ms: 1100 })
  const s = steps[p.at]!
  const say = [
    `${a[s.i]} arrives.`,
    s.dropped.length ? `It beats ${s.dropped.map((i) => a[i]).join(' and ')}, so ${s.dropped.length > 1 ? 'they' : 'that'} can never win again. Gone.` : s.i ? 'It is smaller than the last one kept, so it waits its turn.' : '',
    s.expired !== null ? `${a[s.expired]} has left the window.` : '',
    s.i >= k - 1 ? `The maximum is ${s.best.at(-1)}.` : 'The window isn’t full yet.',
  ].filter(Boolean).join(' ')
  return (
    <Frame label="Demo: the maximum of a sliding window">
      <div ref={box}>
        <Bars a={a} k={k} step={s} />
        <p className="mt-5 min-h-13 text-15" aria-live={p.playing ? 'off' : 'polite'}>{say}</p>
        <p className="nums mt-2 text-15 text-soft">Answers so far: <span className="font-semibold text-ink">{s.best.join(', ') || 'none'}</span></p>
        <Controls p={p} label="Position" />
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-15 text-soft" id="k-label">Window size</span>
          {[2, 3, 4, 5].map((n) => <button key={n} type="button" aria-pressed={n === k} aria-label={`Window size ${n}`} onClick={() => { setK(n); p.reset() }} className={`chip ${n === k ? 'chip-on' : ''}`}>{n}</button>)}
          <button type="button" className="chip" onClick={() => { setA(Array.from({ length: 10 }, () => 1 + Math.floor(Math.random() * 9))); p.reset() }}><Shuffle size={15} aria-hidden="true" />New numbers</button>
        </div>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-13 text-soft">{[['bg-easy', 'the maximum'], ['bg-[#3d7bff]', 'could still win'], ['bg-hard', 'just thrown away']].map(([c, t]) => <li key={t} className="flex items-center gap-2"><span className={`size-2.5 rounded-full ${c}`} aria-hidden="true" />{t}</li>)}</ul>
      </div>
    </Frame>
  )
}
