'use client'
import type { Glass as SmallGlass } from '@samasante/liquid-glass'
import { useEffect, useRef, useState, type ReactNode } from 'react'

/** People who ask for less transparency keep the plain panels from globals.css. */
const wanted = () => !matchMedia('(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)').matches
/** Waits until the page is idle, so the form can be used first. */
const later = (run: () => void) => {
  if ('requestIdleCallback' in window) { const id = requestIdleCallback(run, { timeout: 1500 }); return () => cancelIdleCallback(id) }
  const id = setTimeout(run, 300)
  return () => clearTimeout(id)
}

/** Times one second of real scrolling, once, and calls back if this device can't keep up (under 25 frames a second). */
function watchSpeed(tooSlow: () => void) {
  let raf = 0
  const start = () => {
    const begin = performance.now()
    let frames = 0
    const count = (now: number) => {
      frames++
      if (now - begin < 1000) { raf = requestAnimationFrame(count); return }
      if (document.visibilityState === 'visible' && frames < 25) tooSlow()
    }
    raf = requestAnimationFrame(count)
  }
  addEventListener('scroll', start, { once: true, passive: true })
  return () => { removeEventListener('scroll', start); cancelAnimationFrame(raf) }
}

/**
 * The large panel. @glass-hq/liquid-glass bends and frosts what is behind it in every
 * browser. Until it has loaded, or without WebGL2, the panel is frosted with CSS.
 */
export function GlassCard({ art, children }: { art: ReactNode; children: ReactNode }) {
  const card = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = card.current
    if (!el || !wanted()) return
    let gone = false
    let piece: { remove(): void } | undefined
    let unwatch = () => {}
    const plain = () => { unwatch(); piece?.remove(); piece = undefined; delete el.dataset.glass }
    const cancel = later(async () => {
      try {
        if (!document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })) return // no graphics chip
        const { glass, glassDrawn } = await import('@glass-hq/liquid-glass')
        if (gone) return
        // Glass redraws whatever is behind it, so it is shown the artwork alone. Looking at the whole page made scrolling slow.
        document.querySelectorAll('.pet, .fade-edge, main ~ *, .contact-stage > .contact-art, .contact-stage > ul, main header, main hr').forEach((it) => it.setAttribute('data-lg-ignore', ''))
        piece = glass(el, { radius: 24, tint: 'var(--contact-tint)' })
        await glassDrawn()
        if (gone) return
        el.dataset.glass = 'on'
        unwatch = watchSpeed(plain)
      } catch { plain() } // the CSS panel stays
    })
    return () => {
      gone = true
      cancel()
      plain()
      document.querySelectorAll('[data-lg-ignore]').forEach((it) => it.removeAttribute('data-lg-ignore'))
    }
  }, [])
  return (
    <div className="relative">
      <div className="absolute inset-0 overflow-hidden rounded-[24px]"><div className="contact-colour">{art}</div></div>
      <div ref={card} className="contact-card p-5 sm:p-8">{children}</div>
    </div>
  )
}

/**
 * Small pieces, where @samasante/liquid-glass is at its best. Each bends its own small, soft
 * copy of the print, lined up with the real one: bending the live page instead works only in
 * Chrome and made scrolling slow. It lies under the link, which stays as it is.
 */
export function GlassTile({ children }: { children: ReactNode }) {
  const tile = useRef<HTMLDivElement>(null)
  const [Piece, setPiece] = useState<typeof SmallGlass | null>(null)
  const [at, setAt] = useState({ x: 0, y: 0, w: 0, h: 0, width: 0, height: 0 })
  useEffect(() => {
    const el = tile.current
    const stage = el?.closest<HTMLElement>('.contact-stage')
    if (!el || !stage || !wanted()) return
    let gone = false
    const measure = () => {
      const s = stage.getBoundingClientRect()
      const [x, y] = [el.offsetLeft, stage.offsetHeight - (s.bottom - (el.offsetParent?.getBoundingClientRect().top ?? 0)) + el.offsetTop]
      setAt({ x, y, w: el.offsetWidth, h: el.offsetHeight, width: stage.offsetWidth, height: stage.offsetHeight })
    }
    const sizes = new ResizeObserver(measure)
    const cancel = later(() => { import('@samasante/liquid-glass').then((m) => { if (gone) return; sizes.observe(stage); setPiece(() => m.Glass) }, () => { /* the CSS tile stays */ }) })
    return () => { gone = true; cancel(); sizes.disconnect() }
  }, [])
  const ready = Piece && at.w > 0
  return (
    <div ref={tile} className="contact-piece" data-glass={ready ? 'on' : undefined}>
      {ready && (
        <span aria-hidden="true" className="contact-lens">
          <Piece width={at.w} height={at.h} radius={14} behind="#777" optics={{ frost: 0, strength: 0.3, depth: 0.5, bend: 0.6, dispersion: 0.3 }}
            refract={<span className="contact-copyart" style={{ width: at.width, height: at.height, left: -at.x, top: -at.y }} />} />
        </span>
      )}
      {children}
    </div>
  )
}
