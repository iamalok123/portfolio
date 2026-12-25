'use client'
import { useCallback, useEffect, useState } from 'react'
import { calm } from '@/lib/client'

/** Steps through a list at a steady pace, and only while it is on screen. */
export function usePlayer(count: number, { ms, auto = false, loop = false }: { ms: number; auto?: boolean; loop?: boolean }) {
  const [el, box] = useState<HTMLDivElement | null>(null)
  const [at, setAt] = useState(0)
  const [wanted, setWanted] = useState(auto)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (!el) return
    const watch = new IntersectionObserver(([e]) => setSeen(Boolean(e?.isIntersecting)))
    watch.observe(el)
    return () => watch.disconnect()
  }, [el])
  const last = count - 1
  const playing = wanted && (loop || at < last)
  useEffect(() => {
    if (!playing || !seen || (auto && calm())) return
    // At the end of a loop, hold the result for a moment before starting again.
    const t = setTimeout(() => setAt((i) => (i >= last ? 0 : i + 1)), at >= last ? 2200 : ms)
    return () => clearTimeout(t)
  }, [playing, seen, at, last, ms, auto])
  const go = useCallback((i: number) => { setWanted(false); setAt(Math.max(0, Math.min(last, i))) }, [last])
  const toggle = () => { if (at >= last) { setAt(0); setWanted(true) } else setWanted(!playing) }
  const reset = () => { setAt(0); setWanted(false) }
  return { box, at: Math.min(at, last), playing, go, toggle, reset, last }
}
