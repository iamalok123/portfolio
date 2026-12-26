'use client'
import { Check, FileCode, LoaderCircle, PackageCheck, PackageX } from 'lucide-react'
import type { CSSProperties } from 'react'
import { repairJson } from '@/lib/repair-json'
import { Controls } from './controls'
import { Frame } from './frame'
import { usePlayer } from '@/lib/player'

const REPLY = `{"files":[
  {"path":"src/App.jsx",
   "code":"return <Bakery />"},
  {"path":"src/Menu.jsx",
   "code":"return <h1>Fresh bread</h1>"},
  {"path":"src/Hours.jsx",
   "code":"return <p>Open at 7</p>"}
]}`
const STEP = 6
const WRITING = Math.ceil(REPLY.length / STEP)
const PACKAGES = [
  { name: 'react', ok: true, text: 'Always allowed, no need to look' },
  { name: 'date-fns', ok: true, text: 'Found on npm' },
  { name: 'bakery-magic-ui', ok: false, text: 'Not on npm. The model made it up, so it is removed' },
]

export function StreamDemo({ pop }: { pop: string }) {
  const { box, ...p } = usePlayer(WRITING + PACKAGES.length * 4 + 2, { ms: 110 })
  const text = REPLY.slice(0, p.at * STEP)
  const { files } = repairJson(text)
  const checked = Math.floor((p.at - WRITING) / 4)
  const done = checked >= PACKAGES.length
  return (
    <Frame label="Demo: an app arriving file by file">
      <div ref={box}>
        <p className="text-15 font-medium" role="status">{p.at === 0 ? 'Press play to ask for a bakery site' : p.at < WRITING ? 'The model is writing' : done ? 'Ready to run' : 'Checking the packages it asked for'}</p>
        <div className="mt-4 grid gap-6 sm:grid-cols-[1.2fr_1fr]" style={{ '--pop': pop } as CSSProperties}>
          <pre className="cover h-64 overflow-hidden p-4 font-mono text-13 leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]">{text}{p.at < WRITING && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-[var(--pop)]" />}</pre>
          <div className="min-h-64 text-15">
            <p className="font-medium">Files</p>
            <ul className="mt-1.5 space-y-1.5">{files.map((f) => <li key={f.path} className="flex items-center gap-2">{f.complete ? <FileCode size={16} aria-hidden="true" /> : <LoaderCircle size={16} aria-hidden="true" className="animate-spin text-soft motion-reduce:animate-none" />}<span className="font-mono text-13">{f.path}</span><span className="text-13 text-soft">{f.complete ? 'saved' : 'arriving'}</span></li>)}</ul>
            {p.at >= WRITING && <><p className="mt-5 font-medium">Packages</p>
              <ul className="mt-1.5 space-y-1.5">{PACKAGES.slice(0, checked).map((x) => { const Icon = x.ok ? PackageCheck : PackageX; return <li key={x.name} className="flex gap-2"><Icon size={16} aria-hidden="true" className={`mt-1 shrink-0 ${x.ok ? '' : 'text-hard'}`} /><span><span className={`font-mono text-13 ${x.ok ? '' : 'line-through'}`}>{x.name}</span><span className="block text-13 text-soft">{x.text}</span></span></li> })}</ul></>}
            {done && <p className="mt-4 flex items-center gap-2 font-medium"><Check size={16} aria-hidden="true" />3 files, 2 packages</p>}
          </div>
        </div>
        <Controls p={p} label="How much has arrived" />
        <p className="mt-3 text-13 text-soft">A recording made for this page, not a live model. Zephyr saves each file the moment it is complete, then looks up every package that is not on its safe list.</p>
      </div>
    </Frame>
  )
}
