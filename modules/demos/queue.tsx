'use client'
import { Check, CircleSlash, Clock3, Send, X } from 'lucide-react'
import { useState } from 'react'
import { batchAt, DAILY, GAP, type Inbox, type Mail } from '@/lib/steps'
import { Slider } from '@/ui/glass-controls'
import { Controls } from './controls'
import { Frame } from './frame'
import { usePlayer } from '@/lib/player'

const TO = ['asha@example.com', 'ben@example.com', 'chen@example.com', 'devi@example.com', 'eli@example.com', 'fatima@example.com']
const START: Inbox[] = ['works', 'works', 'wrong', 'works', 'works', 'works']
const KINDS: [Inbox, string][] = [['works', 'Works'], ['wrong', 'Wrong address'], ['login', 'Gmail login expired']]
const look: Record<Mail, { tone: string; icon: typeof Check; text: string }> = {
  waiting: { tone: 'bg-wash text-soft', icon: Clock3, text: 'Waiting its turn' }, sending: { tone: 'bg-medium text-black', icon: Send, text: 'Sending' },
  sent: { tone: 'bg-easy text-black', icon: Check, text: 'Sent' }, failed: { tone: 'bg-hard text-black', icon: X, text: 'Failed' }, stopped: { tone: 'bg-wash text-soft', icon: CircleSlash, text: 'Not sent' },
}

export function QueueDemo() {
  const [inboxes, setInboxes] = useState(START)
  const [used, setUsed] = useState(12)
  const [cancelled, setCancelled] = useState(Infinity)
  const { box, reset, ...p } = usePlayer((TO.length - 1) * GAP + 3, { ms: 260 })
  const { refused, mail } = batchAt(inboxes, used, p.at, cancelled)
  const sent = mail.filter((m) => m === 'sent').length
  const moving = mail.some((m) => m === 'waiting' || m === 'sending')
  const again = () => { reset(); setCancelled(Infinity) }
  return (
    <Frame label="Demo: sending a batch of emails slowly">
      <div ref={box}>
        <p className="flex justify-between gap-4 text-15 font-medium"><span>Already sent today</span><span className="nums">{used} of {DAILY}</span></p>
        <Slider label="Emails already sent today" max={DAILY} value={used} onChange={(n) => { setUsed(n); again() }} className="mt-3 w-full" />
        <p className="nums mt-5 text-15 text-soft" role="status">{refused ? `Refused. This batch needs ${TO.length} and only ${DAILY - used} ${DAILY - used === 1 ? 'is' : 'are'} left today, so nothing goes out.` : `${sent} of ${TO.length} sent${moving ? '' : ', finished'}`}</p>
        <ul className={`mt-4 transition-opacity ${refused ? 'opacity-45' : ''}`}>
          {TO.map((to, i) => { const { tone, icon: Icon, text } = look[mail[i]!]; return (
            <li key={to} className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 border-t border-rule py-3 sm:grid-cols-[auto_1fr_auto]">
              <span className={`grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-300 ${tone}`}><Icon size={15} strokeWidth={2.4} aria-hidden="true" /></span>
              <span className="min-w-0"><span className="block truncate font-medium">{to}</span><span className="block text-13 text-soft">{text}</span></span>
              <label className="max-sm:col-start-2"><span className="sr-only">What happens to {to}</span>
                <select value={inboxes[i]} onChange={(e) => { const x = [...inboxes]; x[i] = e.target.value as Inbox; setInboxes(x); again() }} className="min-h-11 rounded-[10px] border border-rule bg-page px-3 text-15">{KINDS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select>
              </label>
            </li>
          ) })}
        </ul>
        {!refused && <><Controls p={p} label="Seconds since the start" />
          <button type="button" className="btn btn-line mt-4" disabled={!moving && cancelled === Infinity} onClick={() => (cancelled === Infinity ? setCancelled(p.at) : again())}>{cancelled === Infinity ? 'Cancel the rest' : 'Start again'}</button></>}
        <p className="mt-4 text-13 text-soft">A model of Gmail Studio’s rules, and nothing is sent. Emails leave {GAP} seconds apart. A wrong address fails alone, but an expired login stops the batch.</p>
      </div>
    </Frame>
  )
}
