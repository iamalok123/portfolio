import { ChevronDown } from 'lucide-react'
import Link from 'next/link'
import type { Role } from '@/content/work'
import { ToolRow } from './brand'

function Head({ role }: { role: Role }) {
  return (
    <span className="grid flex-1 gap-x-5 sm:grid-cols-[1fr_auto]">
      <span><span className="font-semibold">{role.org}</span>{role.current && <span className="ml-2.5 inline-flex items-center gap-1.5 rounded-md bg-live/12 px-2 py-0.5 text-13 font-medium text-live"><span className="size-1.5 rounded-full bg-live" aria-hidden="true" />Working</span>}</span>
      <span className="nums order-last text-15 text-faint sm:order-none sm:text-right">{role.dates}</span>
      <span className="text-15 text-soft">{role.title}</span>
    </span>
  )
}
const Body = ({ role }: { role: Role }) => (
  <div className="pb-5 text-15">
    <ul className="max-w-[62ch] list-disc space-y-1.5 pl-4 text-soft marker:text-faint">{role.points.map((p) => <li key={p}>{p}</li>)}</ul>
    {role.tools && <div className="mt-3"><ToolRow names={role.tools} /></div>}
    {role.href && <Link className="link mt-2 inline-block py-1" href={role.href}>See the project</Link>}
  </div>
)

/** Opens when there is something to say; otherwise a plain row. */
export function RoleRow({ role, open = false }: { role: Role; open?: boolean }) {
  if (!role.points.length) return <div className={`flex border-t border-rule py-4 ${open ? '' : 'pr-[30px]'}`}><Head role={role} /></div>
  if (open) return <div className="border-t border-rule pt-4"><div className="flex pb-3"><Head role={role} /></div><Body role={role} /></div>
  return (
    <details className="row border-t border-rule">
      <summary className="flex items-start gap-3 py-4"><Head role={role} /><ChevronDown size={18} aria-hidden="true" className="chev mt-1 shrink-0 text-faint" /></summary>
      <Body role={role} />
    </details>
  )
}
