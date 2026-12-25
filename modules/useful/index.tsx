'use client'
import { Check, ThumbsUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { formatNumber } from '@/lib/format'

/** One tap to say a post helped. Hidden until, and unless, a count arrives. */
export function Useful({ slug }: { slug: string }) {
  const [count, setCount] = useState<number | null>(null)
  const [mine, setMine] = useState(false)
  const key = `useful:${slug}`
  useEffect(() => {
    let gone = false
    fetch(`/api/useful/${slug}`).then((r) => r.json()).then((d: { useful: number | null }) => {
      if (gone) return
      let said = false
      try { said = Boolean(localStorage.getItem(`useful:${slug}`)) } catch { /* private mode */ }
      setMine(said)
      setCount(said && d.useful !== null ? Math.max(1, d.useful) : d.useful)
    }).catch(() => {})
    return () => { gone = true }
  }, [slug])
  if (count === null) return null
  const tap = async () => {
    setMine(true)
    setCount(count + 1)
    try {
      const d = (await (await fetch(`/api/useful/${slug}`, { method: 'POST' })).json()) as { useful: number | null }
      if (d.useful === null) throw new Error('not counted')
      setCount(Math.max(1, d.useful))
      try { localStorage.setItem(key, '1') } catch { /* counted, only not remembered */ }
    } catch { setMine(false); setCount(count) }
  }
  return (
    <div className="mt-12 flex flex-wrap items-center gap-4 border-y border-rule py-5">
      <p className="flex-1 font-semibold" role="status">{mine ? 'Thank you. Good to know.' : 'Did this help?'}</p>
      <button type="button" onClick={tap} disabled={mine} className={`chip ${mine ? 'chip-on' : ''}`}>
        {mine ? <Check size={15} aria-hidden="true" /> : <ThumbsUp size={15} aria-hidden="true" />}Useful{count > 0 && <span className="chip-count nums" aria-label={`${count} people said so`}>{formatNumber(count)}</span>}
      </button>
    </div>
  )
}
