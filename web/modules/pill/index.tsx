'use client'
import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type Heading = { id: string; text: string }

/** Names the section being read and shows progress. Opens into a contents list. */
export function ReadingPill({ title, headings }: { title: string; headings: Heading[] }) {
  const [here, setHere] = useState(-1)
  const [shown, setShown] = useState(false)
  const [open, setOpen] = useState(false)
  const bar = useRef<HTMLSpanElement>(null)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const article = document.querySelector('[data-article]')
      if (!article) return
      const box = article.getBoundingClientRect()
      const done = Math.min(1, Math.max(0, (innerHeight * 0.4 - box.top) / box.height))
      if (bar.current) bar.current.style.transform = `scaleX(${done})`
      setShown(scrollY > 260 && done < 1)
      let current = -1
      headings.forEach((h, i) => { if ((document.getElementById(h.id)?.getBoundingClientRect().top ?? Infinity) < 140) current = i })
      setHere(current)
    }
    const onScroll = () => { frame ||= requestAnimationFrame(read) }
    read()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(frame) }
  }, [headings])

  useEffect(() => {
    if (!open) return
    const away = (e: Event) => { if (!root.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); root.current?.querySelector('button')?.focus() } }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc) }
  }, [open])

  return (
    <div ref={root} inert={!shown} className={`no-print fixed inset-x-0 top-3 z-40 mx-auto w-[min(100%-2rem,380px)] transition-[transform,opacity] duration-300 ease-out ${shown ? '' : '-translate-y-20 opacity-0'}`}>
      <div className="glass rounded-[22px]">
        <button type="button" aria-expanded={open} aria-controls="contents" onClick={() => setOpen(!open)} className="relative flex h-11 w-full items-center gap-3 overflow-hidden rounded-[22px] px-5 text-15">
          <span className="min-w-0 flex-1 truncate text-left font-medium"><span className="sr-only">Contents. Reading: </span>{headings[here]?.text ?? title}</span>
          <ChevronDown size={16} aria-hidden="true" className={`shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
          <span ref={bar} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-ink" />
        </button>
        {open && (
          <ol id="contents" className="max-h-[50vh] overflow-y-auto border-t border-rule p-2">
            {headings.map((h, i) => (
              <li key={h.id}><a href={`#${h.id}`} onClick={() => setOpen(false)} aria-current={i === here ? 'location' : undefined} className={`block rounded-xl px-3 py-2.5 text-15 leading-snug hover:bg-wash ${i === here ? 'font-medium' : 'text-soft'}`}>{h.text}</a></li>
            ))}
          </ol>
        )}
      </div>
    </div>
  )
}
