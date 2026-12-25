'use client'
import { BookOpen, CalendarDays, Copy, CornerDownLeft, FlaskConical, FileDown, FileText, LayoutGrid, PawPrint, PenLine, Search, SunMoon } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { profile } from '@/content/profile'
import { openFile, toggleTheme } from '@/lib/client'
import { searchItems, type SearchItem } from '@/lib/search-match'

type Row = { id: string; group: string; title: string; note?: string; icon: ReactNode; run: () => void | Promise<void>; keep?: boolean }
const icons = { Pages: <FileText />, Projects: <LayoutGrid />, Blog: <PenLine />, Lab: <FlaskConical />, Books: <BookOpen /> }

export default function Palette({ signal }: { signal: number }) {
  const router = useRouter()
  const dialog = useRef<HTMLDialogElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const [items, setItems] = useState<SearchItem[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [note, setNote] = useState('')

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [signal])
  useEffect(() => {
    fetch('/search.json').then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then(setItems).catch(() => setFailed(true))
  }, [])

  const close = () => dialog.current?.close()
  const rows = useMemo<Row[]>(() => {
    const actions: Row[] = [
      { id: 'copy', group: 'Actions', title: 'Copy email address', note: profile.email, icon: <Copy />, keep: true, run: async () => {
        try { await navigator.clipboard.writeText(profile.email); setNote('Email address copied') } catch { setNote(`Couldn’t copy. The address is ${profile.email}`) }
      } },
      { id: 'resume', group: 'Actions', title: 'Download résumé', note: 'PDF', icon: <FileDown />, run: () => { openFile('/alok-hotta-resume.pdf') } },
      { id: 'book', group: 'Actions', title: 'Book a call', note: 'Opens Cal.com', icon: <CalendarDays />, run: () => { window.open(profile.booking, '_blank', 'noopener') } },
      { id: 'pet', group: 'Actions', title: 'Change the pet', icon: <PawPrint />, run: () => { window.dispatchEvent(new Event('pet:change')) } },
      { id: 'pet-home', group: 'Actions', title: 'Send the pet home, or call it back', icon: <PawPrint />, run: () => { window.dispatchEvent(new Event('pet:toggle')) } },
      { id: 'theme', group: 'Actions', title: 'Switch between light and dark', icon: <SunMoon />, keep: true, run: () => toggleTheme() },
    ]
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    const found = searchItems(items ?? [], query).map((i) => ({
      id: `${i.href} ${i.title}`, group: i.group, title: i.title, note: i.note, icon: icons[i.group],
      run: () => { if (i.href.startsWith('/')) router.push(i.href); else window.open(i.href, '_blank', 'noopener') },
    }))
    const acts = actions.filter((a) => words.every((w) => `${a.title} ${a.note ?? ''}`.toLowerCase().includes(w)))
    return words.length ? [...found, ...acts] : [...found.filter((f) => f.group === 'Pages'), ...acts, ...found.filter((f) => f.group !== 'Pages')]
  }, [items, query, router])

  const current = Math.min(active, rows.length - 1)
  const choose = (row?: Row) => { if (!row) return; setNote(''); void row.run(); if (!row.keep) close() }
  const move = (to: number) => {
    const next = (to + rows.length) % rows.length
    setActive(next)
    list.current?.querySelector(`#opt-${next}`)?.scrollIntoView({ block: 'nearest' })
  }
  const keys = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(current + 1) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(current - 1) }
    else if (e.key === 'Enter') { e.preventDefault(); choose(rows[current]) }
  }

  return (
    <dialog ref={dialog} className="palette glass" aria-label="Search the site" onClose={() => { setQuery(''); setActive(0); setNote('') }} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="flex max-h-[70vh] flex-col">
        <div className="flex items-center gap-3 border-b border-rule px-5">
          <Search size={18} className="shrink-0 text-soft" aria-hidden="true" />
          <input
            autoFocus value={query} onChange={(e) => { setQuery(e.target.value); setActive(0) }} onKeyDown={keys}
            role="combobox" aria-expanded="true" aria-controls="results" aria-activedescendant={rows.length ? `opt-${current}` : undefined} aria-label="Search pages, projects and writing"
            placeholder="Search pages, projects and writing" autoComplete="off" spellCheck={false}
            className="h-14 w-full bg-transparent text-17 outline-none placeholder:text-soft"
          />
          <button type="button" onClick={close} className="-mr-2 rounded-full px-3 py-2 text-13 text-soft hover:text-ink">Close</button>
        </div>
        <div ref={list} id="results" role="listbox" aria-label="Results" className="overflow-y-auto p-2">
          {rows.map((row, i) => (
            <div key={row.id} role="presentation">
              {row.group !== rows[i - 1]?.group && <p className="px-3 pt-3 pb-1 text-13 text-soft">{row.group}</p>}
              <div id={`opt-${i}`} role="option" aria-selected={i === current} onPointerMove={() => i !== current && setActive(i)} onClick={() => choose(row)}
                className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-15 [&>svg]:size-4 [&>svg]:shrink-0 ${i === current ? 'bg-ink text-page' : ''}`}>
                {row.icon}
                <span className="min-w-0 flex-1 truncate">{row.title}{row.note && <span className={`ml-2 ${i === current ? 'opacity-75' : 'text-soft'}`}>{row.note}</span>}</span>
                {i === current && <CornerDownLeft aria-hidden="true" />}
              </div>
            </div>
          ))}
          {items && !rows.length && <p className="px-3 py-8 text-center text-15 text-soft">Nothing matches “{query}”. Try a project name or a tool.</p>}
          {failed && <p className="px-3 py-3 text-15 text-soft">Search couldn’t load. The actions above still work, or try <Link className="link" href="/projects" onClick={close}>all projects</Link>.</p>}
        </div>
        <p role="status" className={note ? 'border-t border-rule px-5 py-3 text-15' : 'sr-only'}>{note || `${rows.length} results`}</p>
      </div>
    </dialog>
  )
}
