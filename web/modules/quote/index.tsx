'use client'
import { RefreshCw } from 'lucide-react'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { Quote as Item } from '@/content/quotes'
import { pickQuote, quoteSlot } from '@/lib/quote-pick'

const first: Item = { text: 'What I cannot create, I do not understand.', by: 'Richard Feynman' }
const everyMinute = (tell: () => void) => { const t = setInterval(tell, 60_000); return () => clearInterval(t) }

/** A new random quote every 10 hours, worked out from the clock, so there is nothing to run or update. */
export function Quote() {
  const slot = useSyncExternalStore(everyMinute, () => quoteSlot(Date.now()), () => 0)
  const [skip, setSkip] = useState(0)
  const [all, setAll] = useState<Item[]>([])
  const box = useRef<HTMLElement>(null)
  // The collection is large, so it is only fetched as the reader gets near it.
  useEffect(() => {
    if (!box.current) return
    const watch = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return
      watch.disconnect()
      fetch('/quotes.json').then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then(setAll).catch(() => {})
    }, { rootMargin: '900px' })
    watch.observe(box.current)
    return () => watch.disconnect()
  }, [])
  const q = all.length ? all[pickQuote(all.length, slot + skip)]! : first
  return (
    <section ref={box} aria-label="Quote" className="quote column no-print mt-24">
      <figure className="panel relative flex min-h-60 flex-col justify-center overflow-hidden !px-6 !py-9 text-center sm:!px-14">
        <svg viewBox="0 0 48 36" aria-hidden="true" className="absolute top-5 left-5 w-20 text-ink opacity-[0.07] sm:w-24"><path fill="currentColor" d="M20 2C9 6 2 14 2 24c0 7 4 11 9.500 11S21 31 21 25.500 17.500 17 12.500 17c-.8 0-1.300.1-1.500.2C11.700 12 16 7.500 21.500 4.500zM45 2C34 6 27 14 27 24c0 7 4 11 9.500 11S46 31 46 25.500 42.500 17 37.500 17c-.8 0-1.300.1-1.500.2C36.700 12 41 7.500 46.500 4.500z" /></svg>
        <blockquote key={q.text} className="quote-in relative"><p className="display mx-auto max-w-[30ch] text-[1.45rem] leading-snug text-balance sm:text-28">{q.text}</p></blockquote>
        <figcaption className="hand mt-4 text-[1.5rem] leading-none text-soft">{q.by}</figcaption>
        <button type="button" onClick={() => setSkip(skip + 1)} aria-label="Show another quote" className="absolute right-2 bottom-2 grid size-11 place-items-center rounded-full text-faint hover:text-ink"><RefreshCw size={15} style={{ transform: `rotate(${skip * 180}deg)`, transition: 'transform 420ms var(--out)' }} /></button>
      </figure>
    </section>
  )
}
