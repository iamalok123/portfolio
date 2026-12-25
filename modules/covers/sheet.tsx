import { useId } from 'react'
import { art, type Fills } from './art'
import { covers } from '@/content/covers'
import { getPost } from '@/lib/posts'

/** For a post that has no drawing of its own yet. */
const Blank = ({ hatch, mesh }: Fills) => (
  <>
    <path d="M236 136h134l34 34v136a6 6 0 0 1-6 6H236a6 6 0 0 1-6-6V142a6 6 0 0 1 6-6z" fill="#fff" /><path d="M370 136v34h34" fill="none" /><rect x="248" y="156" width="98" height="44" rx="4" fill={hatch} />
    <path className="faded" d="M248 220h136M248 238h118M248 256h136M248 274h84" /><path className="bold" d="M424 178l24 14-50 88-26 16 2-30z" fill={mesh} /><path d="M412 199l24 14" fill="none" />
  </>
)

/** A sheet of grid paper: what it is, its name, and a line drawing. White in both themes. */
export function Sheet({ slug, className = '' }: { slug: string; className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const post = covers[slug] ? undefined : getPost(slug)
  const c = covers[slug] ?? post?.cover
  if (!c) return null
  // eslint-disable-next-line @next/next/no-img-element -- already the right size
  if (post?.cover.image) return <span className={`sheet ${className}`}><img src={post.cover.image} alt="" className="block aspect-video w-full object-cover" /></span>
  const Art = art[slug] ?? Blank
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
