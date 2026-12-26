'use client'
import { useState, type CSSProperties } from 'react'
import { careScore, type CareInput } from '@/lib/care-score'
import { Toggle } from '@/ui/glass-controls'
import { Ring } from '@/ui/ring'
import { Roll } from '@/ui/roll'
import { Frame } from './frame'

const NETWORK: { value: CareInput['network']; label: string }[] = [
  { value: 'cashless', label: 'In network, cashless' }, { value: 'reimbursement', label: 'In network, pay first' },
  { value: 'unknown', label: 'Not known' }, { value: 'outside', label: 'Outside the network' },
]
const CHECKS: { key: 'roomFits' | 'costFits' | 'departments' | 'critical'; label: string }[] = [
  { key: 'roomFits', label: 'Room is within the policy limit' }, { key: 'costFits', label: 'Cost is within the remaining cover' },
  { key: 'departments', label: 'Departments are listed' }, { key: 'critical', label: 'Has intensive care or emergency' },
]

export function ScoringDemo({ pop }: { pop: string }) {
  const [input, setInput] = useState<CareInput>({ network: 'cashless', roomFits: false, costFits: true, departments: true, critical: true })
  const parts = careScore(input)
  const total = parts.reduce((sum, p) => sum + p.points, 0)
  return (
    <Frame label="Demo: scoring a hospital">
      <div className="grid gap-7 sm:grid-cols-2" style={{ '--pop': pop } as CSSProperties}>
        <div className="space-y-1">
          <label htmlFor="network" className="text-15 font-medium">Insurance network</label>
          <select id="network" value={input.network} onChange={(e) => setInput({ ...input, network: e.target.value as CareInput['network'] })} className="mb-3 block h-11 w-full rounded-xl bg-page px-3 text-15 shadow-[inset_0_0_0_1px_var(--ink-faint)]">
            {NETWORK.map((n) => <option key={n.value} value={n.value}>{n.label}</option>)}
          </select>
          {CHECKS.map((c) => (
            <Toggle key={c.key} label={c.label} checked={input[c.key]} onChange={(on) => setInput({ ...input, [c.key]: on })} />
          ))}
        </div>
        <div>
          <div className="flex items-center gap-4"><Ring part={total / 100} size={64}><span aria-hidden="true" className="nums text-15 font-semibold">{total}</span></Ring><p className="display text-40" role="status"><Roll value={total} /><span className="text-20 text-soft"> of 100</span></p></div>
          <ul className="mt-3 space-y-3">
            {parts.map((p) => (
              <li key={p.label} className="text-13">
                <span className="nums flex justify-between"><span>{p.label}</span><span className="text-soft">{p.points} of {p.max}</span></span>
                <span aria-hidden="true" className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-wash"><span className="block h-full rounded-full bg-[var(--pop)] transition-[width] duration-300 ease-out" style={{ width: `${(p.points / p.max) * 100}%` }} /></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-5 text-13 text-soft">These are the same points CareIQ uses. Try setting the network to “Not known”.</p>
    </Frame>
  )
}
