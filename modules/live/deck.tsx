'use client'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { usePlayer } from '@/lib/player'
import { Shell } from './shell'

export type Card = { href: string; title: string; line: string; art: ReactNode }

/** A pile of cards. Throw the top one either way and it goes to the back. */
export function Deck({ cards }: { cards: Card[] }) {
  const n = cards.length
  const { box, at, go } = usePlayer(n, { ms: 2900, auto: true, loop: true, rest: 0 })
  const [drag, setDrag] = useState<number | null>(null)
  const [left, setLeft] = useState<{ card: number; from: number; way: number } | null>(null)
  const [seen, setSeen] = useState(at)
  const began = useRef(0)
  // When it moves on by itself, the card that was on top still has to leave.
  if (seen !== at) { setSeen(at); if ((seen + 1) % n === at && left?.card !== seen) setLeft({ card: seen, from: 0, way: -1 }) }
  const next = (from: number, way: number) => { setLeft({ card: at, from, way }); go((at + 1) % n) }
  const back = () => { setLeft(null); go((at + n - 1) % n) }
  const down = (e: PointerEvent<HTMLDivElement>) => { if (e.button || !e.isPrimary) return; began.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); go(at); setDrag(0) }
  const up = () => { if (drag === null) return; setDrag(null); if (Math.abs(drag) > 60) next(drag, Math.sign(drag)) }
  const top = cards[at]!
  return (
    <Shell box={box} label="Projects as a pile of cards">
      <div className="deck mt-7">
        {cards.map((c, i) => {
          const depth = (i - at + n) % n
          const held = depth === 0 && drag !== null
          const away = left?.card === i && depth === n - 1
          return (
            <div key={c.href} aria-hidden="true" className={`deck-card ${depth === 0 ? 'cursor-grab' : 'pointer-events-none'}`} data-held={held} data-away={away}
              style={{ '--depth': Math.min(depth, 3), '--dx': held ? `${drag}px` : '0px', '--tilt': held ? `${drag! * 0.04}deg` : '0deg', '--from': `${left?.from ?? 0}px`, '--way': left?.way ?? -1, zIndex: n - depth, opacity: depth > 2 ? 0 : 1 } as CSSProperties}
              onPointerDown={depth === 0 ? down : undefined} onPointerMove={held ? (e) => setDrag(e.clientX - began.current) : undefined} onPointerUp={held ? up : undefined} onPointerCancel={held ? () => setDrag(null) : undefined}>{c.art}</div>
          )
        })}
      </div>
      <div className="mt-4 min-h-[68px]"><p key={top.href} className="live-in"><Link href={top.href} className="inline-flex items-center gap-1.5 font-semibold">{top.title}<ArrowRight size={15} aria-hidden="true" /></Link><span className="block leading-snug text-soft">{top.line}</span></p></div>
      <div className="mt-2 flex items-center gap-2">
        <button type="button" onClick={back} aria-label="Previous card" className="grid size-11 place-items-center rounded-full bg-wash"><ChevronLeft size={17} aria-hidden="true" /></button>
        <button type="button" onClick={() => next(0, -1)} aria-label="Next card" className="grid size-11 place-items-center rounded-full bg-wash"><ChevronRight size={17} aria-hidden="true" /></button>
        <span className="nums ml-auto text-13 text-soft">{at + 1} of {n}</span>
      </div>
    </Shell>
  )
}
