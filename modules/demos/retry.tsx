'use client'
import { Check, Clock3, KeyRound, X } from 'lucide-react'
import { useState } from 'react'
import { sendAt, type Send, type Weather } from '@/lib/steps'
import { Controls } from './controls'
import { Frame } from './frame'
import { usePlayer } from './player'

const NAMES = ['X', 'LinkedIn', 'Instagram', 'Facebook', 'YouTube']
const START: Weather[] = ['slow', 'slow', 'down', 'slow', 'login']
const KINDS: [Weather, string][] = [['fine', 'Works'], ['slow', 'Down, then recovers'], ['down', 'Stays down'], ['login', 'Login expired']]
const look: Record<Send['state'], { tone: string; icon: typeof Check }> = {
  sent: { tone: 'bg-easy text-black', icon: Check }, waiting: { tone: 'bg-medium text-black', icon: Clock3 }, failed: { tone: 'bg-hard text-black', icon: X }, login: { tone: 'bg-[#8b7bff] text-black', icon: KeyRound },
}
const say = (s: Send) => ({ sent: s.tries > 1 ? `Sent on try ${s.tries}` : 'Sent', waiting: `Try ${s.tries} failed. Next at minute ${s.next}`, failed: s.tries > 3 ? `Gave up after ${s.tries} tries` : 'Failed. Waits for you to press Retry', login: 'Disconnected. Needs a new sign-in' })[s.state]
const Dot = ({ s }: { s: Send }) => { const { tone, icon: Icon } = look[s.state]; return <span className={`grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-300 ${tone}`}><Icon size={15} strokeWidth={2.4} aria-hidden="true" /></span> }

export function RetryMini() {
  const { box, ...p } = usePlayer(16, { ms: 420, auto: true, loop: true })
  return (
    <div ref={box} className="w-full rounded-xl border border-rule bg-page p-4 text-15">
      <p className="nums mb-2.5 flex justify-between text-13 text-soft"><span>Scheduled post</span><span>02:{String(p.at).padStart(2, '0')}</span></p>
      <ul className="space-y-1.5">{sendAt(START, p.at).slice(0, 4).map((s, i) => <li key={NAMES[i]} className="flex items-center gap-2.5"><Dot s={s} /><span>{NAMES[i]}</span></li>)}</ul>
    </div>
  )
}

export function RetryDemo() {
  const [weather, setWeather] = useState(START)
  const { box, ...p } = usePlayer(16, { ms: 650 })
  const all = sendAt(weather, p.at)
  const sent = all.filter((s) => s.state === 'sent').length
  const over = all.every((s) => s.state !== 'waiting')
  return (
    <Frame label="Demo: publishing one post to five networks">
      <div ref={box}>
        <p className="flex items-baseline justify-between gap-4"><span className="nums text-28 font-semibold">02:{String(p.at).padStart(2, '0')}</span><span className="nums text-15 text-soft" aria-live="polite">{sent} of 5 sent{over ? (sent === 5 ? ', published' : sent ? ', partly published' : ', failed') : ''}</span></p>
        <ul className="mt-4">
          {NAMES.map((name, i) => (
            <li key={name} className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 border-t border-rule py-3 sm:grid-cols-[auto_1fr_auto]">
              <Dot s={all[i]!} />
              <span className="min-w-0"><span className="block font-medium">{name}</span><span className="nums block text-13 text-soft">{say(all[i]!)}</span></span>
              <label className="max-sm:col-start-2"><span className="sr-only">What happens on {name}</span>
                <select value={weather[i]} onChange={(e) => { const w = [...weather]; w[i] = e.target.value as Weather; setWeather(w) }} className="min-h-11 rounded-[10px] border border-rule bg-page px-3 text-15">{KINDS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select>
              </label>
            </li>
          ))}
        </ul>
        <Controls p={p} label="Minutes after 2 AM" />
        <p className="mt-3 text-13 text-soft">A model of Social AI’s rules, not a real send. If nothing goes out, the whole post is tried again after 2, 4 and 8 minutes. Once one network accepts it, the rest wait for you, so nothing is posted twice.</p>
      </div>
    </Frame>
  )
}
