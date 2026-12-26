'use client'
import { useCallback, useEffect, useState } from 'react'
import { useCalm, usePresses } from './motion'

type Options = { ms: number; auto?: boolean; loop?: boolean; rest?: number }
/**
 * Steps through a list at a steady pace, and only while it is on screen. One that plays by itself also stops
 * for the page's pause button until someone starts it again themselves. For less motion it shows its `rest` step
 * (the last one), and when started by hand it plays once and never loops.
 */
export function usePlayer(count: number, { ms, auto = false, loop = false, rest = count - 1 }: Options) {
  const [el, box] = useState<HTMLDivElement | null>(null)
  const [step, setStep] = useState(0)
  const [wanted, setWanted] = useState(auto)
  const [touched, setTouched] = useState(false)
  const [seen, setSeen] = useState(false)
  const calm = useCalm()
  const presses = usePresses()
  const [startedAt, setStartedAt] = useState(-1)
  useEffect(() => {
    if (!el) return
    const watch = new IntersectionObserver(([e]) => setSeen(Boolean(e?.isIntersecting)))
    watch.observe(el)
    return () => watch.disconnect()
  }, [el])
  const last = count - 1
  const alone = auto && !touched
  const at = alone && calm ? rest : Math.min(step, last)
  const paused = auto && presses % 2 === 1 && startedAt !== presses
  const playing = wanted && ((loop && !calm) || at < last) && !paused && !(alone && calm)
  useEffect(() => {
    if (!playing || !seen) return
    // At the end of a loop, hold the result for a moment before starting again.
    const t = setTimeout(() => setStep(at >= last ? 0 : at + 1), at >= last ? 2600 : ms)
    return () => clearTimeout(t)
  }, [playing, seen, at, last, ms])
  const go = useCallback((i: number) => { setTouched(true); setWanted(false); setStep(Math.max(0, Math.min(last, i))) }, [last])
  const restart = useCallback(() => { setTouched(true); setStep(0); setWanted(true); setStartedAt(presses) }, [presses])
  const toggle = () => { if (at >= last && !playing) restart(); else { setTouched(true); setStep(at); setWanted(!playing); setStartedAt(presses) } }
  const reset = () => { setStep(0); setWanted(false) }
  return { box, at, playing, go, toggle, restart, reset, last }
}
