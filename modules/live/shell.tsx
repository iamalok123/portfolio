import type { CSSProperties, ReactNode, Ref } from 'react'
/** The card every small component sits in. */
export const Shell = ({ box, label, pop, children }: { box?: Ref<HTMLDivElement>; label: string; pop?: string; children: ReactNode }) => (
  <div ref={box} role="group" aria-label={label} className="live p-4 text-15" style={{ '--pop': pop } as CSSProperties}>{children}</div>
)
export const Pill = ({ dot, children }: { dot?: string; children: ReactNode }) => <span className="live-pill" style={{ '--dot': dot } as CSSProperties}>{children}</span>
