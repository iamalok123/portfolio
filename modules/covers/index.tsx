import type { CSSProperties, ReactNode } from 'react'

// Each cover is a small, true diagram of the project: ink on paper, one colour.
// The pulse follows the path a real request takes.
const Pulse = ({ d }: { d: string }) => <path className="pulse" d={d} pathLength={400} />
const Lines = ({ x, y, widths, gap = 16 }: { x: number; y: number; widths: number[]; gap?: number }) => (
  <>{widths.map((w, i) => <path key={i} className="thin" strokeWidth={3} d={`M${x} ${y + i * gap}h${w}`} style={{ strokeWidth: 4 }} />)}</>
)

function Zephyr() {
  return (
    <>
      <rect className="wire" x="34" y="36" width="262" height="54" rx="27" />
      <text x="58" y="71" fontSize="23">A site for my bakery</text>
      <path className="wire" d="M165 90V136" />
      <rect className="wire" x="34" y="136" width="262" height="228" rx="12" />
      <g className="code" fontSize="21">
        <text className="code" x="54" y="178">{'{"files":['}</text>
        <text className="code" x="66" y="212">{'{"path":"App",'}</text>
        <text className="code" x="66" y="246">{'"code":"<h1>'}</text>
        <text className="code" x="90" y="280">{'Fresh bre'}</text>
      </g>
      <rect x="207" y="260" width="3" height="26" fill="currentColor" />
      <text className="code pop" x="54" y="332" fontSize="30" fontWeight="600" style={{ fill: 'var(--pop)' }}>{'"}]}'}</text>
      <path className="pop-wire" d="M134 322H296" strokeDasharray="1 8" />
      <path className="wire" d="M296 250H352" />
      <rect className="wire" x="352" y="60" width="254" height="280" rx="12" />
      <path className="wire" d="M352 96H606" />
      <circle className="wire" cx="372" cy="78" r="5" /><circle className="wire" cx="390" cy="78" r="5" /><circle className="wire" cx="408" cy="78" r="5" />
      <rect className="pop" x="372" y="116" width="214" height="96" rx="6" />
      <path d="M390 146h110M390 168h72" stroke="#f6f5f1" strokeWidth="9" strokeLinecap="round" />
      <rect className="wire" x="372" y="230" width="62" height="64" rx="6" /><rect className="wire" x="448" y="230" width="62" height="64" rx="6" />
      <rect className="wire" x="524" y="230" width="62" height="64" rx="6" strokeDasharray="6 7" />
      <Lines x={376} y={316} widths={[196]} />
      <Pulse d="M165 90V250H352" />
    </>
  )
}

function StudyFlow() {
  const dots = [[258, 92], [282, 58], [306, 112], [330, 74], [356, 120], [378, 64], [404, 98], [296, 84], [346, 46], [392, 128]]
  return (
    <>
      <path className="wire" d="M58 118h78l28 28v146H58Z" /><path className="wire" d="M136 118v28h28" />
      <path className="wire" d="M46 130v174h106" opacity=".5" />
      <Lines x={74} y={170} widths={[70, 58, 70, 40, 64, 70, 30]} />
      <path className="wire" d="M164 190C205 190 200 88 240 88" /><path className="wire" d="M164 220C205 220 200 306 240 306" />
      <rect className="wire" x="240" y="32" width="182" height="112" rx="12" />
      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.5" fill="currentColor" opacity={i === 3 ? 0 : 0.45} />)}
      <circle className="pop" cx="330" cy="74" r="8" /><circle className="pop-wire" cx="330" cy="74" r="25" />
      <text x="240" y="176" fontSize="22">Meaning, 65%</text>
      <rect className="wire" x="240" y="250" width="182" height="112" rx="12" />
      <Lines x={260} y={278} widths={[140, 60, 142, 96]} gap={20} />
      <rect className="pop" x="334" y="288" width="68" height="20" rx="4" />
      <text x="240" y="236" fontSize="22">Words, 35%</text>
      <path className="wire" d="M422 88C462 88 448 190 484 190" /><path className="wire" d="M422 306C462 306 448 214 484 214" />
      <path className="wire" d="M496 138h100a12 12 0 0 1 12 12v90a12 12 0 0 1-12 12h-70l-24 24v-24h-6a12 12 0 0 1-12-12v-90a12 12 0 0 1 12-12Z" />
      <Lines x={502} y={164} widths={[86, 70]} />
      <rect className="pop" x="500" y="202" width="76" height="34" rx="17" /><text x="516" y="226" fontSize="21" fontWeight="600" style={{ fill: '#fff' }}>p. 12</text>
      <Pulse d="M164 190C205 190 200 88 240 88H422C462 88 448 190 484 190" />
    </>
  )
}

function SocialAI() {
  const nets = ['X', 'LinkedIn', 'Instagram', 'Facebook', 'YouTube']
  return (
    <>
      <rect className="wire" x="34" y="132" width="150" height="136" rx="12" />
      <rect className="wire" x="50" y="148" width="50" height="50" rx="6" /><path className="wire" d="m50 188 16-15 12 11 8-7 14 13" />
      <Lines x={114} y={160} widths={[50, 36]} /><Lines x={52} y={222} widths={[114, 82]} />
      <path className="wire" d="M184 200H238" />
      <circle className="wire" cx="276" cy="200" r="38" /><path className="wire" d="M276 176v24l16 12" />
      {nets.map((name, i) => {
        const y = 48 + i * 76
        return (
          <g key={name}>
            <path className={i === 2 ? 'pop-wire' : 'wire'} strokeDasharray={i === 2 ? '7 8' : undefined} d={`M314 200C370 200 360 ${y} 424 ${y}`} />
            <circle className={i === 2 ? 'pop' : 'wire'} cx="436" cy={y} r="12" />
            {i === 2 ? null : <path className="wire" d={`m431 ${y} 4 4 7-8`} />}
            <text x="462" y={y + 8} fontSize="23">{name}</text>
          </g>
        )
      })}
      <path d="m431 195 10 10m0-10-10 10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      <path className="pop-wire" d="M424 212C392 252 320 262 296 240" /><path className="pop-wire" d="m310 238-15 1 2 15" />
      <text x="34" y="318" fontSize="22">Try again after</text><text x="34" y="348" fontSize="22" fontWeight="600" style={{ fill: 'var(--pop)' }}>2, 4, 8 minutes</text>
      <Pulse d="M184 200H314C370 200 360 48 424 48" />
    </>
  )
}

function CareIQ() {
  const rows = [[40, 25, 15, 10, 10], [30, 25, 15, 10, 10], [15, 5, 15, 10, 10]]
  return (
    <>
      <path className="wire" d="M36 70h122l34 34v226H36Z" /><path className="wire" d="M158 70v34h34" />
      <Lines x={56} y={118} widths={[70, 112]} /><Lines x={56} y={216} widths={[112, 90, 112, 60]} />
      <rect className="pop" x="50" y="156" width="124" height="36" rx="5" opacity=".2" /><text x="60" y="182" fontSize="21" fontWeight="600">Room limit</text>
      <path className="wire" d="M192 174C226 174 216 104 252 104M192 200H252M192 226C226 226 216 296 252 296" />
      {rows.map((r, i) => {
        const y = 82 + i * 96
        const total = r.reduce((a, b) => a + b, 0)
        const max = [40, 25, 15, 10, 10]
        return (
          <g key={i}>
            <path className="wire" d={`M262 ${y + 34}V${y + 8}h14V${y - 4}h20v12h14v26Z`} /><path className="wire" d={`M286 ${y + 2}v12m-6-6h12`} />
            {r.map((v, j) => {
              const x = 326 + max.slice(0, j).reduce((a, b) => a + b, 0) * 1.96 + j * 4
              return (
                <g key={j}>
                  <rect className="thin" x={x} y={y + 6} width={(max[j] ?? 0) * 1.96} height="26" rx="4" />
                  <rect x={x} y={y + 6} width={v * 1.96} height="26" rx="4" fill={i ? 'currentColor' : 'var(--pop)'} opacity={i ? 0.78 - i * 0.22 : 1} />
                </g>
              )
            })}
            <text className="nums" x="606" y={y + 28} fontSize="26" fontWeight="600" textAnchor="end">{total}</text>
          </g>
        )
      })}
      <Pulse d="M112 174H192C226 174 216 104 252 104H550" />
    </>
  )
}

function GmailStudio() {
  return (
    <>
      <rect className="wire" x="34" y="46" width="220" height="150" rx="12" /><path className="wire" d="M34 84H254M34 122H254M34 158H254M128 46V196" />
      <text className="code" x="48" y="72" fontSize="20">name</text><text className="code" x="142" y="72" fontSize="20">role</text>
      <Lines x={50} y={104} widths={[56]} /><Lines x={144} y={104} widths={[84]} /><Lines x={50} y={141} widths={[44]} /><Lines x={144} y={141} widths={[66]} /><Lines x={50} y={178} widths={[62]} /><Lines x={144} y={178} widths={[78]} />
      <path className="wire" d="M254 122H340" />
      <rect className="wire" x="340" y="46" width="266" height="150" rx="12" />
      <text x="362" y="86" fontSize="23">Hi <tspan fontWeight="600" style={{ fill: 'var(--pop)' }}>Priya</tspan>,</text>
      <Lines x={364} y={114} widths={[214, 188, 206, 90]} gap={19} />
      <path className="wire" d="M473 196V238" />
      <path className="wire" d="M34 292H606" strokeDasharray="1 9" />
      {[34, 196, 358].map((x) => <g key={x}><rect x={x} y="262" width="86" height="60" rx="8" fill="var(--color-paper)" stroke="currentColor" strokeWidth="1.75" /><path className="wire" d={`m${x + 5} 268 38 30 38-30`} /></g>)}
      <rect className="pop" x="520" y="262" width="86" height="60" rx="8" /><path d="m525 268 38 30 38-30" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {[77, 239, 401].map((x) => <g key={x}><path className="thin" d={`M${x} 336v12h162v-12`} /><text x={x + 81} y="374" fontSize="22" textAnchor="middle">6 s</text></g>)}
      <Pulse d="M254 122H473V238M34 292H606" />
    </>
  )
}

function KiaMedia() {
  const frames = Array.from({ length: 12 }, (_, i) => ({ x: 34 + (i % 4) * 146, y: 34 + Math.floor(i / 4) * 114 }))
  const wave = (x: number, y: number, seed: number) => Array.from({ length: 14 }, (_, i) => {
    const h = 8 + Math.abs(Math.sin(i * 1.7 + seed)) * 44
    return `M${x + 18 + i * 7.6} ${y + 47 - h / 2}v${h.toFixed(1)}`
  }).join('')
  return (
    <>
      {frames.map(({ x, y }, i) => {
        const hot = i === 5
        const dark = [0, 3, 6, 9].includes(i)
        const tone = hot || dark ? '#f6f5f1' : 'currentColor'
        return (
          <g key={i}>
            <rect x={x} y={y} width="134" height="94" rx="4" fill={hot ? 'var(--pop)' : dark ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.75" />
            {i % 3 === 0 && <path d={wave(x, y, i)} stroke={tone} strokeWidth="3.4" strokeLinecap="round" />}
            {i % 3 === 1 && <g fill="none" stroke={tone} strokeWidth="1.75"><circle cx={x + 67} cy={y + 47} r="34" /><circle cx={x + 67} cy={y + 47} r="23" /><circle cx={x + 67} cy={y + 47} r="7" fill={tone} /></g>}
            {i % 3 === 2 && <path d={`M${x + 53} ${y + 27}v40l34-20Z`} fill={hot ? '#111' : tone} />}
          </g>
        )
      })}
      <path className="pop-wire" d="M172 140h150v110H172Z" style={{ strokeWidth: 5 }} transform="rotate(-1.5 247 195)" />
      <Pulse d="M172 140h150v110H172Z" />
    </>
  )
}

const covers: Record<string, { art: () => ReactNode; label: string }> = {
  zephyr: { art: Zephyr, label: 'Diagram: a prompt becomes a stream of code that stops early, the missing brackets are added, and a website preview appears.' },
  studyflow: { art: StudyFlow, label: 'Diagram: a document is searched by meaning and by words, and both feed one answer that cites page 12.' },
  'social-ai': { art: SocialAI, label: 'Diagram: one draft goes through a scheduler to five networks. Instagram fails and is tried again after 2, 4 and 8 minutes.' },
  careiq: { art: CareIQ, label: 'Diagram: a room limit in an insurance policy leads to three hospitals scoring 100, 90 and 55.' },
  'gmail-studio': { art: GmailStudio, label: 'Diagram: rows of a table fill in a personal email, and emails leave six seconds apart.' },
  'kia-media': { art: KiaMedia, label: 'A contact sheet of twelve frames showing records, sound waves and play buttons, with one picked out in amber.' },
}

export function Cover({ slug, pop, className = '' }: { slug: string; pop: string; className?: string }) {
  const cover = covers[slug]
  if (!cover) throw new Error(`No cover drawn for "${slug}"`)
  const Art = cover.art
  return (
    <span className={`cover ${className}`} style={{ '--pop': pop } as CSSProperties}>
      <svg viewBox="0 0 640 400" role="img" aria-label={cover.label}><Art /></svg>
    </span>
  )
}
