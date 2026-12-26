'use client'
import { Check, Clock3, X } from 'lucide-react'
import { useState } from 'react'
import { usePlayer } from '@/lib/player'
import { sendAt, type Weather } from '@/lib/steps'
import { Pill, Shell } from './shell'

const NAMES = ['X', 'LinkedIn', 'Instagram', 'Facebook']
const LAST = 15
const look = { sent: ['bg-easy text-black', Check], waiting: ['bg-medium text-black', Clock3], failed: ['bg-hard text-black', X], login: ['bg-hard text-black', X] } as const

/** Social AI's retry rules on a 15-minute line. Tap a network to break it or mend it. */
export function Publish() {
  const [weather, setWeather] = useState<Weather[]>(['slow', 'slow', 'down', 'slow'])
  const { box, at, restart } = usePlayer(LAST + 1, { ms: 480, auto: true, loop: true })
  const all = sendAt(weather, at)
  const sent = all.filter((s) => s.state === 'sent').length
  const waiting = all.some((s) => s.state === 'waiting')
  return (
    <Shell box={box} label="Publishing one post to four networks" pop="#E0218A">
      <p className="flex items-center justify-between gap-3"><span className="font-semibold">Scheduled post</span><Pill dot={waiting ? 'var(--medium)' : sent === 4 ? 'var(--easy)' : 'var(--hard)'}>{waiting ? 'Retrying' : sent === 4 ? 'Published' : sent ? 'Partly published' : 'Failed'}</Pill></p>
      <div aria-hidden="true" className="nums mt-4 text-13 text-soft">
        <div className="relative h-5"><span className="absolute top-0 -translate-x-1/2 font-medium text-ink transition-[left] duration-500 ease-linear" style={{ left: `${6 + (at / LAST) * 88}%` }}>2:{String(at).padStart(2, '0')}</span></div>
        <div className="relative mx-[6%] h-1 rounded-full bg-wash"><span className="absolute inset-y-0 left-0 rounded-full bg-[var(--pop)] transition-[width] duration-500 ease-linear" style={{ width: `${(at / LAST) * 100}%` }} />
          {[0, 2, 6, 14].map((m, i) => <span key={m} className={`absolute top-1/2 size-2.5 -translate-1/2 rounded-full border-2 border-card transition-colors ${at >= m && i < Math.max(...all.map((s) => s.tries)) ? 'bg-[var(--pop)]' : 'bg-faint'}`} style={{ left: `${(m / LAST) * 100}%` }} />)}
        </div>
      </div>
      <ul className="mt-4 space-y-1">
        {all.map((s, i) => { const [tone, Icon] = look[s.state]; const broken = weather[i] === 'down'; return (
          <li key={NAMES[i]}>
            <button type="button" aria-pressed={broken} onClick={() => { setWeather(weather.map((w, n) => (n === i ? (broken ? 'slow' : 'down') : w))); restart() }} className="flex min-h-11 w-full items-center gap-3 rounded-[10px] px-2 text-left transition-colors hover:bg-wash">
              <span className={`grid size-6 shrink-0 place-items-center rounded-full transition-colors duration-300 ${tone}`}><Icon size={13} strokeWidth={2.6} aria-hidden="true" /></span>
              <span className="flex-1 font-medium"><span className="sr-only">Break </span>{NAMES[i]}</span>
              <span className="nums text-13 text-soft">{s.state === 'sent' ? `Sent, try ${s.tries}` : s.state === 'waiting' ? `Again at 2:${String(s.next).padStart(2, '0')}` : 'Waits for you'}</span>
            </button>
          </li>
        ) })}
      </ul>
      <p className="mt-2 px-2 text-13 text-soft">Tap a network to break it.</p>
    </Shell>
  )
}
