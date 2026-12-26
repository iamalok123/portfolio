'use client'
import { Moon, Sun } from 'lucide-react'
import { useState, useSyncExternalStore } from 'react'
import { Shell } from './shell'

const listen = (tell: () => void) => { const t = setInterval(tell, 10_000); return () => clearInterval(t) }
const minuteNow = () => Math.floor(Date.now() / 60_000)
/** Minutes since midnight, and the day, somewhere in the world. Without a zone, where the reader is. */
function there(minute: number, zone?: string) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: zone, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(minute * 60_000)
  const n = (type: string) => Number(parts.find((p) => p.type === type)?.value)
  return { clock: n('hour') * 60 + n('minute'), stamp: Date.UTC(n('year'), n('month') - 1, n('day'), n('hour'), n('minute')) / 60_000 }
}
const show = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
const part = (h: number) => (h < 5 ? 'Night' : h < 12 ? 'Morning' : h < 17 ? 'Afternoon' : h < 21 ? 'Evening' : 'Night')
const sky = (h: number) => (h < 5 || h >= 20 ? ['#0b1030', '#27306b'] : h < 8 ? ['#4a5fae', '#f3b187'] : h < 17 ? ['#2f7fd6', '#a9d8f5'] : ['#3b3f8f', '#ef8f6b'])

/** What time it is for me when it is any hour for you. */
export function Clock({ zone, place }: { zone: string; place: string }) {
  const minute = useSyncExternalStore(listen, minuteNow, () => 0)
  const [later, setLater] = useState(0)
  const mine = there(minute + later, zone)
  const yours = there(minute + later)
  const gap = mine.stamp - yours.stamp
  const h = mine.clock / 60
  const day = h >= 6 && h < 18
  const way = ((h + 18) % 12) / 12 // 0 at rising, 1 at setting, for the sun by day and the moon by night
  const angle = Math.PI * (1 - way)
  const [top, low] = sky(h)
  const size = [Math.floor(Math.abs(gap) / 60), Math.abs(gap) % 60]
  const Body = day ? Sun : Moon
  const ready = minute > 0
  return (
    <Shell label={`The time in ${place}`}>
      <div aria-hidden="true" className="relative h-[136px] overflow-hidden rounded-xl transition-colors duration-500" style={{ background: `linear-gradient(${top}, ${low})` }}>
        {ready && !day && [[12, 24], [28, 48], [44, 18], [63, 40], [78, 22], [90, 52]].map(([l, t]) => <span key={l} className="absolute size-[3px] rounded-full bg-white/70" style={{ left: `${l}%`, top: `${t}%` }} />)}
        <svg viewBox="0 0 300 136" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><path d="M30 136A120 104 0 0 1 270 136" fill="none" stroke="#fff" strokeOpacity=".4" strokeDasharray="3 6" strokeWidth="1.500" /></svg>
        {ready && <span className={`absolute grid size-10 -translate-1/2 place-items-center rounded-full transition-[left,top] duration-300 ${day ? 'bg-[#ffd76a] text-[#8a5200] shadow-[0_0_26px_6px_rgb(255_215_106/0.5)]' : 'bg-[#e9ecff] text-[#2b356f] shadow-[0_0_22px_3px_rgb(233_236_255/0.35)]'}`} style={{ left: `${50 + Math.cos(angle) * 40}%`, top: `${100 - Math.sin(angle) * 74}%` }}><Body size={19} fill="currentColor" /></span>}
        <span className="absolute inset-x-0 bottom-0 h-5 bg-black/25" />
      </div>
      <dl className="mt-3.5 grid grid-cols-2 gap-3">
        <div><dt className="text-13 text-soft">{place}</dt><dd className="nums text-28 font-semibold">{ready ? show(mine.clock) : '--:--'}</dd></div>
        <div><dt className="text-13 text-soft">Where you are</dt><dd className="nums text-28 font-semibold">{ready ? show(yours.clock) : '--:--'}</dd></div>
      </dl>
      <p className="nums mt-1 min-h-10 text-13 text-soft">{ready && `${part(h)} for me${later ? ' then' : ''}. ${gap === 0 ? 'We’re in step.' : `I’m ${[size[0] && `${size[0]} h`, size[1] && `${size[1]} min`].filter(Boolean).join(' ')} ${gap > 0 ? 'ahead of' : 'behind'} you.`}`}</p>
      <input type="range" min={0} max={1440} step={30} value={later} onChange={(e) => setLater(Number(e.target.value))} aria-label="Look ahead" aria-valuetext={later ? `${later / 60} hours from now` : 'Now'} className="range mt-1 block w-full" />
      <p className="flex justify-between text-13 text-soft"><span>Now</span><span>This time tomorrow</span></p>
    </Shell>
  )
}
