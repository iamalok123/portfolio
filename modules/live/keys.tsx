'use client'
import { CornerDownLeft, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { openSearch } from '@/lib/client'
import { usePlayer } from '@/lib/player'
import { Shell } from './shell'

const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']
const SHOWN = new Set([...ROWS.join(''), 'control', 'meta', 'enter', ' '])
const FIND = [{ word: 'zephyr', title: 'Zephyr', group: 'Projects' }, { word: 'lab', title: 'Lab', group: 'Pages' }, { word: 'books', title: 'Books', group: 'Pages' }]
type Frame = { down: string[]; text: string; open: boolean; hit?: (typeof FIND)[number] }
const FRAMES: Frame[] = FIND.flatMap((hit): Frame[] => [
  { down: [], text: '', open: false }, { down: ['control'], text: '', open: false }, { down: ['control', 'k'], text: '', open: true },
  ...[...hit.word].map((c, i): Frame => ({ down: [c], text: hit.word.slice(0, i + 1), open: true, hit: i > 0 ? hit : undefined })),
  { down: [], text: hit.word, open: true, hit }, { down: ['enter'], text: hit.word, open: true, hit },
])

/** How to get anywhere on this site without the mouse. It also lights up with the keys you really press. */
export function Keys() {
  const { box, at } = usePlayer(FRAMES.length, { ms: 270, auto: true, loop: true, rest: FRAMES.findLastIndex((f) => f.text === 'zephyr') - 1 })
  const [mine, setMine] = useState<string[]>([])
  useEffect(() => {
    // Autofill sends key events without a key, and a Mac never reports a key let go while Cmd is held.
    const name = (e: KeyboardEvent) => (e.key ?? '').toLowerCase()
    const down = (e: KeyboardEvent) => { const k = name(e); if (SHOWN.has(k)) setMine((m) => (m.includes(k) ? m : [...m, k])) }
    const up = (e: KeyboardEvent) => { const k = name(e); setMine((m) => (m.length ? (k === 'meta' ? [] : m.filter((x) => x !== k)) : m)) }
    const clear = () => setMine((m) => (m.length ? [] : m))
    addEventListener('keydown', down)
    addEventListener('keyup', up)
    addEventListener('blur', clear)
    return () => { removeEventListener('keydown', down); removeEventListener('keyup', up); removeEventListener('blur', clear) }
  }, [])
  const f = FRAMES[at]!
  const lit = (k: string) => (mine.length ? mine.includes(k) || (k === 'control' && mine.includes('meta')) : f.down.includes(k))
  const key = (k: string, name: string = k, size = '') => <span key={k} className={`key ${size}`} data-on={lit(k)}>{name}</span>
  return (
    <Shell box={box} label="The search shortcut">
      <div aria-hidden="true">
        <div className={`rounded-xl shadow-[0_0_0_1px_var(--rule)] transition-transform duration-200 ${f.open ? '' : 'translate-y-1'}`}>
          <p className="flex h-11 items-center gap-2.5 px-3"><Search size={15} className="text-soft" />{f.text ? <span>{f.text}<span className="ml-px inline-block h-4 w-[1.5px] translate-y-[3px] bg-ink" /></span> : <span className="text-soft">Search the site</span>}</p>
          <div className="h-[62px] border-t border-rule p-2">{f.hit && <p className={`flex h-full items-center justify-between rounded-lg px-2.5 ${f.down[0] === 'enter' ? 'bg-ink text-page' : 'bg-wash'}`}><span className="leading-tight"><span className="block font-medium">{f.hit.title}</span><span className="block text-13 opacity-85">{f.hit.group}</span></span><CornerDownLeft size={15} /></p>}</div>
        </div>
        <div className="mt-4 space-y-1.5">
          {ROWS.map((r, i) => <div key={r} className="flex justify-center gap-1.5" style={{ paddingInline: `${i * 4.5}%` }}>{[...r].map((c) => key(c, c, 'flex-1'))}</div>)}
          <div className="flex gap-1.5">{key('control', 'Ctrl', 'w-14')}{key(' ', '', 'flex-1')}{key('enter', 'Enter', 'w-14')}</div>
        </div>
      </div>
      <button type="button" onClick={openSearch} className="btn btn-line mt-4 w-full"><span>Open the real one</span><kbd className="font-sans text-13 text-soft max-sm:hidden">Ctrl K</kbd></button>
    </Shell>
  )
}
