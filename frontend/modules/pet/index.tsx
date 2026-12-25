'use client'
import { useEffect, useRef } from 'react'
import { calm } from '@/lib/client'
import { pickPet, type Gif, type PetInfo } from './pets'
import { COLOURS, frames, H, W, type FrameName } from './sprites'

const SIZE = 0.86 // every pet at once: 1 is the size in pets.ts
const NEAR = 46 // how close it comes before sitting down
const SLEEPY = 9000 // milliseconds without a reason to move
type Mood = 'idle' | 'move' | 'rest'
type Look = { w: number; h: number; draw: (mood: Mood, now: number) => void }

const store = {
  get: (key: string) => { try { return localStorage.getItem(key) } catch { return null } },
  set: (key: string, value: string) => { try { localStorage.setItem(key, value) } catch { /* private mode */ } },
}
const load = async (src: string) => { const img = new Image(); img.src = src; await img.decode(); return img }

const files = ({ id, gif }: PetInfo) => gif ? ['idle', 'move', ...(gif.rest ? ['rest'] : [])].map((f) => `/pets/${id}/${f}.gif`) : id === 'cat' ? ['/pets/cat/sheet.gif'] : []

/** Biscuit, drawn from letters in sprites.ts. */
function biscuit(canvas: HTMLCanvasElement, img: HTMLImageElement): Look {
  const ctx = canvas.getContext('2d')
  canvas.width = W; canvas.height = H
  canvas.style.cssText = `width:${W * 2 * SIZE}px;height:${H * 2 * SIZE}px;image-rendering:pixelated`
  canvas.hidden = false; img.hidden = true
  let shown: FrameName | '' = ''
  return { w: W * 2 * SIZE, h: H * 2 * SIZE, draw: (mood, now) => {
    const beat = Math.floor(now / 110) % 2
    const name: FrameName = mood === 'move' ? (beat ? 'run1' : 'run2') : mood === 'rest' ? 'sleep' : Math.floor(now / 260) % 2 ? 'wag' : 'sit'
    if (name === shown || !ctx) return
    shown = name
    ctx.clearRect(0, 0, W, H)
    frames[name].forEach((row, y) => [...row].forEach((c, x) => { const fill = COLOURS[c]; if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, 1, 1) } }))
  } }
}

/** The classic desktop cat: one sheet of 32-pixel pictures. */
function cat(canvas: HTMLCanvasElement, img: HTMLImageElement, [sheet]: HTMLImageElement[]): Look {
  const ctx = canvas.getContext('2d')
  const cells = { move: [[3, 0], [3, 1]], idle: [[3, 3], [3, 3]], rest: [[2, 0], [2, 0]] } as const
  canvas.width = canvas.height = 32
  canvas.style.cssText = `width:${36 * SIZE}px;height:${36 * SIZE}px;image-rendering:pixelated`
  canvas.hidden = false; img.hidden = true
  let shown = ''
  return { w: 36 * SIZE, h: 36 * SIZE, draw: (mood, now) => {
    const [x, y] = cells[mood][Math.floor(now / 110) % 2 ? 1 : 0]
    if (shown === `${x}${y}`) return
    shown = `${x}${y}`
    ctx?.clearRect(0, 0, 32, 32)
    if (sheet) ctx?.drawImage(sheet, x * 32, y * 32, 32, 32, 0, 0, 32, 32)
  } }
}

/** Every other pet: an animated picture for each mood, and a still one while it sleeps. */
function animated(gif: Gif, canvas: HTMLCanvasElement, img: HTMLImageElement, [idle, move, rest]: HTMLImageElement[]): Look {
  const { middle } = gif
  const [w, h, scale] = [gif.w * SIZE, gif.h * SIZE, gif.scale * SIZE]
  let shown: Mood | '' = ''
  return { w, h, draw: (mood) => {
    if (mood === shown) return
    shown = mood
    const pic = mood === 'move' ? move : mood === 'rest' ? rest ?? idle : idle
    if (!pic) return
    const size = `position:absolute;bottom:0;max-width:none;left:${w / 2 - middle[mood === 'idle' ? 0 : mood === 'move' ? 1 : 2] * scale}px;width:${pic.naturalWidth * scale}px;height:${pic.naturalHeight * scale}px`
    const asleep = mood === 'rest'
    canvas.hidden = !asleep
    img.hidden = asleep
    if (!asleep) { img.style.cssText = size; img.src = pic.src; return }
    canvas.width = pic.naturalWidth
    canvas.height = pic.naturalHeight
    canvas.style.cssText = size
    canvas.getContext('2d')?.drawImage(pic, 0, 0)
  } }
}

/**
 * A pet follows the cursor (or the last tap), stops when it gets there, and falls
 * asleep if nothing happens. Each visit brings a different one. Click it for a heart.
 * With reduced motion it sleeps in the corner. Search can send it home.
 */
export function Pet() {
  const box = useRef<HTMLButtonElement>(null)
  const body = useRef<HTMLSpanElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const picture = useRef<HTMLImageElement>(null)
  const extra = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = box.current
    const turn = body.current
    const paper = canvas.current
    const img = picture.current
    const mark = extra.current
    if (!el || !turn || !paper || !img || !mark) return
    const still = calm()
    // Phones start it on the right, where it doesn't sit on the links.
    const phone = innerWidth < 700
    const me = { x: phone ? innerWidth - 32 : 28, y: innerHeight - (phone ? 100 : 34), left: phone }
    const goal = { x: me.x, y: me.y }
    let pet: PetInfo | null = null
    let look: Look | null = null
    let raf = 0
    let last = 0
    let arrived = performance.now()
    let home = store.get('pet') === 'home'
    let timer = 0
    let turnNumber = 0

    const place = () => {
      if (!look) return
      el.style.transform = `translate3d(${Math.round(me.x - look.w / 2)}px, ${Math.round(me.y - look.h / 2)}px, 0)`
      turn.style.transform = me.left ? 'scaleX(-1)' : ''
    }
    const say = (text: string, kind = '') => { mark.textContent = text; mark.className = `pet-mark ${kind}` }

    // A slow timer looks after a pet that has stopped, and ends once it sleeps.
    const rest = () => {
      clearTimeout(timer)
      if (!look) return
      const idle = performance.now() - arrived
      const asleep = still || idle > SLEEPY
      say(asleep ? 'z' : '', asleep ? 'pet-z' : '')
      look.draw(asleep ? 'rest' : 'idle', idle < 2600 ? idle : 0)
      if (!asleep) timer = window.setTimeout(rest, 260)
    }
    const step = (now: number) => {
      raf = 0
      if (!look || !pet) return
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
      last = now
      const dx = goal.x - me.x
      const dy = goal.y - me.y
      const far = Math.hypot(dx, dy)
      if (far < NEAR) { arrived = performance.now(); rest(); return }
      const go = Math.min(far - NEAR + 2, pet.speed * dt * Math.min(2.6, 0.8 + far / 320))
      me.x += (dx / far) * go
      me.y += (dy / far) * go
      if (Math.abs(dx) > 6) me.left = dx < 0
      look.draw('move', now)
      place()
      raf = requestAnimationFrame(step)
    }
    const follow = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.type !== 'pointerdown') return
      if (e.target instanceof Element && e.target.closest('.dock, .reader')) return // it would sit on the labels
      goal.x = Math.max(24, Math.min(innerWidth - 24, e.clientX))
      goal.y = Math.max(20, Math.min(innerHeight - 20, e.clientY))
      if (still || home || raf || !look || Math.hypot(goal.x - me.x, goal.y - me.y) < NEAR + 26) return
      clearTimeout(timer)
      say('')
      last = performance.now()
      raf = requestAnimationFrame(step)
    }
    const stop = () => { cancelAnimationFrame(raf); raf = 0; clearTimeout(timer) }

    const arrive = async (greet: boolean) => {
      const mine = ++turnNumber
      let next = pickPet(store.get('pet-last'), Math.random())
      let pics: HTMLImageElement[] = []
      try { pics = await Promise.all(files(next).map(load)) } catch { next = { id: 'biscuit', name: 'Biscuit', speed: 190 } } // Biscuit needs no pictures
      if (mine !== turnNumber) return // someone already asked for another
      stop()
      pet = next
      look = next.gif ? animated(next.gif, paper, img, pics) : next.id === 'cat' ? cat(paper, img, pics) : biscuit(paper, img)
      store.set('pet-last', pet.id)
      el.dataset.pet = pet.id
      el.style.width = `${look.w}px`
      el.style.height = `${look.h}px`
      el.hidden = home
      arrived = performance.now()
      place()
      rest()
      if (greet) { say(pet.name, 'pet-name'); clearTimeout(timer); timer = window.setTimeout(rest, 1600) }
    }
    const pat = () => {
      if (!look) return
      stop()
      say('♥')
      void mark.offsetWidth
      say('♥', 'pet-heart')
      arrived = performance.now()
      if (!still) look.draw('idle', 260)
      timer = window.setTimeout(rest, 900)
    }
    const show = (out: boolean) => { home = !out; store.set('pet', home ? 'home' : 'out'); el.hidden = home || !look }
    const toggle = () => { show(home); stop(); if (!home) { arrived = performance.now(); rest() } }
    const change = () => { show(true); void arrive(true) }

    void arrive(false)
    addEventListener('pointermove', follow, { passive: true })
    addEventListener('pointerdown', follow, { passive: true })
    addEventListener('pet:toggle', toggle)
    addEventListener('pet:change', change)
    el.addEventListener('click', pat)
    return () => {
      turnNumber = -1
      stop()
      removeEventListener('pointermove', follow)
      removeEventListener('pointerdown', follow)
      removeEventListener('pet:toggle', toggle)
      removeEventListener('pet:change', change)
      el.removeEventListener('click', pat)
    }
  }, [])

  return (
    <button ref={box} type="button" hidden tabIndex={-1} aria-hidden="true" className="pet no-print">
      <span ref={body} className="pet-body absolute inset-0 block">
        <canvas ref={canvas} hidden />
        {/* eslint-disable-next-line @next/next/no-img-element -- animated, and swapped by the code above */}
        <img ref={picture} alt="" hidden draggable={false} />
      </span>
      <span ref={extra} className="pet-mark" />
    </button>
  )
}
