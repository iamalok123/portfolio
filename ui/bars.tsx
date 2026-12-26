import type { WindowStep } from '@/lib/steps'

export function Bars({ a, k, step, small }: { a: number[]; k: number; step: WindowStep; small?: boolean }) {
  const top = step.queue[0]
  return (
    <div aria-hidden="true" className={`flex items-end gap-1.5 ${small ? 'h-32' : 'h-44'}`}>
      {a.map((v, i) => {
        const inside = i <= step.i && i > step.i - k
        const tone = i === top && step.i >= k - 1 ? 'bg-easy' : step.dropped.includes(i) ? 'bg-hard' : step.queue.includes(i) ? 'bg-[#3d7bff]' : 'bg-ink/15'
        return (
          <span key={i} className={`flex h-full flex-1 flex-col justify-end rounded-lg p-1 transition-colors duration-200 ${inside ? 'bg-wash' : ''}`}>
            {!small && <span className="nums mb-1 text-center text-13">{v}</span>}
            <span className={`block rounded-[5px] transition-colors duration-200 ${tone}`} style={{ height: `${v * (small ? 9.5 : 8.4)}%` }} />
          </span>
        )
      })}
    </div>
  )
}
