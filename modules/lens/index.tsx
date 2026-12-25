'use client'
import { useEffect, useRef } from 'react'
import { calm, whenNear } from '@/lib/client'
import { SureImg } from '@/ui/sure-img'
import { fragment, vertex } from './shader'

const FOCUS = { x: 0.72, y: 0.5 } // which part of the picture survives a narrow crop

function start(canvas: HTMLCanvasElement, art: HTMLImageElement) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' })
  if (!gl) return null
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.bindAttribLocation(program, 0, 'p')
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0)
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, art)
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v)
  const at = (name: string) => gl.getUniformLocation(program, name)
  const u = { size: at('size'), lens: at('lens'), scale: at('scale'), offset: at('offset'), radius: at('radius'), press: at('press') }

  return (x: number, y: number, radius: number, press: number) => {
    const ratio = Math.min(devicePixelRatio, 2)
    const w = Math.round(canvas.clientWidth * ratio)
    const h = Math.round(canvas.clientHeight * ratio)
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    gl.viewport(0, 0, w, h)
    // Same crop as object-fit: cover on the printed image
    const box = w / h
    const pic = art.naturalWidth / art.naturalHeight
    const sx = box < pic ? box / pic : 1
    const sy = box < pic ? 1 : pic / box
    gl.uniform2f(u.size, w, h)
    gl.uniform2f(u.lens, x * w, y * h)
    gl.uniform2f(u.scale, sx, sy)
    gl.uniform2f(u.offset, (1 - sx) * FOCUS.x, (1 - sy) * FOCUS.y)
    gl.uniform1f(u.radius, radius * ratio)
    gl.uniform1f(u.press, press)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}

/** A black-and-white print with a glass lens that shows its colours. */
export function Lens({ className = '' }: { className?: string }) {
  const frame = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const box = frame.current
    const surface = canvas.current
    if (!box || !surface) return
    const still = calm()
    let draw: ReturnType<typeof start> = null
    let raf = 0
    let visible = true
    let held = false
    let left = false
    const began = performance.now()
    const rest = () => (box.clientWidth < 560 ? { x: 0.6, y: 0.5 } : { x: 0.67, y: 0.52 })
    const pos = { ...rest(), vx: 0, vy: 0, press: 0 }
    let target = rest()

    const tick = (now: number) => {
      raf = 0
      if (!draw || !visible) return
      const intro = now - began
      const drifting = !held && !left && !still && intro < 7000
      if (drifting) {
        const fade = 1 - intro / 7000
        const home = rest()
        target = { x: home.x + Math.sin(intro / 1100) * 0.17 * fade, y: home.y + Math.cos(intro / 850) * 0.16 * fade }
      }
      if (still) Object.assign(pos, target)
      else {
        pos.vx = (pos.vx + (target.x - pos.x) * 0.052) * 0.76
        pos.vy = (pos.vy + (target.y - pos.y) * 0.052) * 0.76
        pos.x += pos.vx
        pos.y += pos.vy
      }
      pos.press += ((held ? 1 : 0) - pos.press) * (still ? 1 : 0.16)
      draw(pos.x, pos.y, Math.min(box.clientHeight * 0.36, 104), pos.press)
      const moving = Math.abs(pos.vx) + Math.abs(pos.vy) > 0.00004 || Math.abs((held ? 1 : 0) - pos.press) > 0.004
      if (drifting || (moving && !still)) raf = requestAnimationFrame(tick)
    }
    const wake = () => { raf ||= requestAnimationFrame(tick) }

    const follow = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && !held) return
      const r = box.getBoundingClientRect()
      target = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }
      left = true
      wake()
    }
    const down = (e: PointerEvent) => { held = true; follow(e) }
    const up = () => { held = false; wake() }
    const leave = (e: PointerEvent) => { if (e.pointerType === 'mouse') { held = false; target = rest(); wake() } }

    const art = new Image()
    let cancelled = false
    const load = () => {
      art.src = '/art/konark-colour.webp'
      art.decode().then(() => {
        if (cancelled) return
        draw = start(surface, art)
        if (!draw) return
        surface.style.opacity = '1'
        wake()
      }).catch(() => { /* the print stays as it is */ })
    }
    let idle = 0
    const unwatch = whenNear(box, () => { idle = typeof requestIdleCallback === 'function' ? requestIdleCallback(load, { timeout: 1500 }) : window.setTimeout(load, 400) })

    const seen = new IntersectionObserver(([entry]) => { visible = Boolean(entry?.isIntersecting); if (visible) wake() })
    const sized = new ResizeObserver(wake)
    seen.observe(box)
    sized.observe(box)
    const lost = (e: Event) => { e.preventDefault(); draw = null; surface.style.opacity = '0' }
    surface.addEventListener('webglcontextlost', lost)
    box.addEventListener('pointermove', follow)
    box.addEventListener('pointerdown', down)
    box.addEventListener('pointerleave', leave)
    addEventListener('pointerup', up)
    addEventListener('pointercancel', up)
    return () => {
      cancelled = true
      unwatch()
      if (typeof cancelIdleCallback === 'function') cancelIdleCallback(idle); else clearTimeout(idle)
      cancelAnimationFrame(raf)
      seen.disconnect()
      sized.disconnect()
      surface.removeEventListener('webglcontextlost', lost)
      box.removeEventListener('pointermove', follow)
      box.removeEventListener('pointerdown', down)
      box.removeEventListener('pointerleave', leave)
      removeEventListener('pointerup', up)
      removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <div ref={frame} className={`relative touch-pan-y overflow-hidden rounded-[14px] bg-paper select-none ${className}`}>
      {/* A plain img: the print is already the right size, and resizing would blur its dots. */}
      <picture>
        {/* Phones show at most 1115 of the 1440 pixels. The crop starts 234 in (72% of the rest), so it lines up with the lens. */}
        <source media="(max-width: 440px)" srcSet="/art/konark-print-phone.webp" width={1115} height={560} />
        <SureImg src="/art/konark-print.webp" width={1440} height={560} fetchPriority="high" draggable={false} alt="A black-and-white print of a carved stone wheel, like those at the Konark Sun Temple in Odisha, beside the sea at sunrise. A glass lens shows it in colour." className="absolute inset-0 size-full object-cover" style={{ objectPosition: `${FOCUS.x * 100}% 50%` }} />
      </picture>
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full opacity-0 transition-opacity duration-500" />
    </div>
  )
}
