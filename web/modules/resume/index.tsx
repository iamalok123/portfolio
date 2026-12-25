'use client'
import { Download, Printer } from 'lucide-react'
import { useEffect, useState } from 'react'

/** Jump to a section, download or print. It stays in reach while you read. */
export function ResumeBar({ parts }: { parts: { id: string; label: string }[] }) {
  const [here, setHere] = useState(parts[0]?.id)
  useEffect(() => {
    const read = () => {
      const passed = parts.filter((p) => (document.getElementById(p.id)?.getBoundingClientRect().top ?? Infinity) < 190)
      const bottom = innerHeight + scrollY > document.documentElement.scrollHeight - 4
      setHere((bottom ? parts.at(-1) : passed.at(-1) ?? parts[0])?.id)
    }
    read()
    addEventListener('scroll', read, { passive: true })
    return () => removeEventListener('scroll', read)
  }, [parts])
  return (
    <div className="no-print sticky top-3 z-30 mb-5">
      <div className="glass flex items-center gap-1 rounded-full p-1.5">
        <nav aria-label="Résumé sections" className="flex min-w-0 flex-1 gap-0.5 overflow-x-auto rounded-full [scrollbar-width:none]">
          {parts.map((p) => <a key={p.id} href={`#${p.id}`} aria-current={here === p.id ? 'location' : undefined} className={`inline-flex min-h-10 shrink-0 items-center rounded-full px-3.5 text-15 transition-colors ${here === p.id ? 'bg-ink/10 font-medium' : 'text-soft hover:text-ink'}`}>{p.label}</a>)}
        </nav>
        <button type="button" onClick={() => print()} aria-label="Print" title="Print" className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-wash max-sm:hidden"><Printer size={17} /></button>
        <a href="/alok-hotta-resume.pdf" download className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-ink px-4 text-15 font-medium text-page"><Download size={16} aria-hidden="true" />PDF</a>
      </div>
    </div>
  )
}
