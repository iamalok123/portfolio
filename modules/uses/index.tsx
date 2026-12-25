'use client'
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

/** Tabs that also work with the arrow keys. Every panel is in the page, so search engines read all of it. */
export function Tabs({ tabs }: { tabs: { id: string; label: string; icon: ReactNode; body: ReactNode }[] }) {
  const [on, setOn] = useState(0)
  const list = useRef<HTMLDivElement>(null)
  const move = (e: KeyboardEvent) => {
    const to = { ArrowRight: (on + 1) % tabs.length, ArrowLeft: (on + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    setOn(to)
    list.current?.querySelectorAll<HTMLElement>('[role=tab]')[to]?.focus()
  }
  return (
    <>
      <div ref={list} role="tablist" aria-label="What I use" onKeyDown={move} className="mb-8 flex flex-wrap gap-2">
        {tabs.map((t, i) => <button key={t.id} type="button" role="tab" id={`tab-${t.id}`} aria-controls={t.id} aria-selected={i === on} tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)} className={`chip ${i === on ? 'chip-on' : ''}`}>{t.icon}{t.label}</button>)}
      </div>
      {tabs.map((t, i) => <div key={t.id} role="tabpanel" id={t.id} aria-labelledby={`tab-${t.id}`} hidden={i !== on}>{t.body}</div>)}
    </>
  )
}
