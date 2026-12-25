import { useId } from 'react'
import { art, type Fills } from './art'
import { covers } from '@/content/covers'

/** A sheet of grid paper: what it is, its name, and a line drawing. White in both themes. */
export function Sheet({ slug, className = '' }: { slug: string; className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const c = covers[slug]
  const Art = art[slug]
  if (!c || !Art) return null
  const k: Fills = { hatch: `url(#h${id})`, mesh: `url(#m${id})` }
  const long = c.name.length > 26
  return (
    <span className={`sheet ${className}`} style={{ color: c.pop }}>
      <svg viewBox="0 0 640 360" aria-hidden="true">
        <defs>
          <pattern id={`p${id}`} width="32" height="32" patternUnits="userSpaceOnUse" x="0" y="4"><path d="M32 0H0V32" fill="none" stroke="#e6e6e6" /></pattern>
          <pattern id={`h${id}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#fff" /><path d="M0 0V5" stroke="currentColor" strokeWidth="1.1" opacity=".42" /></pattern>
          <pattern id={`m${id}`} width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff" /><path d="M6 0H0V6" fill="none" stroke="currentColor" strokeWidth=".7" opacity=".34" /></pattern>
        </defs>
        <rect width="640" height="360" fill="#fff" /><rect width="640" height="360" fill={`url(#p${id})`} />
        <g className="sheet-type" textAnchor="middle" fill="#0a0a0a">
          <text x="320" y="68" fontSize="25">{c.lead}</text>
          <text x="320" y="101" fontSize={long ? 26 : 31} fontWeight="700">{c.accent ? <>{c.name.split(c.accent)[0]}<tspan fill={c.pop}>{c.accent}</tspan>{c.name.split(c.accent)[1]}</> : c.name}</text>
        </g>
        <g className="sheet-art"><Art {...k} /></g>
        <text className="sheet-type" x="618" y="340" fontSize="14" textAnchor="end" fill="#0a0a0a">@_alok_h</text>
      </svg>
    </span>
  )
}
