'use client'
import { Check, CircleSlash, RotateCcw, Send, X } from 'lucide-react'
import { useState } from 'react'
import { usePlayer } from '@/lib/player'
import { batchAt, GAP, type Inbox } from '@/lib/steps'
import { Ring } from '@/ui/ring'
import { Shell } from './shell'

const PEOPLE: { name: string; firm: string; inbox: Inbox }[] = [
  { name: 'Asha', firm: 'Northwind', inbox: 'works' }, { name: 'Ben', firm: 'Lumen Labs', inbox: 'works' },
  { name: 'Chen', firm: 'Harbour', inbox: 'wrong' }, { name: 'Devi', firm: 'Fieldnote', inbox: 'works' },
]
const INBOXES = PEOPLE.map((p) => p.inbox)
const icons = { sent: Check, failed: X, stopped: CircleSlash, sending: Send }
const words = { sent: 'Sent', failed: 'Wrong address', stopped: 'Not sent', sending: 'Sending', waiting: 'Waiting' }

/** Gmail Studio's outbox: one email every six seconds, each filled in for one person. */
export function Outbox() {
  const [cancelled, setCancelled] = useState(Infinity)
  const { box, at, last, playing, restart } = usePlayer((PEOPLE.length - 1) * GAP + 4, { ms: 330, auto: true, loop: cancelled === Infinity })
  const { mail } = batchAt(INBOXES, 12, at, cancelled)
  const next = mail.indexOf('waiting')
  const letter = PEOPLE[Math.min(PEOPLE.length - 1, Math.floor((at + 1) / GAP))]!
  const Field = ({ children }: { children: string }) => <span key={children} className="live-in inline-block rounded-md bg-[color-mix(in_srgb,var(--pop)_16%,transparent)] px-1.5 font-medium">{children}</span>
  // Nothing left to cancel, and nothing about to start again by itself.
  const again = cancelled !== Infinity || (at === last && !playing)
  return (
    <Shell box={box} label="Sending four emails slowly" pop="#D93025">
      <p className="flex items-center justify-between"><span className="font-semibold">Outbox</span><span className="nums text-13 text-soft">{mail.filter((m) => m === 'sent').length} of {PEOPLE.length} sent</span></p>
      <p className="mt-3 min-h-[74px] rounded-xl bg-wash p-3 leading-relaxed">Hi {Field({ children: letter.name })}, I’d love to build things at {Field({ children: letter.firm })}.</p>
      <ul className="mt-2.5">
        {PEOPLE.map((p, i) => { const m = mail[i]!; const Icon = m === 'waiting' ? null : icons[m]; return (
          <li key={p.name} className="flex h-11 items-center gap-3 border-b border-rule last:border-0">
            {Icon ? <span className={`grid size-6 shrink-0 place-items-center rounded-full ${m === 'sent' ? 'bg-easy text-black' : m === 'failed' ? 'bg-hard text-black' : m === 'sending' ? 'bg-medium text-black' : 'bg-wash text-soft'}`}><Icon size={13} strokeWidth={2.5} aria-hidden="true" /></span>
              : <Ring size={24} part={i === next ? 1 - (i * GAP - at) / GAP : 0} />}
            <span className="flex-1 font-medium">{p.name}</span><span className="nums text-13 text-soft">{m === 'waiting' && i === next ? `In ${i * GAP - at} s` : words[m]}</span>
          </li>
        ) })}
      </ul>
      <button type="button" disabled={!again && next < 0} onClick={() => { if (again) { setCancelled(Infinity); restart() } else setCancelled(at) }} className="btn btn-line mt-3 w-full disabled:cursor-default">{again ? <><RotateCcw size={15} aria-hidden="true" />Start again</> : 'Cancel the rest'}</button>
    </Shell>
  )
}
