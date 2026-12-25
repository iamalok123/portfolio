import type { ReactNode } from 'react'
export const Frame = ({ label, children }: { label: string; children: ReactNode }) => (
  <div role="group" aria-label={label} className="rounded-[14px] border border-rule p-5 sm:p-7">{children}</div>
)
