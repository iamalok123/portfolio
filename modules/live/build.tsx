'use client'
import { Check, FileCode, PackageSearch, Play, ShieldCheck, Sparkles, Wrench, X } from 'lucide-react'
import { usePlayer } from '@/lib/player'
import { Ring } from '@/ui/ring'
import { Pill, Shell } from './shell'

const STEPS = [
  { ticks: 3, icon: ShieldCheck, now: 'Checking the request', note: () => 'Limits first, then safety', done: 'Request allowed' },
  { ticks: 8, icon: FileCode, now: 'Writing files', note: (n: number) => `${Math.min(11, Math.ceil((n + 1) * 1.5))} of 12 files`, done: 'Stopped at 11 of 12 files' },
  { ticks: 4, icon: Wrench, now: 'Repairing the reply', note: () => 'Closing what was left open', done: 'Kept all 11 finished files' },
  { ticks: 4, icon: PackageSearch, now: 'Checking packages', note: () => 'bakery-magic-ui isn’t on npm', done: 'Removed one made-up package' },
  { ticks: 4, icon: Play, now: 'Starting the preview', note: () => 'On its own cloud machine', done: 'Preview is running' },
]
const STARTS = STEPS.map((_, i) => STEPS.slice(0, i).reduce((n, s) => n + s.ticks, 0))
const TOTAL = STEPS.reduce((n, s) => n + s.ticks, 0)

/** One Zephyr build from request to preview, including the part where the model stops early. */
export function Build() {
  const { box, at } = usePlayer(TOTAL + 1, { ms: 430, auto: true, loop: true })
  const steps = STEPS.map((s, i) => ({ ...s, from: STARTS[i]!, over: at >= STARTS[i]! + s.ticks }))
  const i = steps.findIndex((s) => !s.over)
  const now = steps[i]
  const Icon = now?.icon ?? Check
  return (
    <Shell box={box} label="A Zephyr build" pop="#FF4D1C">
      <div className="flex items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[#FF4D1C] text-black"><Sparkles size={17} aria-hidden="true" /></span>
        <span className="min-w-0 flex-1 leading-tight"><span className="block font-semibold">Zephyr</span><span className="block truncate text-13 text-soft">A site for my bakery</span></span>
        <Pill dot={now ? undefined : 'var(--easy)'}>{now ? 'Building' : 'Live'}</Pill>
      </div>
      <div className="mt-3.5 flex items-center gap-3 rounded-xl bg-wash p-3">
        <Ring part={at / TOTAL} size={42}><Icon size={17} aria-hidden="true" /></Ring>
        <span className="min-w-0 leading-snug"><span className="block font-medium">{now?.now ?? 'Your bakery is online'}</span><span className="nums block text-13 text-soft">{now ? now.note(at - now.from) : 'Five steps, nothing lost'}</span></span>
      </div>
      <ul className="mt-3.5 min-h-[158px]">
        {steps.map((s, n) => { const Mark = n === 1 ? X : Check; return (
          <li key={s.now} className={`flex h-[31px] items-center gap-2.5 text-13 transition-colors duration-300 ${s.over ? '' : 'text-faint'}`}>
            {s.over ? <Mark size={14} strokeWidth={2.6} aria-hidden="true" className={`live-in ${n === 1 ? 'text-hard' : 'text-live'}`} /> : <span aria-hidden="true" className={`mx-1 size-1.5 rounded-full ${n === i ? 'bg-[var(--pop)]' : 'bg-rule'}`} />}
            <span key={String(s.over)} className={s.over ? 'live-in' : ''}>{s.over ? s.done : s.now}</span>
          </li>
        ) })}
      </ul>
    </Shell>
  )
}
