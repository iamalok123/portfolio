import { ArrowRight, type LucideIcon } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

type Props = { title: string; icon?: LucideIcon; more?: { href: string; label: string }; children: ReactNode; className?: string; id?: string }
export function Section({ title, icon: Icon, more, children, className = '', id }: Props) {
  return (
    <section id={id} className={`mt-14 sm:mt-20 ${className}`}>
      <h2 className="display mb-5 flex items-center gap-2.5 text-28">{Icon && <Icon size={21} strokeWidth={1.7} aria-hidden="true" className="shrink-0 text-soft" />}{title}</h2>
      {children}
      {more && <p className="mt-6 text-center"><Link href={more.href} className="btn btn-line group">{more.label}<ArrowRight size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" /></Link></p>}
    </section>
  )
}

export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="pt-14 pb-10 sm:pt-20">
      <h1 className="display text-40 sm:text-[3.25rem] sm:leading-none">{title}</h1>
      {children && <div className="mt-3 max-w-[56ch] text-20 text-soft">{children}</div>}
    </header>
  )
}
