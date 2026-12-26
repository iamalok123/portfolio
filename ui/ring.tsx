import type { ReactNode } from 'react'

/** A circle that fills as something gets done, with room for an icon in the middle. */
export const Ring = ({ part, size = 40, children }: { part: number; size?: number; children?: ReactNode }) => (
  <span className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
    <svg viewBox="0 0 40 40" aria-hidden="true" className="absolute inset-0 -rotate-90">
      <circle cx="20" cy="20" r="18" fill="none" stroke="var(--rule)" strokeWidth="2.5" />
      <circle cx="20" cy="20" r="18" fill="none" stroke="var(--pop, var(--ink))" strokeWidth="2.5" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset={100 - Math.max(0, Math.min(1, part)) * 100} opacity={part > 0 ? 1 : 0} className="transition-[stroke-dashoffset] duration-300 ease-out" />
    </svg>
    {children}
  </span>
)
