import type { CSSProperties } from 'react'

/** A number whose digits roll to their new value, like a counter. Read aloud as a plain number. */
export function Roll({ value, className = '' }: { value: number; className?: string }) {
  const text = new Intl.NumberFormat('en').format(value)
  return (
    <span className={`roll nums ${className}`}>
      <span className="sr-only">{text}</span>
      {[...text].map((c, i) => {
        const place = text.length - i
        return c >= '0' && c <= '9'
          ? <span key={place} aria-hidden="true" className="roll-digit" style={{ '--n': c } as CSSProperties}><span>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <span key={n}>{n}</span>)}</span></span>
          : <span key={`${place}-`} aria-hidden="true">{c}</span>
      })}
    </span>
  )
}
