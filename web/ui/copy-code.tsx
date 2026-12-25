'use client'
import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

export function CopyCode() {
  const [done, setDone] = useState(false)
  return (
    <button type="button" aria-label={done ? 'Copied' : 'Copy code'} className="absolute top-1.5 right-1.5 grid size-11 place-items-center rounded-[10px] bg-page text-soft hover:text-ink"
      onClick={async (e) => {
        const code = e.currentTarget.parentElement?.querySelector('code')?.textContent ?? ''
        try { await navigator.clipboard.writeText(code); setDone(true); setTimeout(() => setDone(false), 1800) } catch { /* selecting by hand still works */ }
      }}>{done ? <Check size={16} /> : <Copy size={16} />}</button>
  )
}
