'use client'
import { useEffect, useRef } from 'react'
import { calm } from '@/lib/client'
import { colours, pickWorld, type World } from './worlds'

const TURN = 100 // seconds for one full turn, always the same speed
const FRAME = 1000 / 30
const BAYER = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21]
const KEY = 'world-last'

type WorldMap = { data: Uint8Array; w: number; h: number; repeats: number }

async function loadMap({ id }: World): Promise<WorldMap> {
  const img = new Image()
  img.src = `/worlds/${id}.webp`
  await img.decode()
  const [w, h] = [img.naturalWidth, img.naturalHeight]
  const paper = document.createElement('canvas')
  paper.width = w
  paper.height = h
  const ctx = paper.getContext('2d', { willReadFrequently: true })
  if (!ctx) throw new Error('no canvas')
  ctx.drawImage(img, 0, 0)
  const px = ctx.getImageData(0, 0, w, h).data
  const data = new Uint8Array(w * h)
  for (let i = 0; i < data.length; i++) data[i] = px[i * 4]!
  return { data, w, h, repeats: id === 'konark' ? 8 : 1 }
}

/** Canvas pixels are stored as one number each, alpha first. */
const packed = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return (0xff000000 | ((n & 255) << 16) | (n & 0xff00) | (n >> 16)) >>> 0
}

/**
 * Works out once, for each dot, where it looks on the map. Turning then only slides that
 * position sideways, so a frame costs one lookup per dot and no geometry.
 */
function plan(world: World, map: WorldMap, width: number, height: number) {
  const phone = width < 700
  const dot = phone ? 3 : 4
  const R = phone ? Math.max(300, width * 0.85) : Math.min(640, width * 0.52)
  const w = Math.ceil(Math.min(width, R * 2) / dot)
  const h = Math.ceil(height / dot)
  const wheel = world.id === 'konark'
  const earth = world.id === 'earth'
  const [sin, cos] = [Math.sin((world.tilt * Math.PI) / 180), Math.cos((world.tilt * Math.PI) / 180)]
  const place = new Uint32Array(w * h) // which dot
  const row = new Uint32Array(w * h) // where its row starts on the map
  const col = new Float32Array(w * h) // how far along that row
  const gain = new Float32Array(w * h) // light falling on it
  const step = new Float32Array(w * h) // its threshold in the dot pattern
  let count = 0
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const nx = ((i + 0.5 - w / 2) * dot) / R
    const ny = (R - 2 - (j + 0.5) * dot) / R
    const d = nx * nx + ny * ny
    if (d > 1) continue
    const t = (BAYER[(j & 7) * 8 + (i & 7)]! + 0.5) / 64
    let along: number
    let down: number
    let light = 1
    if (wheel) {
      down = Math.sqrt(d)
      along = (Math.atan2(nx, ny) / (2 * Math.PI)) * 8 + 8.5
    } else {
      const nz = Math.sqrt(1 - d)
      light = Math.max(0, Math.min(1, 0.18 + 0.95 * (nz * 0.75 - nx * 0.32 + ny * 0.36))) * Math.min(1, 0.35 + nz * 1.9)
      if (earth && light * 1.25 < t * 0.95) continue
      down = 0.5 - Math.asin(Math.max(-1, Math.min(1, ny * cos - nz * sin))) / Math.PI
      along = Math.atan2(nx, nz * cos + ny * sin) / (2 * Math.PI) + world.start / 360 + 1.5
    }
    place[count] = j * w + i
    row[count] = Math.min(map.h - 1, Math.floor(down * map.h)) * map.w
    col[count] = along * map.w
    gain[count] = earth ? (light > t * 0.9 ? 1 : 0) : light * 1.35
    step[count] = t
    count++
  }
  return { w, h, dot, count, place, row, col, gain, step }
}
type Plan = ReturnType<typeof plan>

function paint(out: Uint32Array, p: Plan, map: WorldMap, world: World, ink: Uint32Array, turned: number) {
  const { count, place, row, col, gain, step } = p
  const { data } = map
  const mask = map.w - 1 // maps are 256 or 1024 wide, so this wraps around
  const slide = (1 - (turned * map.repeats) % 1) * map.w // the surface moves from left to right
  if (world.id === 'earth') {
    for (let n = 0; n < count; n++) {
      const v = data[row[n]! + ((col[n]! + slide) & mask)]!
      out[place[n]!] = ink[(v < 64 ? 0 : v < 192 ? 2 : 4) + gain[n]!]!
    }
    return
  }
  const wheel = world.id === 'konark'
  const top = ink.length - 1
  for (let n = 0; n < count; n++) {
    const v = wheel ? data[row[n]! + ((col[n]! + slide) & mask)]! / 255 : (data[row[n]! + ((col[n]! + slide) & mask)]! / 255) * gain[n]!
    const t = step[n]!
    out[place[n]!] = !wheel && v < t * 0.22 ? 0 : ink[Math.min(top, Math.floor(v * top + t))]!
  }
}

/**
 * Earth, the Moon, Mars or the Konark wheel, rising behind the bottom bar and turning at a
 * steady speed. Each full page load brings a different one; moving between pages keeps it.
 * It draws straight to one small canvas, so React and the rest of the page never re-render,
 * and it stops whenever it can’t be seen.
 */
export function RisingWorld() {
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = box.current
    const cv = canvas.current
    const ctx = cv?.getContext('2d')
    if (!el || !cv || !ctx) return
    let last: string | null = null
    try { last = localStorage.getItem(KEY) } catch { /* private mode */ }
    const world = pickWorld(last, Math.random())
    try { localStorage.setItem(KEY, world.id) } catch { /* private mode */ }
    el.dataset.world = world.id

    const still = matchMedia('(prefers-reduced-motion: reduce)')
    let map: WorldMap | null = null
    let shape: Plan | null = null
    let image: ImageData | null = null
    let out = new Uint32Array(0)
    let ink = new Uint32Array(0)
    let gone = false
    let seen = false
    let asked = false
    let raf = 0
    let before = 0
    let turned = 0

    const draw = () => {
      if (!map || !shape || !image) return
      paint(out, shape, map, world, ink, turned)
      ctx.putImageData(image, 0, 0)
    }
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const gap = now - before
      if (gap < FRAME - 4) return
      before = now
      turned = (turned + Math.min(gap, 250) / 1000 / TURN) % 1
      draw()
    }
    const run = () => {
      cancelAnimationFrame(raf)
      raf = 0
      if (!seen || !shape || calm() || document.hidden) return
      before = performance.now()
      raf = requestAnimationFrame(tick)
    }
    const dye = () => {
      ink = new Uint32Array(colours[world.id][document.documentElement.classList.contains('dark') ? 'dark' : 'light'].map(packed))
      draw()
    }
    const fit = () => {
      const { clientWidth: width, clientHeight: height } = el
      if (!map || !width || !height) return
      const next = plan(world, map, width, height)
      if (shape && next.w === shape.w && next.h === shape.h && next.dot === shape.dot) { shape = next; draw(); return }
      shape = next
      cv.width = next.w
      cv.height = next.h
      cv.style.width = `${next.w * next.dot}px`
      cv.style.height = `${next.h * next.dot}px`
      el.style.setProperty('--dot', `${next.dot}px`)
      image = ctx.createImageData(next.w, next.h)
      out = new Uint32Array(image.data.buffer)
      draw()
    }
    const sizes = new ResizeObserver(fit)
    const theme = new MutationObserver(dye)
    const start = async () => {
      asked = true
      try { map = await loadMap(world) } catch { return } // the footer is complete without it
      if (gone) return
      dye()
      fit()
      sizes.observe(el)
      theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
      el.dataset.ready = ''
      run()
    }
    // Fetch the map a little before the footer arrives; turn only while it can be seen.
    const near = new IntersectionObserver(([e]) => { if (e?.isIntersecting && !asked) { near.disconnect(); void start() } }, { rootMargin: '700px 0px' })
    const view = new IntersectionObserver(([e]) => {
      seen = !!e?.isIntersecting
      if (seen) el.dataset.seen = ''
      run()
    }, { threshold: 0.05 })
    near.observe(el)
    view.observe(el)
    document.addEventListener('visibilitychange', run)
    still.addEventListener('change', run)
    return () => {
      gone = true
      cancelAnimationFrame(raf)
      near.disconnect()
      view.disconnect()
      sizes.disconnect()
      theme.disconnect()
      document.removeEventListener('visibilitychange', run)
      still.removeEventListener('change', run)
    }
  }, [])

  return <div ref={box} className="world" aria-hidden="true"><div className="world-rise"><canvas ref={canvas} /></div></div>
}
