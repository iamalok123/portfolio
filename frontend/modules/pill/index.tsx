'use client'
import { LayoutGrid } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { calm } from '@/lib/client'

type Heading = { id: string; text: string; level?: 2 | 3 }
const LINE = 20

/**
 * While a post is being read, the bar at the bottom becomes this pill: the section's name and a
 * progress ring. It opens into the contents. The bar returns at the end, or from the Menu button.
 */
export function ReadingPill({ title, headings, minutes }: { title: string; headings: Heading[]; minutes?: number }) {
  const [here, setHere] = useState(-1)
  const [left, setLeft] = useState(minutes ?? 0)
  const [done, setDone] = useState(false)
  const [menu, setMenu] = useState(false)
  const [open, setOpen] = useState(false)
  const [tall, setTall] = useState(420)
  const root = useRef<HTMLElement>(null)
  const ring = useRef<SVGCircleElement>(null)
  const list = useRef<HTMLOListElement>(null)
  const menuAt = useRef(0)
  const on = !done && !menu

  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const article = document.querySelector('[data-article]')
      if (!article) return
      const box = article.getBoundingClientRect()
      const part = Math.min(1, Math.max(0, (innerHeight * 0.6 - box.top) / box.height))
      if (ring.current) ring.current.style.strokeDashoffset = String(100 - part * 100)
      setLeft(Math.ceil((minutes ?? 0) * (1 - part)))
      setDone(box.bottom < innerHeight * 0.6)
      if (Math.abs(scrollY - menuAt.current) > 160) setMenu(false)
      let current = -1
      headings.forEach((h, i) => { if ((document.getElementById(h.id)?.getBoundingClientRect().top ?? Infinity) < 150) current = i })
      setHere(current)
    }
    const onScroll = () => { frame ||= requestAnimationFrame(read) }
    frame = requestAnimationFrame(read)
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(frame) }
  }, [headings, minutes])

  // The dock steps aside for as long as the pill is showing: see .dock in globals.css.
  useEffect(() => {
    if (!on) return
    document.documentElement.dataset.reading = ''
    return () => { delete document.documentElement.dataset.reading }
  }, [on])

  const close = useCallback(() => setOpen(false), [])
  useEffect(() => {
    if (!open) return
    list.current?.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' })
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { close(); root.current?.querySelector<HTMLElement>('.reader-bar')?.focus() } }
    const leave = (e: FocusEvent) => { if (e.relatedTarget instanceof Node && !root.current?.contains(e.relatedTarget)) close() }
    const box = root.current
    document.addEventListener('keydown', esc)
    box?.addEventListener('focusout', leave)
    return () => { document.removeEventListener('keydown', esc); box?.removeEventListener('focusout', leave) }
  }, [open, close])

  const toggle = () => {
    if (!open) setTall(Math.min((list.current?.scrollHeight ?? 320) + 110, Math.round(innerHeight * 0.68)))
    setOpen(!open)
  }
  const go = (e: MouseEvent, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    close()
    const to = document.getElementById(id)
    if (!to) return
    history.replaceState(null, '', `#${id}`)
    to.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' })
    to.setAttribute('tabindex', '-1')
    to.focus({ preventScroll: true })
  }
  const showMenu = (e: MouseEvent) => {
    const byKey = e.detail === 0
    menuAt.current = scrollY
    close()
    setMenu(true)
    if (byKey) setTimeout(() => document.querySelector<HTMLElement>('.dock-item')?.focus(), 80)
  }
  const name = headings[here]?.text ?? title

  return (
    <>
      <div className="reader-veil no-print" data-open={open} onClick={close} aria-hidden="true" />
      <nav ref={root} aria-label="Contents" inert={!on} data-on={on} data-open={open} className="glass reader no-print" style={{ '--tall': `${tall}px` } as CSSProperties}>
        <div id="contents" className="reader-panel" inert={!open}>
          <div className="reader-head">
            <p className="nums">Contents{minutes && <span className="text-faint"> · {left ? `${left} min left` : 'nearly done'}</span>}</p>
            <button type="button" onClick={showMenu}><LayoutGrid size={14} aria-hidden="true" />Menu</button>
          </div>
          <ol ref={list}>
            {headings.map((h, i) => (
              <li key={h.id} style={{ '--i': Math.min(i, 12) } as CSSProperties}><a href={`#${h.id}`} data-level={h.level} onClick={(e) => go(e, h.id)} aria-current={i === here ? 'location' : undefined}><span>{h.text}</span></a></li>
            ))}
          </ol>
        </div>
        <button type="button" className="reader-bar" aria-expanded={open} aria-controls="contents" aria-label={`Contents. Reading: ${name}`} onClick={toggle}>
          <span className="reader-dot" />
          <span className="reader-names"><span style={{ transform: `translateY(${(here + 1) * -LINE}px)` }}>{[title, ...headings.map((h) => h.text)].map((t, i) => <span key={i}>{t}</span>)}</span></span>
          <svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.5" /><circle ref={ring} cx="18" cy="18" r="15.5" pathLength={100} /></svg>
        </button>
      </nav>
    </>
  )
}
