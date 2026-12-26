'use client'
import { BookOpen, Search } from 'lucide-react'
import { useState } from 'react'
import { usePlayer } from '@/lib/player'
import { Shell } from './shell'

const SAID: (string | { page: number })[] = [
  ...'Each right answer makes the next gap longer, and a wrong one resets it to a day'.split(' '), { page: 12 },
  ...'Reviewing just before you would forget makes the memory last'.split(' '), { page: 4 },
]
const SOURCES = [
  { page: 12, text: 'A correct answer multiplies the gap; a wrong one resets it to one day.' },
  { page: 4, text: 'Reviewing just before you would forget makes each memory last longer.' },
]
const WAIT = 7

/** A StudyFlow answer arriving word by word. Each number points to the page it came from. */
export function Answer() {
  const { box, at, go, last } = usePlayer(WAIT + SAID.length + 4, { ms: 130, auto: true, loop: true })
  const [picked, setPicked] = useState(0)
  const shown = at - WAIT
  return (
    <Shell box={box} label="An answer with its sources" pop="#2F5BFF">
      <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md bg-ink px-3.5 py-2 text-page">How does SM-2 work?</p>
      <p className="mt-3.5 flex items-center gap-2 text-13 text-soft"><Search size={14} aria-hidden="true" />{shown < 0 ? 'Searching by meaning and by words' : 'Found in 2 places'}</p>
      <p className="relative mt-1.5 min-h-[126px] leading-relaxed">
        {shown < 0 && <span aria-hidden="true" className="absolute inset-x-0 top-2 grid gap-3.5"><span className="live-bone w-full" /><span className="live-bone w-[86%]" /><span className="live-bone w-[64%]" /></span>}
        {SAID.map((w, i) => typeof w === 'string'
          ? <span key={i}><span className="live-word" data-on={i < shown}>{w}</span>{' '}</span>
          : <span key={i} className="live-word" data-on={i < shown}><button type="button" disabled={i >= shown} aria-pressed={picked === w.page} onFocus={() => go(last)} onClick={() => { go(last); setPicked(w.page) }} className={`nums relative mx-0.5 inline-grid h-6 place-items-center rounded-md px-1.5 text-13 font-medium transition-colors after:absolute after:-inset-1.5 ${picked === w.page ? 'bg-[var(--pop)] text-white' : 'bg-wash'}`}><span><span className="sr-only">Show </span>p. {w.page}</span></button>{'. '}</span>)}
      </p>
      <ul className="mt-3 space-y-2">
        {SOURCES.map((s) => { const on = SAID.findIndex((w) => typeof w !== 'string' && w.page === s.page) < shown; return (
          <li key={s.page} className={`flex gap-2.5 rounded-xl p-2.5 text-13 transition-[opacity,background-color,box-shadow] duration-300 ${picked === s.page ? 'bg-wash shadow-[inset_0_0_0_1.5px_var(--pop)]' : 'bg-wash'}`}>
            <BookOpen size={14} aria-hidden="true" className={`mt-0.5 shrink-0 ${on ? '' : 'opacity-30'}`} /><span className="live-word" data-on={on}><span className="nums font-medium">Page {s.page}</span><span className="block leading-snug text-soft">{s.text}</span></span>
          </li>
        ) })}
      </ul>
    </Shell>
  )
}
