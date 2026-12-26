'use client'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { calm } from '@/lib/client'

/** A row that scrolls sideways by touch, wheel, keyboard or the two buttons. */
export function Carousel({ label, children, foot, tall }: { label: string; children: ReactNode; foot?: ReactNode; tall?: boolean }) {
  const row = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  useEffect(() => {
    const el = row.current
    if (!el) return
    const read = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
    const sized = new ResizeObserver(read)
    sized.observe(el)
    el.addEventListener('scroll', read, { passive: true })
    return () => { sized.disconnect(); el.removeEventListener('scroll', read) }
  }, [])
  const move = (by: number) => row.current?.scrollBy({ left: by * ((row.current.firstElementChild?.clientWidth ?? 298) + 14), behavior: calm() ? 'auto' : 'smooth' })
  return (
    <div role="group" aria-label={label}>
      <ul ref={row} className={`carousel ${tall ? 'carousel-tall' : ''}`}>{children}</ul>
      <div className="mt-3 flex items-center gap-2">
        <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label="Previous" className="chip !min-h-11 !px-3 disabled:opacity-40"><ChevronLeft size={18} /></button>
        <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label="Next" className="chip !min-h-11 !px-3 disabled:opacity-40"><ChevronRight size={18} /></button>
        <div className="ml-auto flex items-center gap-2">{foot}</div>
      </div>
    </div>
  )
}
