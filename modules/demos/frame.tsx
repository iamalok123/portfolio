import type { ReactNode } from 'react'
/** A card on a soft stage, the same setting as the small ones in the gallery. */
export const Frame = ({ label, children }: { label: string; children: ReactNode }) => (
  <div role="group" aria-label={label} className="bench"><div className="live p-5 sm:p-7">{children}</div></div>
)
