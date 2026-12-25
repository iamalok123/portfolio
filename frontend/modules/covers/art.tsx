import type { ReactNode } from 'react'

// Line drawings for the covers, on a 640 by 360 sheet. Each one draws inside
// roughly x 130 to 510 and y 125 to 335, under the title. Colour comes from the sheet.
export type Fills = { hatch: string; mesh: string }
type Art = (k: Fills) => ReactNode

const R = ({ x, y, w, h, r = 6, f = '#fff' }: { x: number; y: number; w: number; h: number; r?: number; f?: string }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={f} />
const C = ({ x, y, r, f = '#fff' }: { x: number; y: number; r: number; f?: string }) => <circle cx={x} cy={y} r={r} fill={f} />
const L = ({ d, f = 'none', b }: { d: string; f?: string; b?: boolean }) => <path d={d} fill={f} className={b ? 'bold' : undefined} />
/** A dashed path. The dashes travel when the cover is hovered. */
const Dash = ({ d }: { d: string }) => <path d={d} fill="none" className="dash" />
const T = ({ x, y, s = 13, a = 'middle', children }: { x: number; y: number; s?: number; a?: 'start' | 'middle' | 'end'; children: string }) => <text x={x} y={y} fontSize={s} textAnchor={a} className="sheet-label">{children}</text>
const Plus = ({ x, y }: { x: number; y: number }) => <path d={`M${x - 4} ${y}h8M${x} ${y - 4}v8`} />
const Rows = ({ x, y, w, gap = 11 }: { x: number; y: number; w: number[]; gap?: number }) => <path className="faded" d={w.map((n, i) => `M${x} ${y + i * gap}h${n}`).join('')} />
const Win = ({ x, y, w, h, f }: { x: number; y: number; w: number; h: number; f?: string }) => (
  <><R x={x} y={y} w={w} h={h} r={7} f={f} /><L d={`M${x} ${y + 16}h${w}`} /><C x={x + 10} y={y + 8} r={2.4} /><C x={x + 19} y={y + 8} r={2.4} /><C x={x + 28} y={y + 8} r={2.4} /></>
)
const Globe = ({ x, y, r, f }: { x: number; y: number; r: number; f?: string }) => (
  <><C x={x} y={y} r={r} f={f} /><ellipse cx={x} cy={y} rx={r * 0.42} ry={r} fill="none" /><path d={`M${x - r} ${y}h${r * 2}`} fill="none" /></>
)
const Page = ({ x, y, w, h, f }: { x: number; y: number; w: number; h: number; f?: string }) => (
  <><path d={`M${x} ${y + 5}a5 5 0 0 1 5-5h${w - 21}l16 16v${h - 21}a5 5 0 0 1-5 5h${10 - w}a5 5 0 0 1-5-5z`} fill={f ?? '#fff'} /><path d={`M${x + w - 16} ${y}v16h16`} fill="none" /></>
)
const Lens = ({ x, y, r, f = '#fff' }: { x: number; y: number; r: number; f?: string }) => <><C x={x} y={y} r={r} f={f} /><path className="bold" d={`M${x + r * 0.72} ${y + r * 0.72}l${r * 0.85} ${r * 0.85}`} /></>
const Clock = ({ x, y, r, f, h = 'M0 0', t = '' }: { x: number; y: number; r: number; f?: string; h?: string; t?: string }) => (
  <><C x={x} y={y} r={r} f={f} />{[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a} ${x} ${y})`} d={`M${x} ${y - r + 3}v5`} />)}<path className="bold" transform={`translate(${x} ${y})`} d={`${h}${t}`} fill="none" /></>
)
const Tick = ({ x, y }: { x: number; y: number }) => <path className="bold" d={`M${x - 5} ${y}l4 4 7-8`} fill="none" />
const Cross = ({ x, y }: { x: number; y: number }) => <path className="bold" d={`M${x - 5} ${y - 5}l10 10m0-10l-10 10`} />
const Drum = ({ x, y, w, h, f }: { x: number; y: number; w: number; h: number; f?: string }) => (
  <><path d={`M${x} ${y}v${h}a${w / 2} 10 0 0 0 ${w} 0v${-h}`} fill={f ?? '#fff'} /><ellipse cx={x + w / 2} cy={y} rx={w / 2} ry={10} fill="#fff" />{[1, 2].map((i) => <path key={i} d={`M${x} ${y + (h * i) / 3}a${w / 2} 10 0 0 0 ${w} 0`} fill="none" />)}</>
)
const Talk = ({ x, y, w, h, f, right }: { x: number; y: number; w: number; h: number; f?: string; right?: boolean }) => (
  <path d={`M${x + 9} ${y}h${w - 18}a9 9 0 0 1 9 9v${h - 18}a9 9 0 0 1-9 9${right ? `h-6v14l-14-14h${38 - w}` : `h${38 - w}l-14 14v-14h-6`}a9 9 0 0 1-9-9v${18 - h}a9 9 0 0 1 9-9z`} fill={f ?? '#fff'} />
)
const Mail = ({ x, y, w, h, f }: { x: number; y: number; w: number; h: number; f?: string }) => <><R x={x} y={y} w={w} h={h} r={5} f={f} /><path d={`M${x + 2} ${y + 4}l${w / 2 - 2} ${h * 0.5} ${w / 2 - 2}-${h * 0.5}`} fill="none" /></>
const Queen = ({ x, y }: { x: number; y: number }) => <path className="bold" d={`M${x - 9} ${y + 8}h18l3-16-7 7-5-11-5 11-7-7z`} fill="#fff" />

export const art: Record<string, Art> = {
  zephyr: ({ hatch, mesh }) => (
    <>
      <R x={146} y={140} w={134} h={36} r={18} /><T x={213} y={163}>a site for my bakery</T>
      <Dash d="M213 176v30" /><L d="M213 206l-34 0v96l8 8 9-8 9 8 9-8 9 8 9-8 8 8v-104z" f="#fff" /><Rows x={191} y={222} w={[36, 24, 32, 18]} /><T x={201} y={284} s={16}>{'{ }'}</T>
      <Dash d="M242 256h52" />
      <Win x={296} y={136} w={194} h={180} /><R x={310} y={164} w={166} h={62} r={4} f={hatch} /><L d="M326 186h58M326 200h36" b />
      <R x={310} y={238} w={48} h={62} r={4} f={mesh} /><R x={369} y={238} w={48} h={62} r={4} f={mesh} /><R x={428} y={238} w={48} h={62} r={4} />
      <L d="M446 262l24 24M446 262l3 26 7-8 11-3z" f="#fff" b /><Plus x={136} y={222} /><Plus x={508} y={150} /><Plus x={150} y={306} />
    </>
  ),
  studyflow: ({ hatch, mesh }) => (
    <>
      <L d="M206 300c30-14 76-14 108 4 32-18 78-18 108-4V178c-30-14-76-14-108 4-32-18-78-18-108-4z" f="#fff" /><L d="M314 182v122" />
      <Rows x={224} y={204} w={[70, 58, 70, 44, 62]} gap={16} /><R x={334} y={196} w={68} h={34} r={3} f={hatch} /><Rows x={334} y={246} w={[68, 50, 60]} gap={14} />
      <Lens x={372} y={222} r={33} f={mesh} /><T x={372} y={227} s={14}>p. 12</T>
      <C x={166} y={172} r={16} f={mesh} /><C x={146} y={222} r={9} /><C x={178} y={258} r={11} f={hatch} /><L d="M160 187l-9 27M154 227l15 24" /><Dash d="M182 176l40 6" />
      <Talk x={426} y={140} w={76} h={42} right /><T x={464} y={166}>why?</T><Plus x={478} y={214} /><Plus x={196} y={146} />
    </>
  ),
  'social-ai': ({ hatch, mesh }) => (
    <>
      <R x={150} y={156} w={118} h={132} r={8} /><R x={162} y={168} w={94} h={58} r={4} f={hatch} /><L d="M170 218l20-22 16 14 14-18 26 26" /><Rows x={162} y={242} w={[94, 70, 82]} gap={13} />
      <Dash d="M268 222h38" /><Clock x={332} y={222} r={27} f="#fff" h="M0 -14V0" t="L9 7" />
      <Dash d="M359 214C392 208 384 150 420 148" /><Dash d="M359 218C390 214 392 186 420 184" /><Dash d="M359 222h61" /><Dash d="M359 226C390 230 392 258 420 260" /><Dash d="M359 230C392 238 384 294 420 296" />
      {[148, 184, 222, 260, 296].map((y, i) => <g key={y}>{i === 2 ? <><C x={436} y={y} r={14} f={mesh} /><Cross x={436} y={y} /></> : <><C x={436} y={y} r={14} /><Tick x={436} y={y} /></>}</g>)}
      <L d="M454 216c26-4 30 22 8 24M467 246l-8-6 7-7" b /><T x={490} y={262} s={12}>2, 4, 8</T><Plus x={300} y={156} /><Plus x={300} y={296} />
    </>
  ),
  careiq: ({ hatch, mesh }) => (
    <>
      <R x={154} y={182} w={52} h={122} r={3} f={mesh} /><R x={206} y={146} w={84} h={158} r={4} /><L d="M248 160v26M235 173h26" b />
      {[0, 1, 2].map((i) => [218, 240, 262].map((x) => <R key={`${x}${i}`} x={x} y={200 + i * 24} w={14} h={13} r={2} f={hatch} />))}<R x={238} y={276} w={20} h={28} r={2} /><L d="M140 304h166" />
      <L d="M332 160c14 0 26-5 34-14 8 9 20 14 34 14v34c0 26-16 40-34 48-18-8-34-22-34-48z" f={hatch} /><C x={366} y={190} r={16} /><Tick x={366} y={190} />
      <Page x={414} y={156} w={86} h={112} /><Rows x={426} y={184} w={[44, 58]} /><R x={426} y={210} w={60} h={8} r={4} f={hatch} /><R x={426} y={226} w={42} h={8} r={4} f={hatch} /><R x={426} y={242} w={52} h={8} r={4} f={hatch} />
      <Dash d="M290 230C312 262 352 276 414 256" /><T x={352} y={292}>100 / 100</T><Plus x={320} y={140} /><Plus x={486} y={296} />
    </>
  ),
  'gmail-studio': ({ hatch, mesh }) => (
    <>
      <R x={148} y={150} w={98} h={120} r={6} /><L d="M148 176h98M148 200h98M148 224h98M148 248h98M182 150v120" /><R x={148} y={150} w={98} h={26} r={6} f={hatch} />
      <Dash d="M246 212h34" /><Mail x={300} y={158} w={112} h={76} f={mesh} /><Mail x={290} y={174} w={112} h={76} f={hatch} /><Mail x={280} y={190} w={112} h={76} />
      <Dash d="M392 226c26-2 34-24 52-38" /><L d="M438 196l62-34-22 60-14-20z" f="#fff" b /><L d="M464 202l36-40" />
      <Clock x={446} y={266} r={24} h="M0 -13V0" t="L8 4" /><T x={446} y={308}>6 seconds</T><T x={336} y={292}>one at a time</T><Plus x={264} y={150} /><Plus x={156} y={296} />
    </>
  ),
  'kia-media': ({ hatch, mesh }) => (
    <>
      <R x={270} y={132} w={100} h={184} r={14} /><L d="M306 142h28" b /><R x={280} y={154} w={80} h={78} r={5} f={hatch} /><L d="M312 212v-34l24-6v34" b /><C x={307} y={212} r={6} /><C x={331} y={206} r={6} />
      <Rows x={282} y={248} w={[60, 42]} /><R x={282} y={276} w={76} h={24} r={12} f={mesh} />
      {[18, 38, 26, 58, 34, 70, 30, 48, 20].map((h, i) => <R key={i} x={150 + i * 12} y={224 - h / 2} w={6} h={h} r={3} f={i % 2 ? hatch : '#fff'} />)}
      <Talk x={398} y={156} w={92} h={44} /><Rows x={412} y={172} w={[62, 40]} /><Talk x={412} y={226} w={82} h={40} f={hatch} right /><L d="M438 247a16 13 0 0 1 28 0" /><Plus x={166} y={156} /><Plus x={486} y={300} /><Plus x={214} y={292} />
    </>
  ),
  'social-ai-next': ({ hatch, mesh }) => (
    <>
      {[0, 1, 2].map((i) => <g key={i}><R x={152 + i * 10} y={176 + i * 14} w={92} h={64} r={6} f={i === 2 ? '#fff' : hatch} /></g>)}<Rows x={184} y={222} w={[60, 44, 52]} /><Dash d="M264 232h36" />
      <C x={332} y={230} r={32} f={mesh} /><L d="M316 220a18 18 0 0 1 32 4m0-12v12h-12M348 242a18 18 0 0 1-32-4m0 12v-12h12" b /><Dash d="M364 230h34" /><Drum x={402} y={178} w={82} h={100} f={hatch} /><T x={332} y={284}>durable</T><Plus x={300} y={160} /><Plus x={168} y={296} />
    </>
  ),
  'dev-events': ({ hatch, mesh }) => (
    <>
      <R x={188} y={150} w={166} h={156} r={9} /><R x={188} y={150} w={166} h={32} r={9} f={hatch} /><L d="M222 140v20M320 140v20" b />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <R key={`${r}${c}`} x={202 + c * 36} y={196 + r * 34} w={26} h={24} r={4} f={r === 1 && c === 2 ? hatch : r + c === 3 ? mesh : '#fff'} />))}
      <L d="M426 296c-30-38-44-58-44-80a44 44 0 0 1 88 0c0 22-14 42-44 80z" f={mesh} b /><C x={426} y={216} r={17} /><T x={426} y={221}>{'</>'}</T><Dash d="M354 262c24 26 44 34 66 34" /><Plus x={166} y={168} /><Plus x={490} y={150} />
    </>
  ),
  bytechat: ({ hatch, mesh }) => (
    <>
      <Talk x={158} y={148} w={186} h={74} f={hatch} /><R x={176} y={166} w={118} h={12} r={6} /><R x={176} y={188} w={82} h={12} r={6} /><Talk x={294} y={234} w={190} h={64} f={mesh} right />
      {[356, 389, 422].map((x) => <C key={x} x={x} y={266} r={8} />)}<C x={384} y={172} r={18} /><L d="M372 187a13 11 0 0 1 24 0" /><C x={384} y={168} r={6} /><circle cx="398" cy="158" r="5" fill="currentColor" /><C x={246} y={282} r={18} /><L d="M234 297a13 11 0 0 1 24 0" /><C x={246} y={278} r={6} /><Dash d="M408 176c30 4 46 22 50 52" /><Plus x={452} y={156} /><Plus x={176} y={278} />
    </>
  ),
  'expense-tracker': ({ hatch, mesh }) => (
    <>
      <C x={238} y={226} r={70} /><L d="M238 226V156a70 70 0 0 1 66 94z" f={hatch} /><L d="M238 226l66 24a70 70 0 0 1-104 34z" f={mesh} /><C x={238} y={226} r={28} /><T x={238} y={232} s={18}>₹</T>
      <L d="M342 302V160M342 302h152" />{[54, 88, 40, 112, 72].map((h, i) => <R key={i} x={356 + i * 27} y={302 - h} w={18} h={h} r={3} f={i === 3 ? hatch : mesh} />)}<Dash d="M364 236l27-34 27 44 27-70 27 40" /><Plus x={160} y={156} /><Plus x={318} y={150} />
    </>
  ),
  'n-queen': ({ hatch }) => (
    <>
      {Array.from({ length: 36 }, (_, i) => { const r = Math.floor(i / 6); const c = i % 6; return <R key={i} x={230 + c * 30} y={134 + r * 30} w={30} h={30} r={0} f={(r + c) % 2 ? hatch : '#fff'} /> })}
      {[1, 3, 5, 0, 2, 4].map((c, r) => <Queen key={r} x={245 + c * 30} y={150 + r * 30} />)}<Dash d="M216 160c-40 6-48 58-14 78" /><L d="M198 228l5 11-12 1" /><T x={160} y={204}>back up</T><Plus x={446} y={150} /><T x={458} y={236}>6 × 6</T><Plus x={458} y={296} />
    </>
  ),
  'when-the-model-stops-mid-sentence': ({ hatch, mesh }) => (
    <>
      <L d="M168 142h126v74l-10 9-11-9-10 9-11-9-10 9-11-9-10 9-11-9-10 9-11-9-10 9-11-9z" f="#fff" /><T x={184} y={166} a="start">{'{ "files": ['}</T><T x={184} y={186} a="start">{'"code": "<h1'}</T><Rows x={184} y={202} w={[54]} />
      <Dash d="M178 238l106 0M178 252h84" /><R x={208} y={222} w={46} h={18} r={9} f={hatch} /><L d="M222 227v8M231 227v8M240 227v8" />
      <Dash d="M304 214h40" /><Page x={352} y={142} w={128} h={158} /><T x={366} y={172} a="start">{'{ "files": ['}</T><Rows x={366} y={188} w={[84, 62, 90, 48]} gap={14} /><R x={366} y={246} w={72} h={34} r={6} f={mesh} /><T x={402} y={269} s={18}>{'"}]}'}</T><C x={474} y={294} r={17} f={hatch} /><Tick x={474} y={294} /><Plus x={150} y={286} /><Plus x={326} y={150} /><Plus x={300} y={292} />
    </>
  ),
  'searching-a-pdf-two-ways': ({ hatch, mesh }) => (
    <>
      <Lens x={206} y={176} r={32} f={mesh} />{[[196, 168], [212, 164], [204, 182], [218, 180]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.4" fill="currentColor" />)}<T x={146} y={150}>meaning</T>
      <Lens x={206} y={274} r={32} f={hatch} /><T x={206} y={280} s={15}>SM-2</T><T x={148} y={312}>words</T>
      <Dash d="M262 182c30 4 34 30 56 36" /><Dash d="M262 272c30-4 34-24 56-32" /><C x={334} y={228} r={18} /><L d="M325 228h18M334 219v18" b /><Dash d="M352 228h26" />
      <Page x={382} y={144} w={112} h={164} /><R x={394} y={174} w={86} h={24} r={4} f={hatch} /><T x={437} y={190} s={12}>p. 12</T><R x={394} y={206} w={86} h={20} r={4} f={mesh} /><Rows x={396} y={244} w={[76, 60, 70, 40]} gap={14} /><Plus x={298} y={152} /><Plus x={290} y={306} />
    </>
  ),
  'nobody-is-watching-at-2-am': ({ hatch, mesh }) => (
    <>
      <L d="M206 142a52 52 0 1 0 44 76 42 42 0 0 1-44-76z" f={hatch} /><Plus x={262} y={156} /><Plus x={148} y={262} /><T x={252} y={186} s={18}>z</T><T x={268} y={170} s={13}>z</T>
      <R x={292} y={150} w={92} h={46} r={6} /><R x={292} y={202} w={92} h={46} r={6} f={mesh} /><R x={292} y={254} w={92} h={46} r={6} />{[173, 225, 277].map((y) => <g key={y}><circle cx="308" cy={y} r="4.5" fill="currentColor" /><Rows x={322} y={y} w={[48]} /></g>)}
      <Dash d="M384 224h28" /><Clock x={444} y={224} r={36} h="M0 -22V0" t="L15 -9" /><T x={444} y={284} s={16}>02:00</T><Dash d="M232 252c10 26 32 32 58 28" /><Plus x={492} y={160} />
    </>
  ),
  'never-let-the-model-do-the-money-math': ({ hatch, mesh }) => (
    <>
      <R x={180} y={176} w={88} h={88} r={10} f={mesh} /><R x={200} y={196} w={48} h={48} r={6} /><T x={224} y={226} s={16}>AI</T>{[196, 216, 236, 252].map((p) => <path key={p} d={`M${p} 176v-14M${p} 264v14M180 ${p - 14}h-14M268 ${p - 14}h14`} />)}
      <C x={272} y={278} r={18} /><Cross x={272} y={278} /><Dash d="M294 220h44" />
      <R x={350} y={138} w={112} h={170} r={10} /><R x={362} y={150} w={88} h={32} r={4} f={hatch} /><T x={442} y={172} s={17} a="end">₹ 40</T>{[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <R key={`${r}${c}`} x={362 + c * 31} y={192 + r * 27} w={26} h={21} r={4} f={c === 2 ? hatch : '#fff'} />))}
      <C x={468} y={302} r={18} /><Tick x={468} y={302} /><Plus x={318} y={150} /><Plus x={496} y={168} /><Plus x={318} y={296} />
    </>
  ),
  'one-thousand-problems-later': ({ hatch, mesh }) => (
    <>
      <L d="M136 308l78-92 34 34 66-94 40 52 28-26 122 126z" f="#fff" /><L d="M314 156l-34 48 18 14 14-16 16 20 18-24z" f={hatch} /><L d="M214 216l-26 31 16 8 14-10 14 12 16-7z" f={mesh} />
      <L d="M314 156v-34" b /><L d="M314 122l34 10-34 12z" f={hatch} b /><Dash d="M160 306c40-14 44-40 74-42s38 14 56-14 16-44 22-62" />
      <C x={430} y={164} r={15} /><C x={404} y={204} r={12} f={mesh} /><C x={456} y={204} r={12} f={hatch} /><L d="M421 176l-10 18M439 176l10 18" /><Plus x={168} y={166} /><Plus x={492} y={232} /><Plus x={246} y={150} />
    </>
  ),
  'attention-is-all-you-need-explained': ({ hatch, mesh }) => (
    <>
      {['the', 'cat', 'sat', 'because', 'it', 'was'].map((w, i) => { const x = [150, 206, 262, 318, 402, 452][i] ?? 0; const width = w === 'because' ? 76 : 44; return <g key={w}><R x={x} y={244} w={width} h={32} r={6} f={w === 'it' ? hatch : w === 'cat' ? mesh : '#fff'} /><T x={x + width / 2} y={265} s={14}>{w}</T></g> })}
      <L d="M424 244C420 128 232 128 228 244" b /><L d="M424 244c-8-60-130-66-140 0" /><L d="M424 244c-6-34-58-38-68 0" /><Dash d="M424 244c4-30 42-32 50 0" /><Dash d="M424 244C400 110 186 116 172 244" />
      <Rows x={172} y={300} w={[300]} /><circle cx="424" cy="300" r="5" fill="currentColor" /><Plus x={150} y={166} /><Plus x={492} y={156} />
    </>
  ),
  'ai-2027-when-fiction-starts-becoming-reality': ({ hatch, mesh }) => (
    <>
      <L d="M296 316c4-40 0-62-22-80s-66-24-114-30l4-28c60 8 112 16 142 42 10 8 14 8 24 0 30-26 82-34 142-42l4 28c-48 6-92 12-114 30s-26 40-22 80z" f="#fff" /><Dash d="M318 312v-46c0-30-60-54-140-70M318 266c0-30 60-54 140-70" />
      <L d="M318 214v-78" b /><L d="M318 140h64l12 11-12 11h-64z" f={hatch} /><T x={352} y={156}>slow</T><L d="M318 170h-58l-12 11 12 11h58z" f={mesh} /><T x={286} y={186}>race</T>
      <Globe x={180} y={156} r={22} f={mesh} /><Globe x={466} y={156} r={22} f={hatch} /><Plus x={192} y={272} /><Plus x={446} y={272} /><Plus x={476} y={304} />
    </>
  ),
  'leetcode-without-burning-out': ({ hatch, mesh }) => (
    <>
      <L d="M222 300c-36-4-56-28-56-58 0-24 14-38 24-54 4 12 10 18 18 20-2-28 8-48 28-62 0 24 10 36 22 48s22 28 22 48c0 30-22 54-58 58z" f={hatch} b /><L d="M222 300c-16-4-26-16-26-32 0-18 14-26 24-42 12 14 28 26 28 44 0 16-10 27-26 30z" f="#fff" />
      <Dash d="M292 232h34" /><C x={410} y={156} r={16} /><C x={372} y={210} r={15} f={mesh} /><C x={448} y={210} r={15} f={hatch} /><C x={350} y={264} r={13} /><C x={394} y={264} r={13} /><C x={470} y={264} r={13} f={mesh} /><L d="M401 170l-20 27M419 170l20 27M366 224l-11 28M379 224l10 28M454 224l11 28" /><Tick x={410} y={156} /><Rows x={340} y={300} w={[140]} /><Plus x={300} y={156} /><Plus x={152} y={166} />
    </>
  ),
  'mern-portfolio-like-a-product': ({ hatch, mesh }) => (
    <>
      <L d="M200 214l120-40 120 40v68l-120 40-120-40z" f="#fff" b /><L d="M200 214l120 40 120-40M320 254v68" /><L d="M200 214l120 40v68l-120-40z" f={hatch} /><L d="M320 254l120-40v68l-120 40z" f={mesh} />
      <Win x={248} y={132} w={144} h={86} /><R x={260} y={158} w={52} h={46} r={4} f={hatch} /><Rows x={324} y={166} w={[54, 40, 48]} gap={14} /><L d="M200 214l-26-18 96-34M440 214l26-18-60-22" /><Plus x={164} y={150} /><Plus x={482} y={150} /><Plus x={170} y={292} /><Plus x={474} y={292} />
    </>
  ),
  'preparing-for-open-source-programs': ({ hatch, mesh }) => (
    <>
      {[0, 1, 2, 3].map((i) => <R key={i} x={160 + i * 68} y={278 - i * 32} w={68} h={34 + i * 32} r={0} f={i % 2 ? hatch : mesh} />)}{['read', 'fix', 'ask', 'apply'].map((w, i) => <T key={w} x={194 + i * 68} y={269 - i * 32}>{w}</T>)}
      <L d="M464 312V142" b /><L d="M464 142h46l-12 14 12 14h-46z" f={hatch} b /><Globe x={208} y={174} r={30} f={mesh} /><Dash d="M240 170c40-10 80-14 112-10" /><Plus x={150} y={222} /><Plus x={420} y={140} /><Plus x={318} y={136} />
    </>
  ),
  'backend-first-content-architecture': ({ hatch, mesh }) => (
    <>
      <Drum x={272} y={148} w={96} h={72} f={hatch} /><Dash d="M320 232v20" /><Dash d="M320 252H200v12M320 252h120v12M320 252v12" />
      <Win x={152} y={266} w={96} h={54} /><Rows x={164} y={294} w={[60, 40]} /><Win x={272} y={266} w={96} h={54} /><R x={284} y={290} w={72} h={20} r={3} f={mesh} /><Win x={392} y={266} w={96} h={54} /><Rows x={404} y={294} w={[44, 66]} />
      <Cross x={200} y={182} /><Page x={180} y={148} w={42} h={52} /><Cross x={201} y={180} /><Page x={420} y={148} w={42} h={52} /><Cross x={441} y={180} /><Plus x={240} y={146} /><Plus x={396} y={226} />
    </>
  ),
  'designing-rag-notes-for-students': ({ hatch, mesh }) => (
    <>
      <Page x={176} y={146} w={96} h={124} f={mesh} /><Page x={164} y={160} w={96} h={124} f={hatch} /><Page x={152} y={174} w={96} h={124} /><Rows x={166} y={202} w={[50, 64]} /><R x={164} y={222} w={72} h={18} r={3} f={hatch} /><Rows x={166} y={256} w={[64, 42, 58]} />
      <Dash d="M240 231c36 0 40-34 72-40" /><Talk x={316} y={144} w={172} h={86} /><Rows x={332} y={166} w={[138, 116, 128]} gap={13} /><R x={332} y={202} w={42} h={18} r={9} f={hatch} /><T x={353} y={215} s={12}>p. 4</T><R x={380} y={202} w={42} h={18} r={9} f={mesh} /><T x={401} y={215} s={12}>p. 9</T>
      <L d="M400 262l54 20-54 20-54-20z" f={hatch} b /><L d="M370 292v18c14 10 46 10 60 0v-18" f="#fff" /><L d="M454 282v26" b /><Plus x={296} y={284} /><Plus x={300} y={150} />
    </>
  ),
  'what-i-check-before-open-source-contribution': ({ hatch, mesh }) => (
    <>
      <L d="M176 300V150" b /><L d="M176 262c0-30 56-14 56-52M176 200c0-20 30-16 30-38" />{[[176, 156], [176, 214], [176, 272], [206, 160], [232, 208]].map(([x = 0, y = 0], i) => <C key={i} x={x} y={y} r={9} f={i % 2 ? hatch : mesh} />)}
      <Page x={326} y={138} w={144} h={174} />{[168, 200, 232, 264].map((y, i) => <g key={y}><R x={342} y={y} w={18} h={18} r={4} f={i < 3 ? hatch : '#fff'} />{i < 3 && <Tick x={351} y={y + 9} />}<Rows x={372} y={y + 9} w={[[72, 56, 78, 48][i] ?? 60]} /></g>)}
      <Lens x={276} y={238} r={34} f={mesh} /><L d="M264 238a14 10 0 0 1 24 0 14 10 0 0 1-24 0z" f="#fff" /><circle cx="276" cy="238" r="4" fill="currentColor" /><Plus x={278} y={152} /><Plus x={494} y={156} /><Plus x={222} y={296} />
    </>
  ),
  'building-realtime-features-without-chaos': ({ hatch, mesh }) => (
    <>
      <L d="M144 226l14-34 12 62 14-86 14 104 12-74 14 52 12-40 14 20" b /><Dash d="M250 230h36" /><L d="M288 168h64l-22 44v52l-20 12v-64z" f={hatch} b /><Dash d="M344 236h34" />
      <R x={384} y={160} w={112} h={130} r={10} /><L d="M398 226h20l8-14 10 26 8-12h38" b /><R x={396} y={172} w={56} h={20} r={10} f={mesh} /><Rows x={398} y={258} w={[84, 56]} gap={13} /><circle cx="496" cy="160" r="9" fill="currentColor" /><T x={440} y={318} s={12}>calm</T><Plus x={172} y={294} /><Plus x={262} y={156} />
    </>
  ),
  'frontend-polish-for-developer-tools': ({ hatch, mesh }) => (
    <>
      <Win x={176} y={136} w={258} h={176} /><R x={188} y={164} w={54} h={136} r={4} f={mesh} />{[0, 1, 2, 3, 4].map((i) => <g key={i}><circle cx="262" cy={176 + i * 27} r="4" fill={i === 2 ? 'currentColor' : '#fff'} /><Rows x={276} y={176 + i * 27} w={[[70, 92, 60, 84, 72][i] ?? 60]} /><R x={384} y={168 + i * 27} w={36} h={16} r={8} f={i === 2 ? hatch : '#fff'} /></g>)}
      <L d="M452 172h24v138h-24z" f={hatch} />{[186, 200, 214, 228, 242, 256, 270, 284, 298].map((y, i) => <path key={y} d={`M452 ${y}h${i % 2 ? 8 : 14}`} />)}<L d="M368 244l34 14-15 5-6 15z" f="#fff" b /><Plus x={154} y={160} /><Plus x={154} y={288} /><Plus x={492} y={150} />
    </>
  ),
}
