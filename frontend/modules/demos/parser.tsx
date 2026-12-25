'use client'
import { useState, type CSSProperties } from 'react'
import { repairJson } from '@/lib/repair-json'
import { Slider } from '@/ui/glass-controls'
import { Frame } from './frame'

const REPLY = `{"files":[
  {"path":"src/App.jsx",
   "code":"return <Bakery />"},
  {"path":"src/Menu.jsx",
   "code":"return <h1>Fresh bread</h1>"},
  {"path":"src/Hours.jsx",
   "code":"return <p>Open at 7</p>"}
]}`

export function ParserDemo({ pop }: { pop: string }) {
  const [cut, setCut] = useState(118)
  const partial = REPLY.slice(0, cut)
  const whole = cut === REPLY.length
  const fixed = repairJson(partial)
  return (
    <Frame label="Demo: repairing a reply that stops early">
      <p className="text-15 font-medium">Drag to choose where the model stops</p>
      <Slider label="Where the model stops" min={1} max={REPLY.length} value={cut} onChange={setCut} text={`${cut} of ${REPLY.length} characters`} className="mt-3 w-full" />
      <div className="mt-5 grid gap-6 sm:grid-cols-[1.35fr_1fr]" style={{ '--pop': pop } as CSSProperties}>
        <pre className="cover min-h-52 p-4 font-mono text-13 leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]">{fixed.text}<mark className="rounded-sm bg-[var(--pop)] px-0.5 text-black">{fixed.closed}</mark><span className="opacity-30 line-through">{partial.slice(fixed.text.length)}</span></pre>
        <div className="text-15" aria-live="polite">
          <p className="font-medium">JSON.parse</p>
          <p className="text-soft">{whole ? 'Works. The reply is complete.' : 'Fails. Every file is lost.'}</p>
          <p className="mt-4 font-medium">With repair</p>
          {fixed.files.length ? (
            <ul className="text-soft">{fixed.files.map((f) => <li key={f.path}><span className="font-mono text-13 text-ink">{f.path}</span> {f.complete ? 'complete' : 'partial'}</li>)}</ul>
          ) : <p className="text-soft">Nothing to save yet.</p>}
        </div>
      </div>
      <p className="mt-5 text-13 text-soft">A short version written for this page. Zephyr’s own parser also handles unescaped quotes and broken JSX.</p>
    </Frame>
  )
}
