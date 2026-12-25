import type { LeetCode } from '@/lib/fetch-stats'
import { formatNumber } from '@/lib/format'

/** Contest rating over time. A line, its highest point, and where it stands now. */
export function RatingChart({ history }: { history: LeetCode['history'] }) {
  const W = 720
  const H = 260
  const pad = { l: 44, r: 58, t: 26, b: 30 }
  const lo = Math.floor(Math.min(...history.map((h) => h.rating)) / 100) * 100
  const hi = Math.ceil(Math.max(...history.map((h) => h.rating)) / 100) * 100
  const t0 = history[0]!.t
  const t1 = history.at(-1)!.t
  const x = (t: number) => pad.l + ((t - t0) / (t1 - t0)) * (W - pad.l - pad.r)
  const y = (r: number) => H - pad.b - ((r - lo) / (hi - lo)) * (H - pad.t - pad.b)
  const top = history.reduce((a, b) => (b.rating > a.rating ? b : a))
  const now = history.at(-1)!
  const month = (t: number) => new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(t * 1000))
  const lines = [lo, (lo + hi) / 2, hi]
  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full max-sm:min-h-44" role="img" aria-label={`Contest rating from ${history[0]!.rating} in ${month(t0)} to ${now.rating} in ${month(t1)}, with a best of ${top.rating}.`}>
        {lines.map((v) => <g key={v}><path d={`M${pad.l} ${y(v)}H${W - pad.r}`} stroke="var(--rule)" /><text className="nums" x={pad.l - 10} y={y(v) + 5} fontSize="13" textAnchor="end" fill="var(--ink-soft)">{v}</text></g>)}
        <defs><linearGradient id="rise" x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--cell-3)" stopOpacity=".28" /><stop offset="1" stopColor="var(--cell-3)" stopOpacity="0" /></linearGradient></defs>
        <path d={`M${x(t0)} ${H - pad.b}L${history.map((h) => `${x(h.t).toFixed(1)} ${y(h.rating).toFixed(1)}`).join('L')}L${x(t1)} ${H - pad.b}z`} fill="url(#rise)" />
        <path d={`M${history.map((h) => `${x(h.t).toFixed(1)} ${y(h.rating).toFixed(1)}`).join('L')}`} fill="none" stroke="var(--cell-3)" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx={x(now.t)} cy={y(now.rating)} r="5" fill="var(--cell-3)" />
        <text className="nums" x={x(now.t) + 11} y={y(now.rating) + 6} fontSize="16" fontWeight="600" fill="var(--ink)">{now.rating}</text>
        {top !== now && <><circle cx={x(top.t)} cy={y(top.rating)} r="4" fill="var(--page)" stroke="var(--ink)" strokeWidth="2" /><text className="nums" x={x(top.t)} y={y(top.rating) - 12} fontSize="13" textAnchor="middle" fill="var(--ink-soft)">Best {top.rating}</text></>}
        <text x={pad.l} y={H - 6} fontSize="13" fill="var(--ink-soft)">{month(t0)}</text><text x={W - pad.r} y={H - 6} fontSize="13" textAnchor="end" fill="var(--ink-soft)">{month(t1)}</text>
      </svg>
    </figure>
  )
}

export function Difficulty({ easy, medium, hard }: Pick<LeetCode, 'easy' | 'medium' | 'hard'>) {
  const all = easy + medium + hard
  const parts = [{ name: 'Easy', n: easy, fill: 'var(--easy)' }, { name: 'Medium', n: medium, fill: 'var(--medium)' }, { name: 'Hard', n: hard, fill: 'var(--hard)' }]
  return (
    <div>
      <div aria-hidden="true" className="flex h-4 gap-[2px] overflow-hidden rounded-full">{parts.map((p) => <span key={p.name} style={{ width: `${(p.n / all) * 100}%`, background: p.fill }} />)}</div>
      <ul className="nums mt-3 flex flex-wrap gap-x-7 gap-y-1 text-15">
        {parts.map((p) => <li key={p.name} className="flex items-center gap-2"><span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: p.fill }} /><span className="font-semibold">{p.n}</span><span className="text-soft">{p.name.toLowerCase()}</span></li>)}
      </ul>
    </div>
  )
}

export function Topics({ topics }: { topics: LeetCode['topics'] }) {
  const max = topics[0]?.solved ?? 1
  return (
    <ol className="grid gap-x-10 sm:grid-cols-2">
      {topics.slice(0, 14).map((t) => (
        <li key={t.name} className="py-2.5 text-15">
          <span className="nums flex justify-between"><span>{t.name}</span><span className="text-soft">{formatNumber(t.solved)}</span></span>
          <span aria-hidden="true" className="mt-1.5 block h-1.5 rounded-full bg-wash"><span className="block h-full rounded-full bg-[var(--cell-3)]" style={{ width: `${(t.solved / max) * 100}%` }} /></span>
        </li>
      ))}
    </ol>
  )
}
