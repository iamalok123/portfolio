'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { calm } from '@/lib/client'

/**
 * Wraps a list. While a row marked data-peek="key" is hovered or focused, its
 * picture floats beside the cursor and the other rows step back (see .step-back).
 */
export function Peek({ items, children, className = '' }: { items: Record<string, ReactNode>; children: ReactNode; className?: string }) {
  const list = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const [key, setKey] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const box = list.current
    const pic = card.current
    if (!box || !pic) return
    const at = { x: 0, y: 0, tilt: 0 }
    const to = { x: 0, y: 0 }
    let raf = 0
    let shown = false
    const place = () => { pic.style.transform = `translate3d(${at.x}px, ${at.y}px, 0) rotate(${at.tilt}deg)` }
    const tick = () => {
      raf = 0
      const dx = to.x - at.x
      const dy = to.y - at.y
      at.x += dx * 0.16
      at.y += dy * 0.16
      at.tilt += (Math.max(-7, Math.min(7, dx * 0.05)) - at.tilt) * 0.14
      place()
      if (Math.abs(dx) + Math.abs(dy) + Math.abs(at.tilt) > 0.3) raf = requestAnimationFrame(tick)
    }
    const aim = (x: number, y: number) => {
      const w = pic.offsetWidth
      const h = pic.offsetHeight
      to.x = Math.max(12, Math.min(innerWidth - w - 12, x + 26))
      to.y = y + h + 40 > innerHeight ? y - h - 22 : y + 24
      if (!shown || calm()) { at.x = to.x; at.y = to.y; at.tilt = 0; place() } else raf ||= requestAnimationFrame(tick)
      shown = true
    }
    const rowOf = (t: EventTarget | null) => (t instanceof Element ? t.closest<HTMLElement>('[data-peek]') : null)
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const row = rowOf(e.target)
      if (!row?.dataset.peek) return hide()
      setKey(row.dataset.peek)
      setOpen(true)
      aim(e.clientX, e.clientY)
    }
    const hide = () => { shown = false; setOpen(false) }
    const focus = (e: FocusEvent) => {
      const row = rowOf(e.target)
      if (!row?.dataset.peek || !(e.target instanceof Element) || !e.target.matches(':focus-visible')) return
      const r = row.getBoundingClientRect()
      setKey(row.dataset.peek)
      setOpen(true)
      aim(r.right - 330, r.bottom - 20)
    }
    box.addEventListener('pointermove', move)
    box.addEventListener('pointerleave', hide)
    box.addEventListener('focusin', focus)
    box.addEventListener('focusout', hide)
    addEventListener('scroll', hide, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      box.removeEventListener('pointermove', move)
      box.removeEventListener('pointerleave', hide)
      box.removeEventListener('focusin', focus)
      box.removeEventListener('focusout', hide)
      removeEventListener('scroll', hide)
    }
  }, [])

  return (
    <div ref={list} className={className}>
      {children}
      <div ref={card} aria-hidden="true" className="peek no-print" data-open={open}><div key={key} className="peek-in cover-link is-live">{items[key]}</div></div>
    </div>
  )
}
