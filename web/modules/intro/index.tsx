'use client'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { calm } from '@/lib/client'

const minute = (tell: () => void) => { const t = setInterval(tell, 10_000); return () => clearInterval(t) }
const clock = (zone: string) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: zone }).format(new Date())

/** The time where I am, so people know whether to expect a quick reply. */
export function LocalTime({ zone }: { zone: string }) {
  const now = useSyncExternalStore(minute, () => clock(zone), () => '')
  return <span className="nums">{now && `, ${now}`}</span>
}

/** One role at a time inside a selection box, as if it were being edited. */
export function Roles({ roles }: { roles: readonly string[] }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (calm()) return
    const t = setInterval(() => { if (!document.hidden) setI((n) => (n + 1) % roles.length) }, 3200)
    return () => clearInterval(t)
  }, [roles.length])
  return (
    <span className="select-box">
      <span className="sr-only">{roles.join(', ')}</span>
      <span key={i} aria-hidden="true" className="select-word">{roles[i]}</span>
      {['-top-[3px] -left-[3px]', '-top-[3px] -right-[3px]', '-bottom-[3px] -left-[3px]', '-bottom-[3px] -right-[3px]'].map((p) => <span key={p} aria-hidden="true" className={`absolute size-[6px] border border-[#3d7bff] bg-page ${p}`} />)}
    </span>
  )
}
