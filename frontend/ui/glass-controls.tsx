'use client'
import { useEffect, useState } from 'react'
import { glassWanted, hasGraphics, later } from '@/lib/glass'

type Parts = typeof import('@glass-hq/liquid-glass/react')

/** The glass controls, once they have loaded. Until then, and where glass can’t run, plain ones the same size are used. */
function useParts() {
  const [parts, setParts] = useState<Parts | null>(null)
  useEffect(() => {
    if (!glassWanted() || !hasGraphics()) return
    let gone = false
    const cancel = later(() => { import('@glass-hq/liquid-glass/react').then((m) => { if (!gone) setParts(m) }, () => { /* the plain ones stay */ }) })
    return () => { gone = true; cancel() }
  }, [])
  return parts
}

type SliderProps = { label: string; value: number; min?: number; max: number; step?: number; text?: string; onChange: (value: number) => void; className?: string }
/** Its handle lifts into a glass lens while it is dragged. */
export function Slider({ label, value, min = 0, max, step = 1, text, onChange, className = '' }: SliderProps) {
  const parts = useParts()
  const shared = { 'aria-label': label, 'aria-valuetext': text, min, max, step, value }
  if (parts) return <parts.GlassSlider {...shared} className={`glass-slider ${className}`} onValueChange={onChange} />
  return <input {...shared} type="range" className={`range block ${className}`} onChange={(e) => onChange(Number(e.target.value))} />
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (on: boolean) => void }) {
  const parts = useParts()
  const look = 'flex min-h-11 cursor-pointer items-center gap-3 text-15'
  // The glass switch ignores clicks passed on by a <label>, so its words do the switching themselves.
  if (parts) return (
    <div className={look}>
      <parts.GlassSwitch className="glass-switch" aria-label={label} checked={checked} onCheckedChange={onChange} />
      <span aria-hidden="true" className="flex-1" onClick={() => onChange(!checked)}>{label}</span>
    </div>
  )
  return (
    <label className={look}>
      <input type="checkbox" role="switch" className="plain-switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  )
}
