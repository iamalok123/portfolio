// Draws the banner: a Konark-style temple wheel by the sea, in colour, then
// screens the same pixels into a black-and-white halftone print.
// Both files share one source, so the lens in modules/lens lines up exactly.
//
//   node scripts/make-art.mjs
import { mkdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const W = 1440
const H = 560
const CX = 968
const CY = 292

const polar = (r, a) => [CX + r * Math.cos(a), CY + r * Math.sin(a)]
const n = (v) => v.toFixed(1)
const ring = (count, fn) => Array.from({ length: count }, (_, i) => fn((i / count) * Math.PI * 2, i)).join('')

/** A carved spoke: narrow at hub and rim, swelling into a leaf at the middle. */
function spoke(a, inner, outer, waist, belly) {
  const at = (t, side) => {
    const r = inner + (outer - inner) * t
    const swell = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 0.16) / 0.68))), 1.4)
    const w = (waist + (belly - waist) * (t < 0.16 || t > 0.84 ? 0 : swell)) * side
    return [CX + r * Math.cos(a) - w * Math.sin(a), CY + r * Math.sin(a) + w * Math.cos(a)]
  }
  const steps = Array.from({ length: 25 }, (_, i) => i / 24)
  const pts = [...steps.map((t) => at(t, 1)), ...steps.reverse().map((t) => at(t, -1))]
  return `M${pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`
}

const majors = ring(8, (a) => {
  const [mx, my] = polar(176, a)
  const d = spoke(a, 60, 292, 8, 31)
  const core = spoke(a, 74, 280, 2.5, 20)
  return `<path d="${d}" transform="translate(7 9)" fill="#2A0B3D" opacity=".75"/>
    <path d="${d}" fill="url(#stone)"/>
    <path d="${core}" fill="#C8412A"/>
    <circle cx="${n(mx)}" cy="${n(my)}" r="25" fill="#FFD98A"/>
    <circle cx="${n(mx)}" cy="${n(my)}" r="18" fill="#A62B45"/>
    ${Array.from({ length: 8 }, (_, i) => {
      const b = a + (i / 8) * Math.PI * 2
      return `<circle cx="${n(mx + 11.5 * Math.cos(b))}" cy="${n(my + 11.5 * Math.sin(b))}" r="3.6" fill="#FFC65C"/>`
    }).join('')}
    <circle cx="${n(mx)}" cy="${n(my)}" r="5" fill="#FFF1CC"/>`
})

const minors = ring(8, (a) => {
  const b = a + Math.PI / 8
  const d = spoke(b, 60, 292, 4, 6)
  const beads = [112, 148, 184, 220, 256].map((r, i) => {
    const [x, y] = polar(r, b)
    return `<circle cx="${n(x)}" cy="${n(y)}" r="${i === 2 ? 11 : 7.5}" fill="#FFB65A"/><circle cx="${n(x)}" cy="${n(y)}" r="${i === 2 ? 5 : 3}" fill="#8E2145"/>`
  })
  return `<path d="${d}" transform="translate(5 7)" fill="#2A0B3D" opacity=".7"/><path d="${d}" fill="#F08A4B"/>${beads.join('')}`
})

const rimPetals = ring(56, (a) => {
  const [x, y] = polar(308, a)
  const deg = (a * 180) / Math.PI
  return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="12" ry="7.4" transform="rotate(${n(deg)} ${n(x)} ${n(y)})" fill="#FFC979"/><ellipse cx="${n(x)}" cy="${n(y)}" rx="6" ry="3" transform="rotate(${n(deg)} ${n(x)} ${n(y)})" fill="#B5343B"/>`
})
const rimBeads = ring(96, (a) => {
  const [x, y] = polar(337, a)
  return `<circle cx="${n(x)}" cy="${n(y)}" r="6.2" fill="#FFE2A6"/>`
})
const hubPetals = ring(16, (a) => {
  const [x, y] = polar(42, a)
  const deg = (a * 180) / Math.PI
  return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="13" ry="6.4" transform="rotate(${n(deg)} ${n(x)} ${n(y)})" fill="#FFD98A"/>`
})

/** The carved plinth: stacked mouldings, each with its own repeating motif. */
const band = (y, h, fill, motif = '') => `<rect x="560" y="${y}" width="880" height="${h}" fill="${fill}"/>${motif}`
const repeat = (step, fn) => Array.from({ length: Math.ceil(880 / step) }, (_, i) => fn(560 + i * step + step / 2)).join('')
const wall = [
  band(-10, 60, '#3B1457', repeat(40, (x) => `<path d="M${x - 14} 50V22a14 14 0 0 1 28 0V50Z" fill="#6A2370"/>`)),
  band(50, 12, '#F0804A'),
  band(62, 40, '#54195F', repeat(44, (x) => `<path d="M${x} 66l16 16-16 16-16-16Z" fill="#B23A5C"/><circle cx="${x}" cy="82" r="5" fill="#FFC979"/>`)),
  band(102, 10, '#D65A45'),
  band(112, 336, '#2C0F49', repeat(110, (x) => `<rect x="${x - 38}" y="136" width="76" height="288" fill="#3F1659"/><rect x="${x - 26}" y="150" width="52" height="260" fill="#24093E"/>`)),
  band(448, 12, '#F0804A'),
  band(460, 44, '#5E1C62', repeat(36, (x) => `<circle cx="${x}" cy="482" r="13" fill="#C4445A"/><circle cx="${x}" cy="482" r="5.5" fill="#FFD98A"/>`)),
  band(504, 12, '#E06B46'),
  band(516, 60, '#3B1457', repeat(56, (x) => `<path d="M${x - 24} 564q24-52 48 0Z" fill="#7C2A72"/>`)),
].join('')

const glints = Array.from({ length: 58 }, (_, i) => {
  const y = 432 + ((i * 37) % 118)
  const spread = 40 + (y - 432) * 2.1
  const x = 296 + Math.sin(i * 12.9898) * spread
  const w = 18 + ((i * 53) % 60)
  return `<rect x="${n(x - w / 2)}" y="${y}" width="${w}" height="${2 + (i % 3)}" rx="2" fill="${i % 4 ? '#FFE9A8' : '#FF9A5A'}" opacity="${0.45 + (i % 5) * 0.1}"/>`
}).join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#14217F"/><stop offset=".3" stop-color="#4B2FA8"/>
    <stop offset=".58" stop-color="#E0457B"/><stop offset=".82" stop-color="#FF8A45"/><stop offset="1" stop-color="#FFD36B"/>
  </linearGradient>
  <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1FA7A0"/><stop offset="1" stop-color="#0B3E78"/></linearGradient>
  <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC979"/><stop offset=".55" stop-color="#F07A45"/><stop offset="1" stop-color="#C13B4E"/></linearGradient>
  <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F79A55"/><stop offset=".6" stop-color="#C9443F"/><stop offset="1" stop-color="#7D1F55"/></linearGradient>
  <radialGradient id="glow"><stop offset="0" stop-color="#FFF6CF"/><stop offset=".35" stop-color="#FFD977" stop-opacity=".75"/><stop offset="1" stop-color="#FFB35A" stop-opacity="0"/></radialGradient>
</defs>
<rect width="${W}" height="432" fill="url(#sky)"/>
<circle cx="296" cy="352" r="250" fill="url(#glow)"/>
<circle cx="296" cy="352" r="84" fill="#FFF7DC"/>
<path d="M0 236q90-34 196-14t150-10q-60 40-160 38T0 262ZM330 128q86-30 190-6 40 8 90-4-50 38-140 34t-140-24Z" fill="#FFB08A" opacity=".75"/>
<rect y="430" width="${W}" height="130" fill="url(#sea)"/>
${glints}
${wall}
<rect x="560" y="-10" width="16" height="580" fill="#1B0732"/>
<circle cx="${CX + 12}" cy="${CY + 16}" r="352" fill="#150428" opacity=".7"/>
<circle cx="${CX}" cy="${CY}" r="350" fill="url(#rim)"/>
<circle cx="${CX}" cy="${CY}" r="326" fill="#7A1E4C"/>
<circle cx="${CX}" cy="${CY}" r="291" fill="#F29254"/>
<circle cx="${CX}" cy="${CY}" r="282" fill="#1D0836"/>
${rimBeads}${rimPetals}${minors}${majors}
<circle cx="${CX + 5}" cy="${CY + 7}" r="70" fill="#1D0836" opacity=".7"/>
<circle cx="${CX}" cy="${CY}" r="68" fill="url(#rim)"/><circle cx="${CX}" cy="${CY}" r="60" fill="#7A1E4C"/>
${hubPetals}
<circle cx="${CX}" cy="${CY}" r="26" fill="url(#stone)"/><circle cx="${CX}" cy="${CY}" r="15" fill="#8E2145"/><circle cx="${CX}" cy="${CY}" r="7" fill="#FFF1CC"/>
</svg>`

/** Classic 45° dot screen: dark tones grow the dot, light tones shrink it. */
async function halftone(colour, cell = 5.4) {
  const { data, info } = await sharp(colour).greyscale().normalise().linear(1.12, 4).raw().toBuffer({ resolveWithObject: true })
  const out = Buffer.alloc(info.width * info.height * 3)
  const k = (Math.PI * 2) / (cell * Math.SQRT2)
  const ink = [12, 12, 12]
  const paper = [246, 245, 241]
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = y * info.width + x
      const tone = data[i * info.channels] / 255
      const u = (x + y) * k * Math.SQRT1_2
      const v = (x - y) * k * Math.SQRT1_2
      const screen = (Math.cos(u) + Math.cos(v)) / 4 + 0.5
      const t = Math.min(1, Math.max(0, (tone - screen) * 4.2 + 0.5))
      for (let c = 0; c < 3; c++) out[i * 3 + c] = Math.round(ink[c] + (paper[c] - ink[c]) * t)
    }
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } })
}

await mkdir('public/art', { recursive: true })
const colour = await sharp(Buffer.from(svg)).png().toBuffer()
await sharp(colour).webp({ quality: 82 }).toFile('public/art/konark-colour.webp')
const print = await halftone(colour)
await print.clone().png({ palette: true, colours: 6, compressionLevel: 9 }).toFile('public/art/konark-print.png')
const page = await sharp('public/art/konark-print.png').toBuffer()
await sharp(page).webp({ lossless: true, effort: 6 }).toFile('public/art/konark-print.webp')
// Phones: 1115 wide, starting at 72% of what is cut away, to match FOCUS in modules/lens.
await sharp(page).extract({ left: 234, top: 0, width: 1115, height: 560 }).webp({ lossless: true, effort: 6 }).toFile('public/art/konark-print-phone.webp')
await writeFile('public/art/konark.svg', svg)

for (const f of ['konark-colour.webp', 'konark-print.webp', 'konark-print-phone.webp']) {
  const m = await sharp(`public/art/${f}`).metadata()
  console.log(f, m.width, m.height)
}
