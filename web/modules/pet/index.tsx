'use client'
import { useEffect, useRef } from 'react'
import { calm } from '@/lib/client'
import { COLOURS, frames, H, W, type FrameName } from './sprites'

const SIZE = 2 // screen pixels per dog pixel
const SPEED = 190 // pixels a second
const NEAR = 46 // how close it comes before sitting down

/**
 * Biscuit follows the cursor (or the last tap), sits when it gets there, and
 * falls asleep if nothing happens. Click it for a heart. With reduced motion it
 * sleeps in the corner. Search has "Send the dog home".
 */
export function Pet() {
  const box = useRef<HTMLButtonElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const extra = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = box.current
    const ctx = canvas.current?.getContext('2d')
    const mark = extra.current
    if (!el || !ctx || !mark) return
    const still = calm()
    const me = { x: 28, y: innerHeight - (innerWidth < 700 ? 96 : 34), left: false }
    const goal = { x: me.x, y: me.y }
    let shown: FrameName | '' = ''
    let raf = 0
    let last = 0
    let arrived = performance.now()
    let home = false
    let timer = 0

    const draw = (name: FrameName) => {
      if (name === shown) return
      shown = name
      ctx.clearRect(0, 0, W, H)
      frames[name].forEach((row, y) => [...row].forEach((c, x) => { const fill = COLOURS[c]; if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, 1, 1) } }))
    }
    const place = () => { el.style.transform = `translate3d(${Math.round(me.x - (W * SIZE) / 2)}px, ${Math.round(me.y - (H * SIZE) / 2)}px, 0)`; canvas.current!.style.transform = me.left ? 'scaleX(-1)' : '' }

    // Sitting and sleeping are drawn by a slow timer, so an idle dog costs nothing.
    const rest = () => {
      clearTimeout(timer)
      const idle = performance.now() - arrived
      const asleep = still || idle > 9000
      mark.textContent = asleep ? 'z' : ''
      mark.className = asleep ? 'pet-mark pet-z' : 'pet-mark'
      draw(asleep ? 'sleep' : Math.floor(idle / 260) % 2 && idle < 2600 ? 'wag' : 'sit')
      if (!asleep) timer = window.setTimeout(rest, 260)
    }
    const step = (now: number) => {
      raf = 0
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
      last = now
      const dx = goal.x - me.x
      const dy = goal.y - me.y
      const far = Math.hypot(dx, dy)
      if (far < NEAR) { arrived = performance.now(); rest(); return }
      const go = Math.min(far - NEAR + 2, SPEED * dt * Math.min(2.6, 0.8 + far / 320))
      me.x += (dx / far) * go
      me.y += (dy / far) * go
      if (Math.abs(dx) > 6) me.left = dx < 0
      draw(Math.floor(now / 110) % 2 ? 'run1' : 'run2')
      place()
      raf = requestAnimationFrame(step)
    }
    const call = (x: number, y: number) => {
      goal.x = Math.max(24, Math.min(innerWidth - 24, x))
      goal.y = Math.max(20, Math.min(innerHeight - 20, y))
      if (still || home || raf || Math.hypot(goal.x - me.x, goal.y - me.y) < NEAR + 26) return
      clearTimeout(timer)
      mark.textContent = ''
      last = performance.now()
      raf = requestAnimationFrame(step)
    }
    const follow = (e: PointerEvent) => { if (e.pointerType === 'mouse' || e.type === 'pointerdown') call(e.clientX, e.clientY) }
    const pat = () => {
      mark.textContent = '♥'
      mark.className = 'pet-mark'
      void mark.offsetWidth
      mark.className = 'pet-mark pet-heart'
      arrived = performance.now()
      if (!still) { clearTimeout(timer); timer = window.setTimeout(rest, 900); draw('wag') }
    }
    const toggle = () => {
      home = !home
      try { localStorage.setItem('dog', home ? 'home' : 'out') } catch { /* private mode */ }
      el.hidden = home
      cancelAnimationFrame(raf)
      raf = 0
      if (!home) rest()
    }
    try { home = localStorage.getItem('dog') === 'home' } catch { /* private mode */ }
    el.hidden = home
    place()
    rest()
    addEventListener('pointermove', follow, { passive: true })
    addEventListener('pointerdown', follow, { passive: true })
    addEventListener('dog:toggle', toggle)
    el.addEventListener('click', pat)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      removeEventListener('pointermove', follow)
      removeEventListener('pointerdown', follow)
      removeEventListener('dog:toggle', toggle)
      el.removeEventListener('click', pat)
    }
  }, [])

  return (
    <button ref={box} type="button" hidden tabIndex={-1} aria-hidden="true" className="pet no-print" style={{ width: W * SIZE, height: H * SIZE }}>
      <canvas ref={canvas} width={W} height={H} className="block size-full [image-rendering:pixelated]" />
      <span ref={extra} className="pet-mark" />
    </button>
  )
}
